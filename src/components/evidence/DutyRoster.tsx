import { useEffect, useRef, useState } from 'react';
import { BREAKS, NT04_TEXT, ROSTER_SOLUTION, STAFF, STATEMENTS, STATIONS } from '../../puzzles/nt04';
import { StaffPortrait } from '../StaffPortrait';
import './DutyRoster.css';

interface Props {
  /** Entwurf: „a02:+“ bzw. „a02:x“ (Tafel a–c, Zeile, Spalte), „alibi0:ja“ / „alibi0:nein“. */
  draft: string[];
  completed: boolean;
  onDraft: (entries: string[]) => void;
  onComplete: () => void;
  verify: (entries: string[]) => Promise<boolean>;
}

const FIVE = [0, 1, 2, 3, 4];
const TABLES = [
  { key: 'a', rows: STAFF.map((p) => p.name), cols: STATIONS },
  { key: 'b', rows: STAFF.map((p) => p.name), cols: BREAKS },
  { key: 'c', rows: STATIONS, cols: BREAKS },
];

/** NT-04: Dienstplan per Ausschlussverfahren, danach Alibis markieren. */
export function DutyRoster({ draft, completed, onDraft, onComplete, verify }: Props) {
  const [message, setMessage] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const shown = useRef(completed);
  useEffect(() => {
    if (shown.current === completed) return;
    shown.current = completed;
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [completed]);

  const get = (key: string) => draft.find((e) => e.startsWith(`${key}:`))?.slice(key.length + 1);
  const set = (key: string, value?: string) => {
    setMessage(null);
    const rest = draft.filter((e) => !e.startsWith(`${key}:`));
    onDraft(value ? [...rest, `${key}:${value}`] : rest);
  };

  if (completed) {
    return (
      <section ref={ref} className="duty" aria-labelledby="duty-label">
        <div className="pa__done" role="status">
          <p className="pa__done-title mono">✓ {NT04_TEXT.doneTitle}</p>
          <p>{NT04_TEXT.doneText}</p>
        </div>
        <span id="duty-label" className="duty__label mono">{NT04_TEXT.alibiLabel}</span>
        <p className="duty__text">{NT04_TEXT.alibiText}</p>
        <ul className="duty__staff">
          {STAFF.map((p, i) => {
            const value = get(`alibi${i}`);
            return (
              <li key={p.id} className={value === 'ja' ? 'duty__person duty__person--ok' : 'duty__person'}>
                <StaffPortrait id={p.id} className="duty__portrait" />
                <div className="duty__facts">
                  <strong>{p.name}</strong>
                  <span>{STATIONS[Number(ROSTER_SOLUTION[i])]}</span>
                  <span>Pause {BREAKS[Number(ROSTER_SOLUTION[i + 5])]} Uhr</span>
                </div>
                <div className="duty__choice" role="group" aria-label={`${p.name} um 20:32 Uhr`}>
                  {(['ja', 'nein'] as const).map((v) => (
                    <button key={v} type="button" data-alibi={`${i}${v}`} aria-pressed={value === v} onClick={() => set(`alibi${i}`, value === v ? undefined : v)}>
                      {v === 'ja' ? NT04_TEXT.yes : NT04_TEXT.no}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  const isYes = (t: string, r: number, c: number) => get(`${t}${r}${c}`) === '+';
  const tap = (key: string) => {
    const now = get(key);
    set(key, now === undefined ? 'x' : now === 'x' ? '+' : undefined);
  };
  const submit = async () => {
    const valid = ['a', 'b'].every((t) => FIVE.every((i) =>
      FIVE.filter((j) => isYes(t, i, j)).length === 1 && FIVE.filter((j) => isYes(t, j, i)).length === 1));
    if (!valid) return setMessage(NT04_TEXT.incomplete);
    const entries = ['a', 'b'].flatMap((t) => FIVE.map((r) => String(FIVE.find((c) => isYes(t, r, c)))));
    if (await verify(entries)) return onComplete();
    const ok = entries.filter((e, i) => e === ROSTER_SOLUTION[i]).length;
    setMessage(`${ok} von 10 Zuordnungen ${ok === 1 ? 'stimmt' : 'stimmen'}.`);
  };

  return (
    <section ref={ref} className="duty" aria-labelledby="duty-label">
      <span id="duty-label" className="duty__label mono">{NT04_TEXT.label}</span>
      {NT04_TEXT.steps.map((s) => <p key={s} className="duty__text">{s}</p>)}

      <div className="duty__tables">
        {TABLES.map((t, n) => (
          <div key={t.key} className={`duty__sheet duty__sheet--${t.key}`}>
            <h4 className="mono">{NT04_TEXT.tables[n]}</h4>
            <div className="duty__grid">
              <span />
              {t.cols.map((c) => <span key={c} className={`duty__col${t.key === 'a' ? ' duty__col--tall' : ''}`}><span>{c}</span></span>)}
              {t.rows.map((name, r) => [
                <span key={name} className="duty__row">
                  {t.key !== 'c' && <StaffPortrait id={STAFF[r].id} className="duty__mini" />}
                  {/* weiches Trennzeichen, damit der lange Name umbrechen kann */}
                  <span>{name.replace('kastenrunde', 'kasten\u00adrunde')}</span>
                </span>,
                ...t.cols.map((col, c) => {
                  const key = `${t.key}${r}${c}`;
                  const value = get(key);
                  const implied = !value && FIVE.some((i) => isYes(t.key, r, i) || isYes(t.key, i, c));
                  return (
                    <button key={key} type="button" data-cell={key} onClick={() => tap(key)}
                      className={`duty__cell${value === '+' ? ' duty__cell--yes' : value === 'x' ? ' duty__cell--no' : implied ? ' duty__cell--implied' : ''}`}
                      aria-label={`${name}, ${col}: ${value === '+' ? 'sicher' : value === 'x' || implied ? 'ausgeschlossen' : 'offen'}`}>
                      {value === '+' ? '✓' : value === 'x' || implied ? '×' : ''}
                    </button>
                  );
                }),
              ])}
            </div>
          </div>
        ))}
        <div className="duty__sheet duty__said">
          <h4 className="mono">{NT04_TEXT.statements}</h4>
          <dl>{STATEMENTS.map(([who, text]) => <div key={who}><dt>{who}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </div>

      {draft.length > 0 && <button type="button" className="duty__tool mono" onClick={() => { setMessage(null); onDraft([]); }}>{NT04_TEXT.clear}</button>}
      <button type="button" className="btn" onClick={submit}>{NT04_TEXT.submit}</button>
      {message && <p className="duty__msg" role="alert">{message}</p>}
    </section>
  );
}
