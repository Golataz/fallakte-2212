import { CASE } from '../data/case';
import { formatDate, formatTime, useClock } from '../hooks/useClock';
import './SystemFooter.css';

export function SystemFooter() {
  const now = useClock();
  return (
    <footer className="sysfooter mono">
      <span>{CASE.terminal}</span>
      <span className="sysfooter__sep" aria-hidden>·</span>
      <span>REF {CASE.caseRef}</span>
      <span className="sysfooter__spacer" />
      <time dateTime={now.toISOString()}>
        {formatDate(now)} <span className="sysfooter__time">{formatTime(now)}</span>
      </time>
    </footer>
  );
}
