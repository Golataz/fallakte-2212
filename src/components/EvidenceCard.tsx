import type { EvidenceSlot, EvidenceStatus } from '../data/case';
import './EvidenceCard.css';

const STATUS_LABEL: Record<EvidenceStatus, string> = {
  sealed: 'Versiegelt',
  available: 'Zur Analyse',
  solved: 'Abgeschlossen',
};

interface Props {
  slot: EvidenceSlot;
  status: EvidenceStatus;
  open?: boolean;
  onOpen?: () => void;
}

export function EvidenceCard({ slot, status, open = false, onOpen }: Props) {
  const head = (
    <header className="evcard__head mono">
      <span>{slot.code}</span>
      <span className="evcard__status">{open ? 'Geöffnet' : STATUS_LABEL[status]}</span>
    </header>
  );

  if (status === 'sealed' || !onOpen) {
    return (
      <article className="evcard evcard--sealed" aria-label={`${slot.code}: ${STATUS_LABEL[status]}`}>
        {head}
        <div className="evcard__body">
          <svg className="evcard__icon" width="22" height="22" viewBox="0 0 24 24" aria-hidden>
            <rect x="5" y="11" width="14" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          <span className="evcard__lines" aria-hidden>
            <span /><span /><span />
          </span>
        </div>
      </article>
    );
  }

  return (
    <button
      type="button"
      className={`evcard evcard--${status}${open ? ' evcard--open' : ''}`}
      onClick={onOpen}
      aria-expanded={open}
      aria-label={`${slot.code} · ${slot.title}: ${STATUS_LABEL[status]}`}
    >
      {head}
      <span className="evcard__body">
        {status === 'solved' ? (
          <svg className="evcard__icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden>
            <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M7.5 12.3 L10.6 15.4 L16.5 9.3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg className="evcard__icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden>
            <path d="M6 3.5h8.5L18.5 7.5V20.5H6Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M14.5 3.5V7.5H18.5M8.5 11h7M8.5 14h7M8.5 17h4.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
          </svg>
        )}
        <span className="evcard__title">{slot.title}</span>
        <span className="evcard__action mono">
          {open ? 'Unten geöffnet' : status === 'solved' ? 'Protokoll ansehen' : 'Analyse öffnen'}
          <span aria-hidden> {open ? '↓' : '→'}</span>
        </span>
      </span>
    </button>
  );
}
