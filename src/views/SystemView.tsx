import { Fragment, useEffect, useState } from 'react';
import { Panel } from '../components/Panel';
import { CASE, CHAPTERS } from '../data/case';
import { isPreview, isReleased } from '../lib/release';
import { ACCESS_ID } from '../puzzles/final';
import { CHAPTER_CONTENTS } from '../data/chapters';
import type { ViewId } from '../hooks/useView';
import { GiftParcel } from '../components/GiftParcel';
import { INTERLUDES, INTERLUDE_TEXT } from '../data/interludes';
import { useInterludeAccess } from '../state/interludes';
import { useOpenLeads } from '../state/leads';
import { useProgressState } from '../state/ProgressContext';
import './SystemView.css';

interface Props {
  onLeave: () => void;
  onOpenChapter: (view: ViewId) => void;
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

/** Startsequenz nur beim ersten Betreten pro Sitzung (nicht bei Rückkehr aus einem Kapitel). */
let bootShown = false;
const skipBoot = () => bootShown || reducedMotion();

/** Das eigentliche Untersuchungssystem – erreichbar nach wiederhergestelltem Zugang. */
export function SystemView({ onLeave, onOpenChapter }: Props) {
  const { puzzles } = useProgressState();
  const granted = !!puzzles[ACCESS_ID]?.solvedAt;
  const leads = useOpenLeads();
  const interludeAccess = useInterludeAccess();
  const [lines, setLines] = useState(() => (skipBoot() ? BOOT.length : 0));
  const ready = lines >= BOOT.length;
  const [showContent, setShowContent] = useState(() => skipBoot());

  // Ohne wiederhergestellten Zugang zurück zur Zugangskontrolle.
  useEffect(() => {
    if (!granted) onLeave();
  }, [granted, onLeave]);

  // Startsequenz: Zeile für Zeile, danach der Inhalt.
  useEffect(() => {
    if (ready) {
      bootShown = true;
      const t = window.setTimeout(() => setShowContent(true), 450);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setLines((n) => n + 1), lines === 0 ? 300 : 380);
    return () => window.clearTimeout(t);
  }, [lines, ready]);

  if (!granted) return null;

  const solvedNotes = INTERLUDES.filter((n) => puzzles[n.id]?.solvedAt).length;
  const openNote = INTERLUDES.some((n) => n.puzzleId && isReleased(n.date) && !puzzles[n.id]?.solvedAt);
  const nextNote = INTERLUDES.find((n) => !puzzles[n.id]?.solvedAt);
  const interludeRow = (
    <>
      <span className="system__chapter-nr mono" aria-hidden>+</span>
      <span className="system__chapter-label">
        {INTERLUDE_TEXT.title}
        {interludeAccess && <span className="system__chapter-sub">{solvedNotes} von {INTERLUDES.length} ausgewertet</span>}
      </span>
      <span className="system__chapter-date mono">{formatDate((nextNote ?? INTERLUDES[INTERLUDES.length - 1]).date)}</span>
    </>
  );
  const interludes = interludeAccess ? (
    <li className="system__row">
      <button type="button" className="system__chapter system__chapter--open" onClick={() => onOpenChapter('nachtraege')}>
        {interludeRow}
        <span className={`system__chapter-state mono system__chapter-state--${nextNote ? 'open' : 'ok'}`}>
          {!nextNote ? 'Abgeschlossen' : openNote ? 'Freigegeben →' : 'Erwartet →'}
        </span>
      </button>
    </li>
  ) : (
    <li className="system__chapter system__chapter--locked">
      {interludeRow}
      <span className="system__chapter-state mono">Gesperrt</span>
    </li>
  );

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
              {CHAPTERS.map((c, i) => {
                // Die Nachträge stehen zwischen Kapitel II und III.
                const before = c.id === 'aufloesung' ? interludes : null;
                const content = CHAPTER_CONTENTS.find((x) => x.id === c.id);
                const done = !!content?.evidence.every((s) => !!puzzles[s.puzzleId ?? s.id]?.solvedAt);
                const row = (
                  <>
                    <span className="system__chapter-nr mono">{ROMAN[i]}</span>
                    <span className="system__chapter-label">
                      {c.label}
                      {content && isReleased(c.date) && <span className="system__chapter-sub">{content.title}</span>}
                    </span>
                    <span className="system__chapter-date mono">{formatDate(c.date)}</span>
                  </>
                );
                if (content && isReleased(c.date)) {
                  return (
                    <Fragment key={c.id}>
                    {before}
                    <li className="system__row">
                      <button type="button" className="system__chapter system__chapter--open" onClick={() => onOpenChapter(content.view)}>
                        {row}
                        <span className={`system__chapter-state mono${done ? ' system__chapter-state--ok' : ' system__chapter-state--open'}`}>
                          {done ? 'Abgeschlossen' : 'Freigegeben →'}
                        </span>
                      </button>
                      {done && <GiftParcel gift={content.gift} />}
                    </li>
                    </Fragment>
                  );
                }
                return (
                  <Fragment key={c.id}>
                    {before}
                    <li className="system__chapter system__chapter--locked">
                      {row}
                      <span className="system__chapter-state mono">Gesperrt</span>
                    </li>
                  </Fragment>
                );
              })}
            </ol>
          </section>

          {leads.length > 0 && (
            <section className="system__leads" aria-labelledby="sys-leads">
              <h4 id="sys-leads" className="system__head mono">Offene Spuren</h4>
              <ul>
                {leads.map((l) => (
                  <li key={l.id}>
                    <span className="system__lead-code mono">{l.code}</span>
                    <span>{l.label} – {l.detail}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="system__pending mono">
            <span className="system__cursor" aria-hidden />
            Weitere Ermittlungsabschnitte werden zu gegebener Zeit freigeschaltet
          </p>
          {isPreview() && (
            <p className="system__preview mono">Vorschaumodus aktiv · Datumssperren aufgehoben</p>
          )}

          <div className="system__footer">
            <button type="button" className="link" onClick={onLeave}>Sitzung beenden</button>
            <span className="system__session mono">Sitzung verifiziert</span>
          </div>
        </Panel>
      )}
    </div>
  );
}
