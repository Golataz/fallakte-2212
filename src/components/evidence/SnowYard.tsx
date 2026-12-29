import { useState } from 'react';
import {
  NT01_TEXT, YARD_COLS, YARD_COL_COUNTS, YARD_GATES, YARD_LAMPS, YARD_OBSTACLES,
  YARD_ROWS, YARD_ROW_COUNTS, YARD_SOLUTION, YARD_START,
} from '../../puzzles/nt01';
import './SnowYard.css';

interface Props {
  /** Entwurf: Felder der Fährte, dazu Notizen „x:B3“/„o:B3“ und Zählernotizen „c0:3“/„r2:5“. */
  draft: string[];
  completed: boolean;
  onDraft: (entries: string[]) => void;
  onComplete: () => void;
  verify: (path: string[]) => Promise<boolean>;
}

const pos = (id: string) => ({ x: YARD_COLS.indexOf(id[0]), y: YARD_ROWS.indexOf(id[1]) });
const cell = (x: number, y: number) => YARD_COLS[x] + YARD_ROWS[y];

/** Felder von `from` (ausschließlich) bis `to` auf gerader Strecke, sonst null. */
function straight(from: string, to: string): string[] | null {
  const a = pos(from);
  const b = pos(to);
  if (a.x !== b.x && a.y !== b.y) return null;
  const dx = Math.sign(b.x - a.x);
  const dy = Math.sign(b.y - a.y);
  const out: string[] = [];
  for (let { x, y } = a; x !== b.x || y !== b.y;) {
    x += dx;
    y += dy;
    out.push(cell(x, y));
  }
  return out;
}

