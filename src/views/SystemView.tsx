import { useEffect, useState } from 'react';
import { Panel } from '../components/Panel';
import { CASE, CHAPTERS } from '../data/case';
import { ACCESS_ID } from '../puzzles/final';
import { useProgressState } from '../state/ProgressContext';
import './SystemView.css';

interface Props {
  onLeave: () => void;
}

const BOOT = [
  'Passwort bestätigt',
  `Identität verifiziert: ${CASE.investigatorId}`,
  `Fallakte ${CASE.caseNumber} wird entschlüsselt`,
  'Ermittlungsmodule werden geladen',
  'Zugriff gewährt',
];

const ROMAN = ['I', 'II', 'III', 'IV', 'V'];
const formatDate = (iso: string) => iso.split('-').reverse().join('.');

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/** Das eigentliche Untersuchungssystem – erreichbar nach wiederhergestelltem Zugang. */
export function SystemView({ onLeave }: Props) {
  const granted = !!useProgressState().puzzles[ACCESS_ID]?.solvedAt;
  const [lines, setLines] = useState(() => (reducedMotion() ? BOOT.length : 0));
  const ready = lines >= BOOT.length;
  const [showContent, setShowContent] = useState(() => reducedMotion());

  // Ohne wiederhergestellten Zugang zurück zur Zugangskontrolle.
  useEffect(() => {
    if (!granted) onLeave();
  }, [granted, onLeave]);

  // Startsequenz: Zeile für Zeile, danach der Inhalt.
  useEffect(() => {
    if (ready) {
      const t = window.setTimeout(() => setShowContent(true), 450);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setLines((n) => n + 1), lines === 0 ? 300 : 380);
    return () => window.clearTimeout(t);
  }, [lines, ready]);

  if (!granted) return null;

  return (
    <div className="system view-enter">
      <ol className="system__boot mono" aria-label="Systemstart">
        {BOOT.slice(0, lines).map((l, i) => (
          <li key={l} className={i === BOOT.length - 1 ? 'system__boot-ok' : undefined}>
            <span aria-hidden>&gt;</span> {l}
            {i === BOOT.length - 1 ? '' : <span className="system__boot-dots" aria-hidden> … ok</span>}
          </li>
        ))}
        {!ready && <li className="system__boot-cursor" aria-hidden><span className="system__cursor" /></li>}
      </ol>

      {showContent && (
        <Panel code="SYS-01" title="Untersuchungssystem" className="system__panel">
          <div className="system__welcome" role="status">
            <p className="system__granted mono">
              <span className="system__granted-mark" aria-hidden>✓</span> Zugang gewährt
            </p>
            <h3 className="system__title">
              Willkommen im Untersuchungssystem, Ermittlerin {CASE.investigatorId}.
            </h3>
            <div className="system__text">
              <p>
                Die Passwort-Wiederherstellung ist abgeschlossen. Mit den drei ermittelten Antworten
                wurde der Zugang zur Fallakte {CASE.caseNumber} freigegeben.
              </p>
              <p>Die Einleitung ist beendet. Die eigentliche Ermittlung beginnt.</p>
            </div>
          </div>

          <dl className="system__meta mono">
            <div><dt>Ermittler-ID</dt><dd>{CASE.investigatorId}</dd></div>
            <div><dt>Akte</dt><dd>{CASE.caseNumber}</dd></div>
            <div><dt>Aktenzeichen</dt><dd>{CASE.caseRef}</dd></div>
            <div><dt>Status</dt><dd className="system__active">Zugriff aktiv</dd></div>
          </dl>

          <section className="system__chapters" aria-labelledby="sys-chapters">
            <h4 id="sys-chapters" className="system__head mono">Ermittlungsabschnitte</h4>
            <ol className="system__list">
              {CHAPTERS.map((c, i) => (
                <li key={c.id} className="system__chapter">
                  <span className="system__chapter-nr mono">{ROMAN[i]}</span>
                  <span className="system__chapter-label">{c.label}</span>
                  <span className="system__chapter-date mono">{formatDate(c.date)}</span>
                  <span className="system__chapter-state mono">Freigabe folgt</span>
                </li>
              ))}
            </ol>
          </section>

          <p className="system__pending mono">
            <span className="system__cursor" aria-hidden />
            Ermittlungsmodule werden zu gegebener Zeit freigeschaltet
          </p>

          <div className="system__footer">
            <button type="button" className="link" onClick={onLeave}>Sitzung beenden</button>
            <span className="system__session mono">Sitzung verifiziert</span>
          </div>
        </Panel>
      )}
    </div>
  );
}
