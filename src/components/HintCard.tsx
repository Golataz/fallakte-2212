import type { HintSlot } from '../data/case';
import './HintCard.css';

const STATUS_LABEL: Record<HintSlot['status'], string> = {
  sealed: 'Versiegelt',
  available: 'Freigegeben',
  solved: 'Ausgewertet',
};

export function HintCard({ hint }: { hint: HintSlot }) {
  const sealed = hint.status === 'sealed';
  return (
    <article className={`hint hint--${hint.status}`} aria-label={`${hint.title}: ${STATUS_LABEL[hint.status]}`}>
      <header className="hint__head mono">
        <span>{hint.code}</span>
        <span className="hint__status">{STATUS_LABEL[hint.status]}</span>
      </header>
      <div className="hint__body">
        {sealed ? (
          <>
            <svg className="hint__lock" width="22" height="22" viewBox="0 0 24 24" aria-hidden>
              <rect x="5" y="11" width="14" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            <span className="hint__lines" aria-hidden>
              <span /><span /><span />
            </span>
          </>
        ) : (
          <p className="hint__content">{hint.content}</p>
        )}
      </div>
    </article>
  );
}
