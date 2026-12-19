import type { PuzzleDefinition } from '../../puzzles/types';
import './SuccessReport.css';

interface Props {
  success: PuzzleDefinition['success'];
  /** Gespeichertes Lösungswort – wird nur bei gesetztem `success.resultLabel` angezeigt. */
  result?: string | null;
  animate: boolean;
}

export function SuccessReport({ success, result, animate }: Props) {
  return (
    <section className={`success${animate ? ' success--new' : ''}`} role="status" aria-live="polite">
      <svg className="success__seal" width="54" height="54" viewBox="0 0 54 54" aria-hidden>
        <circle className="success__ring" cx="27" cy="27" r="24" />
        <circle cx="27" cy="27" r="19" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
        <path className="success__check" d="M18 27.5 L24.5 34 L36.5 21" />
      </svg>
      <div className="success__text">
        <p className="success__title mono">{success.title}</p>
        <p className="success__subtitle mono">{success.subtitle}</p>
        <div className="success__body">
          {success.body.map((p) => <p key={p}>{p}</p>)}
        </div>
        {success.resultLabel && result && (
          <div className="success__result">
            <span className="success__result-label mono">{success.resultLabel}</span>
            <span className={`success__result-value mono${result.length > 10 ? ' success__result-value--long' : ''}`}>{result}</span>
            <span className="success__result-note mono">Im Ermittlungsdatensatz gespeichert</span>
          </div>
        )}
        {success.reference && (
          <p className="success__ref mono">
            <span aria-hidden>→</span> {success.reference}
          </p>
        )}
      </div>
    </section>
  );
}
