import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePuzzleProgress } from '../state/ProgressContext';
import { Confetti } from './Confetti';
import { Snowfall } from './Snowfall';
import { QuinnSketch } from './QuinnSketch';
import './GiftParcel.css';

export interface GiftContent {
  /** Eintrag im Fortschritt: merkt sich, ob das Siegel schon gebrochen ist. */
  id: string;
  code: string;
  release: string;
  paragraphs: string[];
  /** Effekt beim Öffnen: Konfetti (Standard) oder Schneefall mit goldenen Sternen. */
  celebration?: 'confetti' | 'snow';
}

/** Versiegeltes Päckchen als Zeichnung (mit Kordel und Siegel). */
function ParcelIcon({ opened, className }: { opened: boolean; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <rect x="8" y="22" width="32" height="20" />
      <g transform={opened ? 'rotate(-9 6 22) translate(0 -3)' : undefined}>
        <rect x="5" y="15" width="38" height="7" />
        <path d="M24 15 C18 4 9 7 13 12 C15 14.5 20 15 24 15 C28 15 33 14.5 35 12 C39 7 30 4 24 15 Z" />
      </g>
      <path d="M24 22 V42" />
      {!opened && <circle cx="24" cy="30" r="4.5" fill="#a63d32" stroke="#6f241c" strokeWidth="1.2" />}
    </svg>
  );
}

function GiftDialog({ gift, opened, onOpened, onClose }: {
  gift: GiftContent; opened: boolean; onOpened: () => void; onClose: () => void;
}) {
  // „sealed“ → „breaking“ (kurze Animation) → „open“
  const [phase, setPhase] = useState<'sealed' | 'breaking' | 'open'>(opened ? 'open' : 'sealed');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (phase !== 'breaking') ref.current?.querySelector<HTMLElement>('[data-focus]')?.focus({ preventScroll: true });
    if (phase !== 'breaking') return;
    const t = window.setTimeout(() => { setPhase('open'); onOpened(); }, 800);
    return () => window.clearTimeout(t);
    // onOpened ist bei jedem Rendern neu, darf die Animation aber nicht neu starten.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const items = [...(ref.current?.querySelectorAll<HTMLElement>('button:not(:disabled)') ?? [])];
      if (!items.length) return;
      e.preventDefault();
      const i = items.indexOf(document.activeElement as HTMLElement);
      items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div ref={ref} className="gift" role="dialog" aria-modal="true" aria-label={gift.code}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {phase === 'open' ? (
        <article className="gift__card">
          <header className="gift__head mono">
            <span>{gift.code}</span>
            <span className="gift__release">{gift.release}</span>
          </header>
          <div className="gift__text">
            {gift.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <footer className="gift__foot">
            <QuinnSketch className="gift__quinn" />
            <button type="button" data-focus className="gift__close mono" onClick={onClose}>Schließen</button>
          </footer>
        </article>
      ) : (
        <div className={`gift__sealed${phase === 'breaking' ? ' gift__sealed--breaking' : ''}`}>
          <span className="gift__code mono">{gift.code}</span>
          <button type="button" data-focus className="gift__seal" onClick={() => setPhase('breaking')}
            disabled={phase === 'breaking'} aria-label="Siegel brechen">
            <svg viewBox="0 0 120 120" aria-hidden>
              <g className="gift__half gift__half--l">
                <path d="M62 10 C44 8 36 16 26 22 C14 32 12 46 12 60 C10 76 20 88 28 96 C38 106 50 110 58 109 L64 88 L54 70 L65 50 L56 32 Z" />
              </g>
              <g className="gift__half gift__half--r">
                <path d="M62 10 L56 32 L65 50 L54 70 L64 88 L58 109 C76 111 90 102 98 92 C108 82 109 70 108 58 C109 42 100 30 90 22 C82 14 72 10 62 10 Z" />
              </g>
              <path className="gift__star" d="M60 34 L66.5 52 L85 52.5 L70.5 64 L75.5 82 L60 71.5 L44.5 82 L49.5 64 L35 52.5 L53.5 52 Z" />
            </svg>
          </button>
          <span className="gift__hint mono">Siegel brechen</span>
          <button type="button" className="gift__later mono" onClick={onClose}>Später öffnen</button>
        </div>
      )}
      {phase === 'open' && (gift.celebration === 'snow'
        ? <Snowfall className="gift__confetti" />
        : <Confetti className="gift__confetti" />)}
    </div>,
    document.body,
  );
}

/** Päckchen neben einem abgeschlossenen Kapitel; öffnet die hinterlegte Nachricht. */
export function GiftParcel({ gift }: { gift: GiftContent }) {
  const progress = usePuzzleProgress(gift.id, 0);
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const opened = progress.solved;

  // Ein noch versiegeltes Päckchen beim Betreten der Übersicht ins Blickfeld holen.
  const [initiallySealed] = useState(!opened);
  useEffect(() => {
    if (!initiallySealed) return;
    const t = window.setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 500);
    return () => window.clearTimeout(t);
  }, [initiallySealed]);

  return (
    <>
      <button ref={ref} type="button" className={`parcel${opened ? ' parcel--opened' : ''}`} onClick={() => setShow(true)}
        aria-label={opened ? `${gift.code} erneut lesen` : `${gift.code} öffnen`}>
        <ParcelIcon opened={opened} className="parcel__icon" />
      </button>
      {show && (
        <GiftDialog gift={gift} opened={opened} onOpened={() => progress.markSolved()} onClose={() => setShow(false)} />
      )}
    </>
  );
}
