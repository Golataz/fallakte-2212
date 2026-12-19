import { useState } from 'react';
import type { CaseDocument, Claim, K1_CONTRADICTIONS } from '../../puzzles/k1bw01';
import type { ConfrontationResult } from '../../puzzles/verify';
import './PhotoSequencer.css';
import './ContradictionBoard.css';

interface Props {
  text: typeof K1_CONTRADICTIONS;
  claims: Claim[];
  /** Unterlagen, die vorgelegt werden können (ohne den angefochtenen Bericht). */
  documents: CaseDocument[];
  /** Ids der Angaben, die widerlegt werden müssen. */
  required: string[];
  /** Bereits widerlegte Angaben (gespeichert im Fortschritt). */
  refuted: string[];
  completed: boolean;
  onRefute: (ids: string[]) => void;
  onComplete: () => void;
  verify: (claimId: string, letter: string) => Promise<ConfrontationResult>;
}

type Feedback = { tone: 'ok' | 'no'; text: string } | null;

/** Stufe 1: Angaben eines Berichts durch Gegenüberstellung mit anderen Unterlagen widerlegen. */
export function ContradictionBoard({
  text, claims, documents, required, refuted, completed, onRefute, onComplete, verify,
}: Props) {
  const [claimId, setClaimId] = useState<string | null>(null);
  const [letter, setLetter] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [checking, setChecking] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [fresh, setFresh] = useState<string | null>(null);

  const done = completed ? required : refuted;
  const count = required.filter((id) => done.includes(id)).length;

  const confront = async () => {
    if (!claimId || !letter || checking) return;
    setChecking(true);
    const result = await verify(claimId, letter);
    setChecking(false);
    if (result === 'refuted') {
      const next = refuted.includes(claimId) ? refuted : [...refuted, claimId];
      onRefute(next);
      setFresh(claimId);
      setFeedback({ tone: 'ok', text: claims.find((c) => c.id === claimId)?.finding ?? '' });
      setClaimId(null);
      setLetter(null);
      if (required.every((id) => next.includes(id))) onComplete();
    } else {
      setFeedback({ tone: 'no', text: result === 'confirmed' ? text.confirmed(letter) : text.noContradiction(letter) });
      setShaking(true);
    }
  };

  return (
    <section className={`contra${completed ? ' contra--done' : ''}`} aria-label={text.label}>
      <p className="viewer__instruction">
        <span className="viewer__instruction-mark mono">{text.label}</span>
        {completed ? text.doneText : text.instruction}
      </p>

      <div className="contra__status mono">
        <span>Widerlegte Angaben</span>
        <span className="contra__count">
          {Array.from({ length: required.length }, (_, i) => (
            <span key={i} className={`contra__pip${i < count ? ' contra__pip--on' : ''}`} aria-hidden />
          ))}
          <span>{count}/{required.length}</span>
        </span>
      </div>

      <div className="contra__grid">
        <fieldset className="contra__col" disabled={completed}>
          <legend className="contra__legend mono">{text.claimsLabel}</legend>
          <ul className="contra__claims">
            {claims.map((c) => {
              const isRefuted = done.includes(c.id);
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    className={`contra__claim${claimId === c.id ? ' contra__claim--sel' : ''}${isRefuted ? ' contra__claim--refuted' : ''}${fresh === c.id ? ' contra__claim--fresh' : ''}`}
                    aria-pressed={claimId === c.id}
                    disabled={isRefuted}
                    onClick={() => { setClaimId(c.id); setFeedback(null); }}
                  >
                    <span className="contra__no mono">Satz {c.no}</span>
                    <span className="contra__text">{c.text}</span>
                    {isRefuted && (
                      <span className="contra__mark mono">Widerlegt · Dok. {c.refutedBy}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <fieldset className="contra__col" disabled={completed}>
          <legend className="contra__legend mono">{text.evidenceLabel}</legend>
          <div className="contra__docs">
            {documents.map((d) => (
              <button
                key={d.letter}
                type="button"
                className={`contra__doc${letter === d.letter ? ' contra__doc--sel' : ''}`}
                aria-pressed={letter === d.letter}
                onClick={() => { setLetter(d.letter); setFeedback(null); }}
              >
                <span className="contra__doc-letter">{d.letter}</span>
                <span className="contra__doc-kind">{d.kind}</span>
              </button>
            ))}
          </div>

          {!completed && (
            <div
              className={`contra__action${shaking ? ' shake' : ''}`}
              onAnimationEnd={(e) => { if (e.target === e.currentTarget) setShaking(false); }}
            >
              <button type="button" className="btn contra__btn" onClick={confront} disabled={!claimId || !letter || checking}>
                {checking ? 'Prüfe …' : text.submit}
              </button>
              <span className="contra__pick mono">
                {claimId ? `Satz ${claims.find((c) => c.id === claimId)?.no}` : 'Satz –'}
                {' ⟷ '}
                {letter ? `Dok. ${letter}` : 'Dok. –'}
              </span>
            </div>
          )}
        </fieldset>
      </div>

      {feedback && !completed && (
        feedback.tone === 'ok' ? (
          <p className="contra__finding" role="status">
            <span className="mono">Widerspruch belegt</span>
            {feedback.text}
          </p>
        ) : (
          <div className="notice" role="alert"><span>{feedback.text}</span></div>
        )
      )}

      {completed && (
        <p className="seq__confirmed mono" role="status"><span aria-hidden>✓</span> {text.doneTitle}</p>
      )}
    </section>
  );
}
