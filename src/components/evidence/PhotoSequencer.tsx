import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { PhotoSeriesContent } from '../../puzzles/hnw02';
import { EvidencePhoto } from './EvidencePhoto';
import { PhotoLightbox } from './PhotoLightbox';
import '../Form.css';
import './PhotoSequencer.css';

export interface PhotoSequencerProps {
  series: PhotoSeriesContent;
  completed: boolean;
  /** Gespeicherter Zwischenstand oder `null`. */
  arrangement: string[] | null;
  /** Lösung – wird nach Abschluss als feste Reihenfolge angezeigt. */
  solvedOrder: string[];
  onArrange: (ids: string[]) => void;
  onComplete: () => void;
  verify: (ids: string[]) => Promise<boolean>;
}

const nr = (i: number) => String(i + 1).padStart(2, '0');

function isPermutation(ids: string[] | null, valid: string[]): ids is string[] {
  return !!ids && ids.length === valid.length && valid.every((v) => ids.includes(v));
}

/** Stufe 1: Aufnahmen per Ziehen, Pfeil-Buttons oder Tastatur in Reihenfolge bringen. */
export function PhotoSequencer({
  series, completed, arrangement, solvedOrder, onArrange, onComplete, verify,
}: PhotoSequencerProps) {
  const allIds = series.photos.map((p) => p.id);
  const [order, setOrder] = useState<string[]>(() =>
    isPermutation(arrangement, allIds) ? arrangement : series.initialOrder);
  const orderRef = useRef(order);
  orderRef.current = order;

  const [dragId, setDragId] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [failed, setFailed] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [announce, setAnnounce] = useState('');
  const [justCompleted, setJustCompleted] = useState(false);
  const focusAfterMove = useRef<string | null>(null);

  const shown = completed ? solvedOrder : order;

  const move = (from: number, to: number) => {
    const cur = orderRef.current;
    if (to < 0 || to >= cur.length || from === to) return;
    const next = [...cur];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    orderRef.current = next;
    setOrder(next);
    onArrange(next);
    setFailed(false);
    setAnnounce(`${item} auf Position ${to + 1} von ${next.length}.`);
  };

  // Tastaturfokus bleibt nach dem Verschieben auf derselben Aufnahme.
  useEffect(() => {
    const id = focusAfterMove.current;
    if (!id) return;
    focusAfterMove.current = null;
    document.querySelector<HTMLElement>(`[data-grip="${id}"]`)?.focus();
  }, [order]);

  const moveById = (id: string, delta: number, keepFocus = false) => {
    const from = orderRef.current.indexOf(id);
    if (keepFocus) focusAfterMove.current = id;
    move(from, from + delta);
  };

  /* ---------- Ziehen (Maus und Touch über Pointer Events) ---------- */
  const onGripDown = (e: PointerEvent<HTMLButtonElement>, id: string) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragId(id);
  };
  const onGripMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragId) return;
    // Am Bildschirmrand mitscrollen (wichtig auf dem Smartphone).
    const edge = 70;
    if (e.clientY < edge) window.scrollBy(0, -12);
    else if (e.clientY > window.innerHeight - edge) window.scrollBy(0, 12);

    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-slot]');
    if (!el) return;
    const to = Number(el.dataset.slot);
    const from = orderRef.current.indexOf(dragId);
    if (Number.isFinite(to) && to !== from) move(from, to);
  };
  const onGripUp = () => setDragId(null);

  const onGripKey = (e: KeyboardEvent<HTMLButtonElement>, id: string) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); moveById(id, -1, true); }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); moveById(id, 1, true); }
  };

  const check = async () => {
    if (checking) return;
    setChecking(true);
    setFailed(false);
    const [ok] = await Promise.all([
      verify(orderRef.current).catch(() => false),
      new Promise((r) => window.setTimeout(r, 700)),
    ]);
    setChecking(false);
    if (ok) {
      setJustCompleted(true);
      onComplete();
    } else {
      setFailed(true);
      setShaking(true);
    }
  };

  return (
    <section className={`seq${completed ? ' seq--done' : ''}`} aria-label={series.stage.label}>
      <p className="viewer__instruction">
        <span className="viewer__instruction-mark mono">{series.stage.label}</span>
        {completed ? series.stage.lockedText : series.stage.instruction}
      </p>

      <ol className="seq__grid">
        {shown.map((id, i) => {
          const photo = series.photos.find((p) => p.id === id)!;
          return (
            <li key={id} className={`seqcard${dragId === id ? ' seqcard--drag' : ''}`} data-slot={i}>
              <div className="seqcard__head mono">
                <span>{completed ? `Aufnahme ${nr(i)}` : `Pos. ${nr(i)}`}</span>
                <span className="seqcard__id">{id}</span>
              </div>
              <button type="button" className="seqcard__photo" onClick={() => setLightbox(i)}
                aria-label={`${id} vergrößern`}>
                <EvidencePhoto photo={photo} series={series} variant="thumb" />
                <span className="seqcard__zoom mono" aria-hidden>Vergrößern</span>
              </button>
              {!completed && (
                <div className="seqcard__controls">
                  <button type="button" className="seqcard__arrow" onClick={() => moveById(id, -1)}
                    disabled={i === 0} aria-label={`${id} eine Position früher`}>‹</button>
                  <button
                    type="button"
                    className="seqcard__grip mono"
                    data-grip={id}
                    onPointerDown={(e) => onGripDown(e, id)}
                    onPointerMove={onGripMove}
                    onPointerUp={onGripUp}
                    onPointerCancel={onGripUp}
                    onKeyDown={(e) => onGripKey(e, id)}
                    aria-label={`${id} verschieben: ziehen oder Pfeiltasten`}
                  >
                    <span aria-hidden>⠿</span> Ziehen
                  </button>
                  <button type="button" className="seqcard__arrow" onClick={() => moveById(id, 1)}
                    disabled={i === shown.length - 1} aria-label={`${id} eine Position später`}>›</button>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {completed ? (
        <p className={`seq__confirmed mono${justCompleted ? ' seq__confirmed--new' : ''}`} role="status">
          <span aria-hidden>✓</span> {series.stage.lockedTitle}
        </p>
      ) : (
        <div
          className={`seq__check${shaking ? ' shake' : ''}`}
          onAnimationEnd={(e) => { if (e.target === e.currentTarget) setShaking(false); }}
        >
          <button type="button" className="btn seq__btn" onClick={check} disabled={checking}>
            {checking ? 'Prüfe …' : series.stage.check}
          </button>
          {failed && (
            <div className="notice" role="alert">
              <span><strong>{series.stage.failure.title}</strong><br />{series.stage.failure.text}</span>
            </div>
          )}
        </div>
      )}

      {lightbox !== null && (
        <PhotoLightbox
          series={series}
          ids={shown}
          index={lightbox}
          caption={(i) => (completed ? `Aufnahme ${i + 1} · chronologisch` : `Position ${i + 1} Ihrer Rekonstruktion`)}
          onNavigate={setLightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
