import { CASE } from '../data/case';
import { Emblem } from './Emblem';
import { StatusIndicator } from './StatusIndicator';
import './SystemHeader.css';

export function SystemHeader() {
  return (
    <header className="sysheader">
      <div className="sysheader__brand">
        <Emblem size={42} />
        <div className="sysheader__titles">
          <span className="sysheader__system mono">{CASE.system}</span>
          <h1 className="sysheader__case">
            Fallakte <span className="sysheader__num">{CASE.caseNumber}</span>
          </h1>
        </div>
      </div>

      <div className="sysheader__meta">
        <StatusIndicator label="System online" />
        <span className="sysheader__class mono">
          <span className="sysheader__class-label">Klassifizierung</span>
          <span className="sysheader__class-value">{CASE.classification}</span>
        </span>
      </div>
    </header>
  );
}
