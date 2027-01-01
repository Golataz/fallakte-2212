import { useEffect, useRef, useState } from 'react';
import {
  COLOURS, NT03_TEXT, ROCKETS, SKY_FOREIGN, SKY_GREETING, SKY_PAIRS, SKY_SOLUTION, SKY_TABLE,
  type Colour, type Rocket,
} from '../../puzzles/nt03';
import './SkySignals.css';

interface Props {
  /** Entwurf: „x:3“ gestrichen, „sortiert“, „h0:r“ Farbe am Tafelrand (0–4 Zeilen, 5–9 Spalten), „l6:D“ Buchstabe zu Paar 7. */
  draft: string[];
  completed: boolean;
  onDraft: (entries: string[]) => void;
  onComplete: () => void;
  verify: (colours: string[]) => Promise<boolean>;
}

const SORTED = 'sortiert';
const FRAME_MS = 1100;
const colour = (id: Colour) => COLOURS.find((c) => c.id === id)!;
const describe = (r: Rocket) =>
  `${colour(r.colour).name}, Start ${r.from === 'turm' ? 'am Glockenturm' : 'in der Stadt'}, platzt als ${r.shape === 'ring' ? 'Ring' : 'Stern'}`;

function Burst({ rocket, x, y, r, w, sparks }: { rocket: Rocket; x: number; y: number; r: number; w: number; sparks?: boolean }) {
  const hex = colour(rocket.colour).hex;
  if (sparks && rocket.shape === 'ring') {
    // Großansicht: geschlossener Ring aus Funken.
    return (
      <g>
        <circle cx={x} cy={y} r={r} fill={hex} opacity="0.07" />
        <circle cx={x} cy={y} r={r} fill="none" stroke={hex} strokeWidth="7" opacity="0.22" />
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i / 36) * Math.PI * 2;
          const d = r + (i % 3) - 1;
          return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={i % 2 ? 2 : 3} fill={hex} />;
        })}
        {Array.from({ length: 18 }, (_, i) => {
          const a = ((i + 0.5) / 18) * Math.PI * 2;
          return <circle key={`i${i}`} cx={x + Math.cos(a) * r * 0.78} cy={y + Math.sin(a) * r * 0.78} r="1.1" fill={hex} opacity="0.6" />;
        })}
      </g>
    );
  }
  if (rocket.shape === 'ring') {
    return (
      <g fill="none" stroke={hex}>
        <circle cx={x} cy={y} r={r} strokeWidth={w * 1.5} />
        <circle cx={x} cy={y} r={r * 0.72} strokeWidth={w * 0.5} opacity="0.55" />
      </g>
    );
  }
  return (
    <g stroke={hex} strokeWidth={w} strokeLinecap="round">
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.2;
        const len = r * (i % 2 ? 0.8 : 1.15);
        return <line key={i} x1={x + Math.cos(a) * r * 0.25} y1={y + Math.sin(a) * r * 0.25} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len} />;
      })}
    </g>
  );
}

