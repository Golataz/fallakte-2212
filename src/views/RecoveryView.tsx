import { Panel } from '../components/Panel';
import { PuzzlePlaceholder } from '../components/PuzzlePlaceholder';
import { CASE, RECOVERY_HINTS } from '../data/case';
import '../components/Form.css';
import './RecoveryView.css';

interface Props {
  onBack: () => void;
}

const STEPS = [
  { code: '01', label: 'Automatische Wiederherstellung', state: 'Fehlgeschlagen', tone: 'alert' },
  { code: '02', label: 'Sicherheitsprüfung', state: 'Ausstehend', tone: 'active' },
  { code: '03', label: 'Zugang wiederherstellen', state: 'Gesperrt', tone: 'idle' },
] as const;

export function RecoveryView({ onBack }: Props) {
  return (
    <div className="recovery view-enter">
      <nav className="recovery__crumbs mono" aria-label="Pfad">
        <button type="button" className="recovery__back" onClick={onBack}>← Zugangskontrolle</button>
        <span aria-hidden>/</span>
        <span>Passwort-Wiederherstellung</span>
      </nav>

      <Panel code="SEC-02" title="Passwort-Wiederherstellung">
        <ol className="recovery__steps">
          {STEPS.map((s) => (
            <li key={s.code} className={`recovery__step recovery__step--${s.tone}`}>
              <span className="recovery__step-code mono">{s.code}</span>
              <span className="recovery__step-label">{s.label}</span>
              <span className="recovery__step-state mono">{s.state}</span>
            </li>
          ))}
        </ol>

        <div className="recovery__alert" role="status">
          <p className="recovery__alert-title mono">
            <span className="recovery__alert-icon" aria-hidden>!</span>
            Automatische Wiederherstellung nicht möglich.
          </p>
          <p>Die hinterlegte Identität des Auftraggebers wurde verschlüsselt.</p>
          <p>
            Zur Wiederherstellung des Zugangs muss zunächst eine Sicherheitsprüfung
            abgeschlossen werden.
          </p>
          <p className="recovery__alert-meta mono">
            Ermittler-ID {CASE.investigatorId} · Fehlercode ID-ENC-0x2212
          </p>
        </div>

        <section className="recovery__question" aria-labelledby="sq-title">
          <div className="recovery__memo">
            <span id="sq-title" className="recovery__memo-label mono">Sicherheitsfrage 01</span>
            <blockquote className="recovery__memo-text">
              „Der Zugang wurde nicht für irgendeine Person erstellt. Nur jemand,
              der den ersten Hinweis versteht, kann ihn öffnen.“
            </blockquote>
            <span className="recovery__memo-sign mono">— Hinterlegt durch: ████████</span>
          </div>
        </section>

        <PuzzlePlaceholder hints={RECOVERY_HINTS} />
      </Panel>
    </div>
  );
}
