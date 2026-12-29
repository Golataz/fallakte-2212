import { useId, useState } from 'react';
import {
  NOTE_BACK, NOTE_COLS, NOTE_HOLES, NOTE_LINES, NOTE_ROWS, NOTE_SOLUTION, NT02_TEXT, SCRAPS,
} from '../../puzzles/nt02';
import './TornNote.css';

interface Props {
  /** Entwurf: 12 Plätze („-“ = frei), danach markierte Buchstaben „m:C2“. */
  draft: string[];
  completed: boolean;
  onDraft: (entries: string[]) => void;
  onComplete: () => void;
  verify: (ids: string[]) => Promise<boolean>;
}

/* Maße des Zettels: 12 × 6 Kästchen, 4 × 3 Schnipsel */
const CW = 40;
const CH = 44;
const PW = CW * 3;
const PH = CH * 2;
const W = CW * 12;
const H = CH * 6;
const PAD = 8;
const FREE = '-';

/** Fester „Zufall“ für die Risskanten (−1 … 1). */
const noise = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
type Pt = [number, number];

const corner = (c: number, r: number, seed: number): Pt => [
  c * PW + (c % 4 ? noise(seed + c * 7 + r * 31) * 4 : 0),
  r * PH + (r % 3 ? noise(seed + c * 13 + r * 17) * 4 : 0),
];
/** Risskante zwischen zwei Ecken; Außenkanten des Zettels bleiben glatt. */
function edge(a: Pt, b: Pt, seed: number, torn: boolean): Pt[] {
  if (!torn) return [a, b];
  const steps = 9;
  const vertical = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
  return Array.from({ length: steps + 1 }, (_, i): Pt => {
    const t = i / steps;
    const j = i === 0 || i === steps ? 0 : noise(seed + i * 3.7) * 5.5;
    return [a[0] + (b[0] - a[0]) * t + (vertical ? j : 0), a[1] + (b[1] - a[1]) * t + (vertical ? 0 : j)];
  });
}
const hEdge = (c: number, r: number, s = 0) => edge(corner(c, r, s), corner(c + 1, r, s), s + 100 + c * 19 + r * 53, r % 3 !== 0);
const vEdge = (c: number, r: number, s = 0) => edge(corner(c, r, s), corner(c, r + 1, s), s + 400 + c * 23 + r * 41, c % 4 !== 0);
const outline = (c: number, r: number, s = 0): Pt[] => [
  ...hEdge(c, r, s), ...vEdge(c + 1, r, s), ...[...hEdge(c, r + 1, s)].reverse(), ...[...vEdge(c, r, s)].reverse(),
];
const points = (p: Pt[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

const SEAMS: Pt[][] = [
  ...[1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => hEdge(c, r))),
  ...[1, 2, 3].flatMap((c) => [0, 1, 2].map((r) => vEdge(c, r))),
];

function Grid() {
  return (
    <g stroke="#7d93a8" strokeWidth="0.8" opacity="0.5">
      {NOTE_COLS.slice(1).map((c, i) => <line key={c} x1={(i + 1) * CW} x2={(i + 1) * CW} y1="0" y2={H} />)}
      {Array.from({ length: NOTE_ROWS - 1 }, (_, i) => <line key={i} x1="0" x2={W} y1={(i + 1) * CH} y2={(i + 1) * CH} />)}
    </g>
  );
}

/** Vorderseite des Zettels mit Handschrift und Nadelstichen. */
function Front() {
  return (
    <>
      <rect width={W} height={H} fill="#efe3c4" />
      <Grid />
      <g className="tnote__ink">
        {NOTE_LINES.map((l, i) => (
          <text key={l} x="10" y={i * CH + 19} textLength={W - 20} lengthAdjust="spacingAndGlyphs">{l}</text>
        ))}
      </g>
      {NOTE_HOLES.map((h) => (
        <circle key={h} cx={(NOTE_COLS.indexOf(h[0]) + 0.5) * CW} cy={(Number(h[1]) - 1) * CH + 33} r="4.2" fill="#1c1611" stroke="#fffaf0" strokeWidth="1.4" />
      ))}
    </>
  );
}

/** Linierter Schnipsel eines anderen Blatts. */
function Foreign({ lines, x, y }: { lines: string[]; x: number; y: number }) {
  return (
    <>
      <rect x={x - PAD} y={y - PAD} width={PW + 2 * PAD} height={PH + 2 * PAD} fill="#efe3c4" />
      {[22, 44, 66, 88].map((d) => <line key={d} x1={x - PAD} x2={x + PW + PAD} y1={y + d} y2={y + d} stroke="#7d93a8" strokeWidth="0.8" opacity="0.6" />)}
      <g className="tnote__ink">{lines.map((l, i) => <text key={l} x={x + 8} y={y + 19 + i * CH}>{l}</text>)}</g>
    </>
  );
}

const FOREIGN: Record<string, string[]> = { s4: ['Bienenwachs,', 'drei Dosen'], s11: ['Lampenöl und', 'neue Dochte'] };

function Scrap({ id }: { id: string }) {
  const uid = useId().replace(/:/g, '');
  const at = SCRAPS.find((s) => s.id === id)?.at;
  // Fremde Schnipsel stammen aus der Mitte eines Blatts: rundum gerissen.
  const c = at === undefined ? (id === 's4' ? 1 : 2) : at % 4;
  const r = at === undefined ? 1 : Math.floor(at / 4);
  const shape = points(outline(c, r, at === undefined ? 900 + Number(id.slice(1)) : 0));
  return (
    <svg className="tnote__scrap" viewBox={`${c * PW - PAD} ${r * PH - PAD} ${PW + 2 * PAD} ${PH + 2 * PAD}`} aria-hidden>
      <clipPath id={`scrap-${uid}`}><polygon points={shape} /></clipPath>
      <g clipPath={`url(#scrap-${uid})`}>
        {at === undefined ? <Foreign lines={FOREIGN[id]} x={c * PW} y={r * PH} /> : <Front />}
      </g>
      <polygon points={shape} fill="none" stroke="#8a744d" strokeWidth="1" />
    </svg>
  );
}

/** NT-02: Zettel zusammensetzen, danach Vorder- und Rückseite vergleichen. */
export function TornNote({ draft, completed, onDraft, onComplete, verify }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const saved = draft.filter((e) => !e.startsWith('m:'));
  const slots = completed ? NOTE_SOLUTION : saved.length === 12 ? saved : Array<string>(12).fill(FREE);
  const marks = draft.filter((e) => e.startsWith('m:')).map((e) => e.slice(2));
  const nr = (id: string) => id.slice(1);

  const place = (next: string[]) => { setMessage(null); setSelected(null); onDraft(next); };

  const tapSlot = (i: number) => {
    const here = slots[i];
    if (!selected) { if (here !== FREE) setSelected(here); return; }
    if (here === selected) { setSelected(null); return; }
    const from = slots.indexOf(selected);
    const next = [...slots];
    if (from >= 0) next[from] = here;
    next[i] = selected;
    place(next);
  };

  const submit = async () => {
    if (slots.includes(FREE)) return setMessage(NT02_TEXT.incomplete);
    if (await verify(slots)) return onComplete();
    const ok = slots.filter((id, i) => id === NOTE_SOLUTION[i]).length;
    setMessage(`${ok} von 12 Schnipseln ${ok === 1 ? 'liegt' : 'liegen'} richtig.`);
  };

  if (completed) {
    const toggle = (id: string) => {
      const next = marks.includes(id) ? marks.filter((m) => m !== id) : [...marks, id];
      onDraft([...slots, ...next.map((m) => `m:${m}`)]);
    };
    const read = NOTE_BACK.map((row, r) => [...row].filter((_, c) => marks.includes(NOTE_COLS[c] + (r + 1))).join(''));
    const rowLabels = NOTE_BACK.map((_, r) => <span key={r} className="tnote__axis mono" style={{ gridRow: r + 2, gridColumn: 1 }}>{r + 1}</span>);
    const colLabels = NOTE_COLS.map((c, i) => <span key={c} className="tnote__axis mono" style={{ gridRow: 1, gridColumn: i + 2 }}>{c}</span>);
    return (
      <section className="tnote" aria-labelledby="tnote-label">
        <div className="pa__done" role="status">
          <p className="pa__done-title mono">✓ {NT02_TEXT.doneTitle}</p>
          <p>{NT02_TEXT.doneText}</p>
        </div>
        <span id="tnote-label" className="tnote__label mono">{NT02_TEXT.sidesLabel}</span>
        <p className="tnote__text">{NT02_TEXT.sidesText}</p>

        <figure className="tnote__photo">
          <figcaption className="mono">{NT02_TEXT.front}</figcaption>
          <div className="tnote__sheet">
            {colLabels}{rowLabels}
            <svg className="tnote__front" viewBox={`0 0 ${W} ${H}`} role="img"
              aria-label={`Vorderseite mit Nadelstichen in den Feldern ${NOTE_HOLES.join(', ')}. Text: ${NOTE_LINES.join(' ')}`}>
              <Front />
              {SEAMS.map((s, i) => <polyline key={i} points={points(s)} fill="none" stroke="#8a744d" strokeWidth="1.2" />)}
            </svg>
          </div>
        </figure>

        <figure className="tnote__photo">
          <figcaption className="mono">{NT02_TEXT.backSide}</figcaption>
          <div className="tnote__sheet">
            {colLabels}{rowLabels}
            <div className="tnote__back">
              {NOTE_BACK.flatMap((row, r) => [...row].map((letter, c) => {
                const id = NOTE_COLS[c] + (r + 1);
                return (
                  <button key={id} type="button" data-letter={id} aria-pressed={marks.includes(id)}
                    aria-label={`Rückseite ${id}: ${letter}`} onClick={() => toggle(id)}>{letter}</button>
                );
              }))}
              <svg viewBox={`0 0 ${W} ${H}`} aria-hidden>
                <g transform={`translate(${W} 0) scale(-1 1)`}>
                  {SEAMS.map((s, i) => <polyline key={i} points={points(s)} fill="none" stroke="#8a744d" strokeWidth="1.2" />)}
                </g>
              </svg>
            </div>
          </div>
        </figure>

        <div className="tnote__read">
          <span className="mono">{NT02_TEXT.marked}: {marks.length} von {NOTE_HOLES.length}</span>
          <p className="mono" aria-live="polite">{read.filter(Boolean).join(' · ') || '–'}</p>
          {marks.length > 0 && <button type="button" className="tnote__tool mono" onClick={() => onDraft([...slots])}>{NT02_TEXT.clear}</button>}
        </div>
      </section>
    );
  }

  return (
    <section className="tnote" aria-labelledby="tnote-label">
      <span id="tnote-label" className="tnote__label mono">{NT02_TEXT.label}</span>
      {NT02_TEXT.steps.map((s) => <p key={s} className="tnote__text">{s}</p>)}

      <div className="tnote__board">
        {slots.map((id, i) => (
          <button key={i} type="button" data-slot={i} onClick={() => tapSlot(i)}
            className={`tnote__slot${id !== FREE && id === selected ? ' tnote__slot--on' : ''}`}
            aria-label={`Feld ${i + 1}, Zeile ${Math.floor(i / 4) + 1}, Platz ${(i % 4) + 1}: ${id === FREE ? 'frei' : `Schnipsel ${nr(id)}`}`}>
            {id !== FREE && <Scrap id={id} />}
          </button>
        ))}
      </div>

      <div className="tnote__tray" aria-label="Ablage">
        {SCRAPS.filter((s) => !slots.includes(s.id)).map((s) => (
          <button key={s.id} type="button" data-scrap={s.id} aria-pressed={selected === s.id} aria-label={`Schnipsel ${nr(s.id)}`}
            className={`tnote__slot${selected === s.id ? ' tnote__slot--on' : ''}`}
            onClick={() => setSelected(selected === s.id ? null : s.id)}>
            <Scrap id={s.id} />
          </button>
        ))}
      </div>

      {selected && slots.includes(selected) && (
        <button type="button" className="tnote__tool mono" onClick={() => place(slots.map((s) => (s === selected ? FREE : s)))}>{NT02_TEXT.back}</button>
      )}
      <button type="button" className="btn" onClick={submit}>{NT02_TEXT.submit}</button>
      {message && <p className="tnote__msg" role="alert">{message}</p>}
    </section>
  );
}