/** Himmel über Turm und Stadt mit der gerade gezeigten Rakete. */
function Sky({ rocket }: { rocket: Rocket | null }) {
  const tower = rocket?.from === 'turm';
  // Leicht wechselnde Zielpunkte, damit das Feuerwerk natürlich wirkt.
  const k = rocket ? (rocket.nr * 37) % 50 : 0;
  const from = tower ? [110, 112] : [440 + k, 216];
  const to = tower ? [185 + k, 72 + (k % 17)] : [395 + k, 78 + (k % 19)];
  return (
    <svg className="sky__view" viewBox="0 0 600 280" role="img" aria-label={rocket ? `Rakete ${rocket.nr}: ${describe(rocket)}` : 'Nachthimmel über Glockenturm und Stadt'}>
      <rect width="600" height="280" fill="#101a2a" />
      <path d="M0 190 C140 150 260 176 600 150 V280 H0 Z" fill="#1b2a3e" />
      <g fill="#d8cda8" opacity="0.7">
        {[[34, 40], [82, 84], [150, 26], [262, 34], [318, 92], [352, 22], [520, 40], [570, 96], [44, 130], [470, 18]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.4" />)}
      </g>
      {rocket && (
        <g key={rocket.nr}>
          <path className="sky__trail" pathLength={1} d={`M${from[0]} ${from[1]} Q${(from[0] + to[0]) / 2 + (tower ? -8 : 10)} ${(from[1] + to[1]) / 2 - 12} ${to[0]} ${to[1]}`}
            fill="none" stroke={colour(rocket.colour).hex} strokeWidth="2.2" opacity="0.75" />
          <g className="sky__burst" style={{ transformOrigin: `${to[0]}px ${to[1]}px` }}>
            <Burst rocket={rocket} x={to[0]} y={to[1]} r={44} w={3} sparks />
          </g>
        </g>
      )}
      <g stroke="#0b111b" strokeWidth="1.5">
        <path d="M84 150 L110 104 L136 150 Z" fill="#5d342f" />
        <rect x="90" y="150" width="40" height="104" fill="#6c6456" />
        <path d="M98 184 V172 A12 12 0 0 1 122 172 V184 Z" fill="#e9c56e" />
        <circle cx="110" cy="202" r="8" fill="#e6dcc0" />
        <path d="M110 202 V196 M110 202 V197" />
      </g>
      <g stroke="#0b111b" strokeWidth="1.2">
        {[[372, 212, 44, 48], [418, 196, 38, 64], [458, 216, 52, 44], [512, 202, 40, 58]].map(([x, y, w, h]) => (
          <g key={x}>
            <path d={`M${x - 4} ${y} L${x + w / 2} ${y - 22} L${x + w + 4} ${y} Z`} fill="#3a2c2c" />
            <rect x={x} y={y} width={w} height={h} fill="#4c4a4c" />
            <rect x={x + 8} y={y + 12} width="8" height="10" fill="#e9c56e" />
            <rect x={x + w - 16} y={y + 12} width="8" height="10" fill="#e9c56e" />
          </g>
        ))}
      </g>
      <path d="M0 250 C120 234 300 262 600 242 V280 H0 Z" fill="#c9d3da" />
      <g className="sky__names"><text x="110" y="270" textAnchor="middle">Glockenturm</text><text x="464" y="270" textAnchor="middle">Stadt</text></g>
    </svg>
  );
}

/** Einzelbild: Leuchtspur von links (Turm) oder rechts (Stadt). */
function Frame({ rocket }: { rocket: Rocket }) {
  const tower = rocket.from === 'turm';
  return (
    <svg viewBox="0 0 60 52" aria-hidden>
      <path d={tower ? 'M9 42 Q18 24 30 19' : 'M51 42 Q42 24 30 19'} fill="none" stroke={colour(rocket.colour).hex} strokeWidth="1.3" opacity="0.6" />
      <circle cx="30" cy="19" r="13.5" fill="#101a2a" />
      <Burst rocket={rocket} x={30} y={19} r={12} w={1.7} />
      {tower
        ? <path d="M5 52 V43 L9 36 L13 43 V52 Z" fill="#a3977e" />
        : <path d="M44 52 V46 L48 42 L52 46 V52 Z M52 52 V47 L55 44 L58 47 V52 Z" fill="#a3977e" />}
    </svg>
  );
}

function Dot({ id }: { id: Colour }) {
  return <span className="sky__dot" style={{ background: colour(id).hex }} aria-hidden />;
}

/** Zehn Randfelder (Zeilen, dann Spalten) um die 5 × 5 Buchstaben. */
function Table({ heads, onHead, onLetter }: { heads: (Colour | undefined)[]; onHead?: (i: number) => void; onLetter?: (l: string) => void }) {
  const head = (i: number) => {
    const c = heads[i];
    const name = `${i < 5 ? 'Zeile' : 'Spalte'} ${(i % 5) + 1}`;
    return (
      <button key={`h${i}`} type="button" data-head={i} className={`sky__head${c ? '' : ' sky__head--free'}`} disabled={!onHead}
        onClick={() => onHead?.(i)} aria-label={`${name}: ${c ? colour(c).name : 'frei'}`}>
        {c ? <><Dot id={c} /><span>{colour(c).name}</span></> : <span>?</span>}
      </button>
    );
  };
  return (
    <div className="sky__table">
      <span className="sky__corner mono" aria-hidden>Zeile ↓ Spalte →</span>
      {[5, 6, 7, 8, 9].map(head)}
      {SKY_TABLE.flatMap((row, r) => [
        head(r),
        ...[...row].map((l) => (onLetter
          ? <button key={l} type="button" data-cell={l} className="sky__cell" onClick={() => onLetter(l)}>{l}</button>
          : <span key={l} className="sky__cell">{l}</span>)),
      ])}
    </div>
  );
}

function Pair({ index, letter }: { index: number; letter?: string }) {
  return (
    <>
      <span className="sky__pair-nr mono">{index + 1}</span>
      {SKY_PAIRS[index].map((r, i) => <span key={i} className="sky__pair-colour"><Dot id={r.colour} />{colour(r.colour).name}</span>)}
      {letter !== undefined && <strong>{letter || '·'}</strong>}
    </>
  );
}

/** NT-03: Signalraketen aussortieren, Tafelfarben bestimmen, Nachricht lesen. */
export function SkySignals({ draft, completed, onDraft, onComplete, verify }: Props) {
  const [current, setCurrent] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [pick, setPick] = useState<Colour>('r');
  const [pair, setPair] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (current !== null && current >= ROCKETS.length) setPlaying(false);
      else setCurrent((current ?? 0) + 1);
    }, current === null ? 200 : FRAME_MS);
    return () => window.clearTimeout(t);
  }, [playing, current]);

  // Nach jedem erledigten Schritt zum Anfang des nächsten springen.
  const ref = useRef<HTMLElement>(null);
  const step = completed ? 2 : draft.includes(SORTED) ? 1 : 0;
  const shown = useRef(step);
  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  const get = (key: string) => draft.find((e) => e.startsWith(`${key}:`))?.slice(key.length + 1);
  const struck = draft.filter((e) => e.startsWith('x:')).map((e) => e.slice(2));
  const save = (next: string[]) => { setMessage(null); onDraft(next); };

  /* ---------- Stufe 2: Nachricht lesen ---------- */
  if (completed) {
    const letters = SKY_PAIRS.map((_, i) => SKY_GREETING[i] ?? get(`l${i}`) ?? '');
    const firstFree = letters.indexOf('');
    const active = pair ?? (firstFree >= 0 ? firstFree : letters.length - 1);
    const write = (l: string) => {
      const key = `l${active}`;
      save([...draft.filter((e) => !e.startsWith(`${key}:`)), `${key}:${l}`]);
      setPair(active < SKY_PAIRS.length - 1 ? active + 1 : active);
    };
    return (
      <section ref={ref} className="sky" aria-labelledby="sky-label">
        <div className="pa__done" role="status">
          <p className="pa__done-title mono">✓ {NT03_TEXT.doneTitle}</p>
          <p>{NT03_TEXT.doneText}</p>
        </div>
        <span id="sky-label" className="sky__label mono">{NT03_TEXT.readLabel}</span>
        <p className="sky__text">{NT03_TEXT.readText}</p>
        <div className="sky__work">
          <div>
            <p className="sky__now" aria-live="polite">
              Paar {active + 1}: {SKY_PAIRS[active].map((r, i) => <span key={i} className="sky__pair-colour"><Dot id={r.colour} />{colour(r.colour).name}</span>)}
              <span className="sky__now-hint">Zeile, dann Spalte</span>
            </p>
            <Table heads={SKY_SOLUTION} onLetter={write} />
          </div>
          <div className="sky__pairs">
            {SKY_PAIRS.map((_, i) => (
              <button key={i} type="button" data-pair={i} className="sky__pair" disabled={i < SKY_GREETING.length} aria-pressed={i === active} onClick={() => setPair(i)}>
                <Pair index={i} letter={letters[i]} />
              </button>
            ))}
          </div>
        </div>
        <p className="sky__read mono" aria-live="polite">{SKY_GREETING} {letters.slice(SKY_GREETING.length).map((l) => l || '·').join('')}</p>
      </section>
    );
  }

  /* ---------- Schritt 2: Farben der Tafel ---------- */
  if (draft.includes(SORTED)) {
    const heads = Array.from({ length: 10 }, (_, i) => get(`h${i}`) as Colour | undefined);
    const tapHead = (i: number) => {
      const group = i < 5 ? [0, 1, 2, 3, 4] : [5, 6, 7, 8, 9];
      const same = heads[i] === pick;
      // Eine Farbe steht je Rand nur einmal: bisherigen Platz freigeben.
      const rest = draft.filter((e) => !e.startsWith(`h${i}:`) && !group.some((g) => e === `h${g}:${pick}`));
      save(same ? rest : [...rest, `h${i}:${pick}`]);
    };
    const submit = async () => {
      if (heads.some((h) => !h)) return setMessage(NT03_TEXT.incomplete);
      if (await verify(heads as string[])) return onComplete();
      const ok = heads.filter((h, i) => h === SKY_SOLUTION[i]).length;
      setMessage(`${ok} von 10 Farben ${ok === 1 ? 'steht' : 'stehen'} richtig.`);
    };
    return (
      <section ref={ref} className="sky" aria-labelledby="sky-label">
        <span id="sky-label" className="sky__label mono">{NT03_TEXT.tableLabel}</span>
        {NT03_TEXT.tableSteps.map((s) => <p key={s} className="sky__text">{s}</p>)}
        <div className="sky__palette" role="group" aria-label="Farbe wählen">
          {COLOURS.map((c) => (
            <button key={c.id} type="button" data-pick={c.id} aria-pressed={pick === c.id} onClick={() => setPick(c.id)}><Dot id={c.id} />{c.name}</button>
          ))}
        </div>
        <div className="sky__work">
          <Table heads={heads} onHead={tapHead} />
          <div className="sky__pairs">
            {SKY_PAIRS.map((_, i) => <div key={i} className="sky__pair"><Pair index={i} /></div>)}
          </div>
        </div>
        <button type="button" className="btn" onClick={submit}>{NT03_TEXT.tableSubmit}</button>
        {message && <p className="sky__msg" role="alert">{message}</p>}
      </section>
    );
  }

  /* ---------- Schritt 1: Signale aussortieren ---------- */
  const rocket = current ? ROCKETS[current - 1] : null;
  const isStruck = !!current && struck.includes(String(current));
  const toggle = () => {
    if (!current) return;
    const e = `x:${current}`;
    save(isStruck ? draft.filter((d) => d !== e) : [...draft, e]);
  };
  // Erstes Antippen zeigt die Rakete, erneutes Antippen streicht sie.
  const tapFrame = (nr: number) => {
    if (!playing && current === nr) return toggle();
    setPlaying(false);
    setCurrent(nr);
  };
  const play = () => {
    if (playing) return setPlaying(false);
    if (current === null || current >= ROCKETS.length) setCurrent(null);
    setPlaying(true);
  };
  const submitSort = () => {
    const right = struck.filter((n) => SKY_FOREIGN.includes(n)).length;
    const wrong = struck.length - right;
    if (right === SKY_FOREIGN.length && wrong === 0) { setPlaying(false); return save([...draft, SORTED]); }
    const left = ROCKETS.length - struck.length;
    if (left !== SKY_PAIRS.length * 2) return setMessage(`Es sind noch ${left} Raketen übrig. In der Signalkiste fehlten aber genau 32.`);
    setMessage(`Die Anzahl stimmt, aber ${wrong === 1 ? 'eine gestrichene Rakete war' : `${wrong} gestrichene Raketen waren`} doch ein Signal.`);
  };

  return (
    <section ref={ref} className="sky" aria-labelledby="sky-label">
      <span id="sky-label" className="sky__label mono">{NT03_TEXT.sortLabel}</span>
      {NT03_TEXT.sortSteps.map((s) => <p key={s} className="sky__text">{s}</p>)}
      <div className="sky__screen">
        <Sky rocket={rocket} />
        <div className="sky__controls">
          <button type="button" className="sky__tool mono" onClick={play}>{playing ? NT03_TEXT.stop : NT03_TEXT.play}</button>
          <span className="mono" aria-live={playing ? 'off' : 'polite'}>{rocket ? `Rakete ${rocket.nr} · ${colour(rocket.colour).name}` : 'Keine Rakete gewählt'}</span>
          <button type="button" className="sky__tool sky__tool--strike mono" disabled={!rocket} onClick={toggle}>{isStruck ? NT03_TEXT.restore : NT03_TEXT.strike}</button>
        </div>
      </div>
      <div className="sky__frames">
        {ROCKETS.map((r) => {
          const off = struck.includes(String(r.nr));
          return (
            <button key={r.nr} type="button" data-rocket={r.nr} aria-pressed={current === r.nr}
              className={`sky__frame${off ? ' sky__frame--off' : ''}`}
              aria-label={`Rakete ${r.nr}: ${describe(r)}${off ? ', gestrichen' : ''}`}
              onClick={() => tapFrame(r.nr)}>
              <Frame rocket={r} />
              <span className="mono">{r.nr} {colour(r.colour).name}</span>
            </button>
          );
        })}
      </div>
      <p className="sky__count mono">Noch im Protokoll: {ROCKETS.length - struck.length} Raketen</p>
      <button type="button" className="btn" onClick={submitSort}>{NT03_TEXT.sortSubmit}</button>
      {message && <p className="sky__msg" role="alert">{message}</p>}
    </section>
  );
}
