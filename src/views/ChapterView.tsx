import { useEffect, useState } from 'react';
import { Panel } from '../components/Panel';
import { EvidenceCard } from '../components/EvidenceCard';
import { EvidenceViewer } from '../components/evidence/EvidenceViewer';
import { CHAPTERS, type EvidenceSlot, type EvidenceStatus } from '../data/case';
import { CASE_TITLE, CHAPTER1, CHAPTER1_EVIDENCE } from '../data/chapter1';
import { ACCESS_ID } from '../puzzles/final';
import { isReleased } from '../lib/release';
import { QuinnSketch } from '../components/QuinnSketch';
import { PUZZLES } from '../puzzles/registry';
import { useProgressState } from '../state/ProgressContext';
import { useOpenLeads } from '../state/leads';
import '../components/EvidenceBoard.css';
import './ChapterView.css';

interface Props {
  onBack: () => void;
  onDenied: () => void;
}

const formatDate = (iso: string) => iso.split('-').reverse().join('.');

/** Kapitel I: Einführung in den Fall, Beweismittel, Abschluss. */
export function ChapterView({ onBack, onDenied }: Props) {
  const { puzzles } = useProgressState();
  const granted = !!puzzles[ACCESS_ID]?.solvedAt;
  const leads = useOpenLeads();
  const [openId, setOpenId] = useState<string | null>(null);

  const chapterMeta = CHAPTERS.find((c) => c.id === CHAPTER1.id)!;
  // Vor dem Freigabedatum zurück zur Übersicht.
  const released = isReleased(chapterMeta.date);

  useEffect(() => {
    if (!granted) onDenied();
    else if (!released) onBack();
  }, [granted, released, onDenied, onBack]);
  if (!granted || !released) return null;

  const statusOf = (slot: EvidenceSlot): EvidenceStatus =>
    puzzles[slot.puzzleId ?? slot.id]?.solvedAt ? 'solved' : 'available';
  const solvedCount = CHAPTER1_EVIDENCE.filter((s) => statusOf(s) === 'solved').length;
  const complete = solvedCount === CHAPTER1_EVIDENCE.length;
  const openSlot = CHAPTER1_EVIDENCE.find((s) => s.id === openId);
  const openPuzzle = openSlot?.puzzleId ? PUZZLES[openSlot.puzzleId] : undefined;
  const next = CHAPTERS[CHAPTERS.indexOf(chapterMeta) + 1];

  const close = () => {
    const id = openId;
    setOpenId(null);
    window.requestAnimationFrame(() => {
      const card = document.querySelector<HTMLElement>(`[data-evidence="${id}"] button`);
      card?.focus({ preventScroll: true });
      card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  return (
    <div className="chapter view-enter">
      <nav className="chapter__crumbs mono" aria-label="Pfad">
        <button type="button" className="chapter__back" onClick={onBack}>← Untersuchungssystem</button>
        <span aria-hidden>/</span>
        <span>Kapitel {CHAPTER1.numeral}</span>
      </nav>

      <Panel code={CHAPTER1.code} title={`Kapitel ${CHAPTER1.numeral} · ${CHAPTER1.title}`}>
        <header className="chapter__case">
          <span className="chapter__case-label mono">Wiederaufnahme · Fallakte 22/12</span>
          <h3 className="chapter__case-title">{CASE_TITLE}</h3>
          <div className="chapter__ornament" aria-hidden>
            <span /><svg viewBox="0 0 20 20"><path d="M10 1.5 L12 8 L18.5 10 L12 12 L10 18.5 L8 12 L1.5 10 L8 8 Z" /></svg><span />
          </div>
          <p className="chapter__case-meta mono">
            Kapitel {CHAPTER1.numeral} · {formatDate(chapterMeta.date)} ·{' '}
            <span className={complete ? 'chapter__ok' : 'chapter__open'}>
              {complete ? 'Abgeschlossen' : 'In Ermittlung'}
            </span>
          </p>
        </header>

        <section className="chapter__brief" aria-label="Einführung in den Fall">
          <div className="chapter__intro">
            <span className="chapter__label mono">Fallübersicht</span>
            {CHAPTER1.intro.map((p) => <p key={p}>{p}</p>)}
          </div>

          <aside className="chapter__profile" aria-label={CHAPTER1.profile.label}>
            <div className="chapter__profile-head mono">
              <span>{CHAPTER1.profile.label}</span>
              <span className="chapter__profile-status">{CHAPTER1.profile.status}</span>
            </div>
            <div className="chapter__profile-id">
              <p className="chapter__profile-name">{CHAPTER1.profile.name}</p>
              <figure className="chapter__portrait">
                <QuinnSketch className="chapter__portrait-img" title="Zeichnung von Quinn" />
                <figcaption className="mono">{CHAPTER1.profile.portrait}</figcaption>
              </figure>
            </div>
            <dl className="chapter__profile-rows">
              {CHAPTER1.profile.rows.map(([k, v]) => (
                <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <span className="chapter__profile-note mono">{CHAPTER1.profile.confidential}</span>
          </aside>
        </section>

        <div className="puzzle chapter__evidence">
          <div className="puzzle__bar mono">
            <span>Beweismittel · Kapitel {CHAPTER1.numeral}</span>
            <span className="puzzle__count" aria-live="polite">
              {solvedCount}/{CHAPTER1_EVIDENCE.length} ausgewertet
            </span>
          </div>
          <div className="puzzle__grid chapter__grid">
            {CHAPTER1_EVIDENCE.map((slot) => (
              <div key={slot.id} data-evidence={slot.id}>
                <EvidenceCard
                  slot={slot}
                  status={statusOf(slot)}
                  open={openId === slot.id}
                  onOpen={() => setOpenId(openId === slot.id ? null : slot.id)}
                />
              </div>
            ))}
          </div>
          {openPuzzle && <EvidenceViewer key={openPuzzle.definition.id} puzzle={openPuzzle} onClose={close} />}
        </div>

        {complete && (
          <section className="chapter__done" aria-labelledby="chapter-done">
            <p id="chapter-done" className="chapter__done-title mono">
              <span aria-hidden>✓</span> Kapitel {CHAPTER1.numeral} abgeschlossen
            </p>
            {leads.length > 0 && (
              <div className="chapter__leads">
                <span className="chapter__label mono">Offene Spuren</span>
                <ul>
                  {leads.map((l) => (
                    <li key={l.id}>
                      <span className="chapter__lead-code mono">{l.code}</span>
                      <span className="chapter__lead-text">
                        <strong>{l.label}</strong> {l.detail}
                      </span>
                      <span className="chapter__lead-src mono">Quelle {l.sourceCode}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="chapter__gift">
              <p>Für Sie wurde ein Asservat hinterlegt.</p>
              <button type="button" className="btn" onClick={onBack}>Zur Übersicht</button>
            </div>
            {next && (
              <p className="chapter__next mono">
                Nächster Abschnitt: Kapitel II · {formatDate(next.date)} · Gesperrt
              </p>
            )}
          </section>
        )}
      </Panel>
    </div>
  );
}