/** Stufe 1 von NT-01: Fährte auf dem Hofplan zeichnen. */
export function SnowYard({ draft, completed, onDraft, onComplete, verify }: Props) {
  const [mode, setMode] = useState<'draw' | 'note'>('draw');
  const [message, setMessage] = useState<string | null>(null);

  const saved = draft.filter((e) => !e.includes(':'));
  const path = completed ? YARD_SOLUTION : saved.length ? saved : [YARD_START];
  const extras = new Map(draft.filter((e) => e.includes(':')).map((e) => {
    const [k, v] = e.split(':');
    return k === 'x' || k === 'o' ? [v, k] as const : [k, v] as const;
  }));

  const save = (nextPath: string[], nextExtras: Map<string, string> = extras) => {
    setMessage(null);
    onDraft([...nextPath, ...[...nextExtras].map(([k, v]) => (v === 'x' || v === 'o' ? `${v}:${k}` : `${k}:${v}`))]);
  };

  const tap = (id: string) => {
    if (completed || id in YARD_OBSTACLES) return;
    if (mode === 'note') {
      if (path.includes(id)) return;
      const next = new Map(extras);
      const now = next.get(id);
      if (!now) next.set(id, 'x');
      else if (now === 'x') next.set(id, 'o');
      else next.delete(id);
      return save(path, next);
    }
    const at = path.indexOf(id);
    if (at >= 0) {
      // Letztes Feld noch einmal antippen nimmt es zurück, sonst Kürzung bis zum Feld.
      return save(path.slice(0, at === path.length - 1 ? Math.max(1, at) : at + 1));
    }
    const way = straight(path[path.length - 1], id);
    if (!way || way.some((c) => c in YARD_OBSTACLES || path.includes(c))) return setMessage(NT01_TEXT.blocked);
    save([...path, ...way]);
  };

  const counter = (key: string, raw: number, own: number, name: string) => {
    const value = Number(extras.get(key) ?? raw);
    const lower = () => {
      const next = new Map(extras);
      if (value === 0) next.delete(key);
      else next.set(key, String(value - 1));
      save(path, next);
    };
    return (
      <button key={key} type="button" className={`yard__count mono${value !== raw ? ' yard__count--edited' : ''}${value === own ? ' yard__count--match' : ''}`}
        onClick={lower} disabled={completed}
        aria-label={`${name}: Zählerstand ${raw}, eigene Notiz ${value}, gezeichnet ${own}`}>
        <b>{value}</b><small>{own}</small>
      </button>
    );
  };

  const submit = async () => {
    if (!(path[path.length - 1] in YARD_GATES)) return setMessage(NT01_TEXT.noGate);
    if (await verify(path)) onComplete();
    else setMessage(NT01_TEXT.failure);
  };

  return (
    <section className="yard" aria-labelledby="yard-label">
      <span id="yard-label" className="yard__label mono">{NT01_TEXT.label}</span>
      {!completed && (
        <>
          <p className="yard__instruction">{NT01_TEXT.instruction}</p>
          <ul className="yard__help">{NT01_TEXT.steps.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="yard__tools">
            <div role="group" aria-label="Werkzeug">
              {(['draw', 'note'] as const).map((m) => (
                <button key={m} type="button" className={`yard__tool mono${mode === m ? ' yard__tool--on' : ''}`}
                  aria-pressed={mode === m} onClick={() => setMode(m)}>
                  {m === 'draw' ? NT01_TEXT.draw : `${NT01_TEXT.note} × ○`}
                </button>
              ))}
            </div>
            <div>
              <button type="button" className="yard__tool mono" onClick={() => save([YARD_START])}>{NT01_TEXT.clear}</button>
              <button type="button" className="yard__tool mono" onClick={() => save(path, new Map([...extras].filter(([k]) => !/^[cr]\d$/.test(k))))}>{NT01_TEXT.resetCounters}</button>
            </div>
          </div>
        </>
      )}

      <div className="yard__board">
        <span />
        {YARD_COLS.map((c) => <span key={c} className="yard__axis mono">{c}</span>)}
        <span />
        <div className="yard__rows mono">{YARD_ROWS.map((r) => <span key={r} className="yard__axis">{r}</span>)}</div>
        <div className="yard__field">
          {YARD_ROWS.flatMap((_, y) => YARD_COLS.map((__, x) => {
            const id = cell(x, y);
            const obstacle = YARD_OBSTACLES[id];
            const gate = YARD_GATES[id];
            const lamp = YARD_LAMPS[id];
            const note = path.includes(id) ? undefined : extras.get(id);
            return (
              <button key={id} type="button" data-cell={id} disabled={completed || !!obstacle} onClick={() => tap(id)}
                className={`yard__cell${obstacle ? ` yard__cell--${obstacle}` : ''}${gate ? ' yard__cell--gate' : ''}${path.includes(id) ? ' yard__cell--path' : ''}`}
                aria-label={`Feld ${id}${obstacle ? (obstacle === 'tree' ? ', Baum' : ', Brunnen') : ''}${gate ? `, Tor ${gate}` : ''}${lamp ? `, Laterne ${lamp}` : ''}${path.includes(id) ? ', Fährte' : ''}${note ? (note === 'x' ? ', ausgeschlossen' : ', vermutet') : ''}`}>
                {obstacle === 'tree' && <svg viewBox="0 0 24 24" aria-hidden><path d="M12 3 L18 12 H15 L20 19 H4 L9 12 H6 Z M12 19 V22" /></svg>}
                {obstacle === 'fountain' && <svg viewBox="0 0 24 24" aria-hidden><path d="M4 15 H20 L18 20 H6 Z M12 15 V7 M12 7 C9 4 7 7 7 10 M12 7 C15 4 17 7 17 10" /></svg>}
                {lamp && <i className="yard__lamp mono">{lamp}</i>}
                {note && <span className={`yard__note yard__note--${note}`}>{note === 'x' ? '×' : '○'}</span>}
              </button>
            );
          }))}
          <svg className="yard__trail" viewBox="0 0 8 8" aria-hidden>
            <polyline points={path.map((id) => `${pos(id).x + 0.5},${pos(id).y + 0.5}`).join(' ')} />
            {path.map((id, i) => {
              const p = pos(id);
              const n = pos(path[i + 1] ?? id);
              const o = pos(path[i - 1] ?? id);
              const [a, b] = path[i + 1] ? [p, n] : [o, p];
              const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90;
              return (
                <g key={id} transform={`translate(${p.x + 0.5} ${p.y + 0.5}) rotate(${path.length === 1 ? 180 : angle})`}>
                  <ellipse cx="-0.12" rx="0.075" ry="0.21" />
                  <ellipse cx="0.12" rx="0.075" ry="0.21" />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="yard__rows">
          {YARD_ROWS.map((r, i) => counter(`r${i}`, YARD_ROW_COUNTS[i], path.filter((p) => p[1] === r).length, `Reihe ${r}`))}
        </div>
        <span />
        {YARD_COLS.map((c, i) => counter(`c${i}`, YARD_COL_COUNTS[i], path.filter((p) => p[0] === c).length, `Spalte ${c}`))}
        <span />
      </div>

      <ul className="yard__legend mono">
        <li>D1 Haupteingang</li>
        {Object.entries(YARD_GATES).map(([id, name]) => <li key={id}>{id} Tor {name}</li>)}
        <li>L1 bis L4 Laternen</li>
      </ul>

      {completed ? (
        <div className="pa__done" role="status">
          <p className="pa__done-title mono">✓ {NT01_TEXT.doneTitle}</p>
          <p>{NT01_TEXT.doneText}</p>
        </div>
      ) : (
        <>
          <button type="button" className="btn" onClick={submit}>{NT01_TEXT.submit}</button>
          {message && <p className="yard__msg" role="alert">{message}</p>}
        </>
      )}
    </section>
  );
}
