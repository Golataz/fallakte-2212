import { useEffect, useState } from 'react';
import { proofLabel } from '../../puzzles/k1bw01';
import type { CaseDocument, Claim, K1_CONTRADICTIONS } from '../../puzzles/k1bw01';
import type { ArgumentResult, Objection } from '../../puzzles/verify';
import './PhotoSequencer.css';
import './ContradictionBoard.css';

interface Props {
  text: typeof K1_CONTRADICTIONS;
  claims: Claim[];
  /** Unterlagen, die als Beleg dienen können (ohne den angefochtenen Bericht). */
  documents: CaseDocument[];
  /** Gespeicherter Entwurf der Beweisführung, Format „claimId:B+C“. */
  draft: string[];
  completed: boolean;
  onDraft: (entries: string[]) => void;
  onComplete: () => void;
  verify: (objections: Objection[]) => Promise<ArgumentResult>;
}

const MAX_DOCS = 2;
/** Wartezeit nach einer nicht schlüssigen Beweisführung (wächst je Versuch). */
const lockSeconds = (failed: number) => Math.min(20 * failed, 90);

const parse = (draft: string[]): Record<string, string[]> =>
  Object.fromEntries(
    draft.map((e) => {
      const [id, docs = ''] = e.split(':');
      return [id, docs ? docs.split('+') : []];
    }),
  );
const serialize = (map: Record<string, string[]>) =>
  Object.entries(map).map(([id, docs]) => `${id}:${docs.join('+')}`);

/** Stufe 1: falsche Angaben beanstanden, mit Unterlagen belegen und gesammelt einreichen. */
export function ContradictionBoard({ text, claims, documents, draft, completed, onDraft, onComplete, verify }: Props) {
  const objections = parse(draft);
  const [result, setResult] = useState<ArgumentResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [failed, setFailed] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [now, setNow] = useState(() => Date.now());

  const remaining = Math.max(0, Math.ceil((lockUntil - now) / 1000));
  useEffect(() => {
    if (lockUntil <= Date.now()) return;
    const t = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(t);
  }, [lockUntil]);

  const update = (next: Record<string, string[]>) => {
    setResult(null);
    onDraft(serialize(next));
  };
  const toggleObjection = (id: string) => {
    const next = { ...objections };
    if (id in next) delete next[id];
    else next[id] = [];
    update(next);
  };
  const toggleDoc = (id: string, letter: string) => {
    const docs = objections[id] ?? [];
    const has = docs.includes(letter);
    if (!has && docs.length >= MAX_DOCS) return;
    const nextDocs = has ? docs.filter((l) => l !== letter) : [...docs, letter].sort();
    update({ ...objections, [id]: nextDocs });
  };

  const entries = Object.entries(objections);
  const incomplete = entries.some(([, docs]) => docs.length === 0);
  const canSubmit = entries.length > 0 && !incomplete && !checking && remaining === 0;

  const submit = async () => {
    if (!canSubmit) return;
    setChecking(true);
    const res = await verify(entries.map(([claimId, letters]) => ({ claimId, letters })));
    setChecking(false);
    if (res.solved) {
      onComplete();
      return;
    }
    const n = failed + 1;
    setFailed(n);
    setResult(res);
    setShaking(true);
    const until = Date.now() + lockSeconds(n) * 1000;
    setNow(Date.now());
    setLockUntil(until);
  };

  return (
    <section className={`contra${completed ? ' contra--done' : ''}`} aria-label={text.label}>
      <p className="viewer__instruction">
        <span className="viewer__instruction-mark mono">{text.label}</span>
        {completed ? text.doneText : text.instruction}
      </p>

      <ol className="contra__claims">
        {claims.map((c) => {
          const refuted = completed && !!c.proof;
          const objected = !completed && c.id in objections;
          const docs = objections[c.id] ?? [];
          return (
            <li
              key={c.id}
              className={`contra__claim${objected ? ' contra__claim--sel' : ''}${refuted ? ' contra__claim--refuted' : ''}${completed && !c.proof ? ' contra__claim--kept' : ''}`}
            >
              <div className="contra__claim-main">
                <span className="contra__no mono">Satz {c.no}</span>
                <span className="contra__text">{c.text}</span>
                {!completed && (
                  <button
                    type="button"
                    className="contra__object mono"
                    aria-pressed={objected}
                    onClick={() => toggleObjection(c.id)}
                  >
                    {objected ? text.withdraw : text.object}
                  </button>
                )}
              </div>

              {objected && (
                <div className="contra__proof">
                  <span className="contra__legend mono">{text.evidenceLabel}</span>
                  <div className="contra__chips">
                    {documents.map((d) => {
                      const on = docs.includes(d.letter);
                      return (
                        <button
                          key={d.letter}
                          type="button"
                          className={`contra__chip${on ? ' contra__chip--on' : ''}`}
                          aria-pressed={on}
                          disabled={!on && docs.length >= MAX_DOCS}
                          onClick={() => toggleDoc(c.id, d.letter)}
                          title={d.kind}
                        >
                          <span className="contra__chip-letter">{d.letter}</span>
                          <span className="contra__chip-kind">{d.kind}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {refuted && (
                <>
                  <span className="contra__mark mono">Widerlegt · {proofLabel(c)}</span>
                  <p className="contra__finding-text">{c.finding}</p>
                </>
              )}
            </li>
          );
        })}
      </ol>

      {!completed && (
        <div
          className={`contra__action${shaking ? ' shake' : ''}`}
          onAnimationEnd={(e) => { if (e.target === e.currentTarget) setShaking(false); }}
        >
          <span className="contra__summary mono">
            Beanstandet: {entries.length}
            {incomplete && ' · Beleg fehlt'}
          </span>
          <button type="button" className="btn contra__btn" onClick={submit} disabled={!canSubmit}>
            {checking ? 'Prüfe …' : remaining > 0 ? text.locked(remaining) : text.submit}
          </button>
        </div>
      )}

      {result && !completed && (
        <div className="notice" role="alert">
          <span>
            <strong>{text.failureTitle}</strong><br />
            {text.failure(result.correct, result.total, result.wrong)}
          </span>
        </div>
      )}

      {completed && (
        <p className="seq__confirmed mono" role="status"><span aria-hidden>✓</span> {text.doneTitle}</p>
      )}
    </section>
  );
}
