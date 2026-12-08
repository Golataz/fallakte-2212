import { useState } from 'react';
import type { EvidenceSlot, EvidenceStatus } from '../data/case';
import { PUZZLES } from '../puzzles/registry';
import { useProgressState } from '../state/ProgressContext';
import { EvidenceCard } from './EvidenceCard';
import { EvidenceViewer } from './evidence/EvidenceViewer';
import { FinalStage } from './FinalStage';
import './EvidenceBoard.css';

interface Props {
  slots: EvidenceSlot[];
  /** Nach dem endgültigen Passwort: weiter ins Untersuchungssystem. */
  onAccess: () => void;
}

/** Beweismittel der Sicherheitsprüfung: Karten, geöffnetes Beweismittel, Gesamtantwort. */
export function EvidenceBoard({ slots, onAccess }: Props) {
  const progress = useProgressState();
  const [openId, setOpenId] = useState<string | null>(null);

  const statusOf = (slot: EvidenceSlot): EvidenceStatus => {
    if (!slot.puzzleId || !PUZZLES[slot.puzzleId]) return 'sealed';
    if (slot.requires && !progress.puzzles[slot.requires]?.solvedAt) return 'sealed';
    return progress.puzzles[slot.puzzleId]?.solvedAt ? 'solved' : 'available';
  };

  const solvedCount = slots.filter((s) => statusOf(s) === 'solved').length;
  const allSolved = solvedCount === slots.length;
  const openSlot = slots.find((s) => s.id === openId);
  const openPuzzle = openSlot?.puzzleId ? PUZZLES[openSlot.puzzleId] : undefined;

  const close = () => {
    const id = openId;
    setOpenId(null);
    // Fokus zurück auf die Karte, von der aus geöffnet wurde.
    window.requestAnimationFrame(() => {
      const card = document.querySelector<HTMLElement>(`[data-evidence="${id}"] button`);
      card?.focus({ preventScroll: true });
      card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  return (
    <div className="puzzle">
      <div className="puzzle__bar mono">
        <span>Beweismittel zur Sicherheitsprüfung</span>
        <span className="puzzle__count" aria-live="polite">
          {solvedCount}/{slots.length} freigegeben
        </span>
      </div>

      <div className="puzzle__grid">
        {slots.map((slot) => {
          const status = statusOf(slot);
          return (
            <div key={slot.id} data-evidence={slot.id}>
              <EvidenceCard
                slot={slot}
                status={status}
                open={openId === slot.id}
                onOpen={status === 'sealed' ? undefined : () => setOpenId(openId === slot.id ? null : slot.id)}
              />
            </div>
          );
        })}
      </div>

      {openPuzzle && <EvidenceViewer key={openPuzzle.definition.id} puzzle={openPuzzle} onClose={close} />}

      {allSolved ? (
        <FinalStage slots={slots} onEnter={onAccess} />
      ) : (
        <>
          <form className="puzzle__answer" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="answer" className="field__label mono">Antwort der Sicherheitsprüfung</label>
            <div className="puzzle__answer-row">
              <input id="answer" className="field__input" placeholder="Eingabe gesperrt" disabled />
              <button type="submit" className="btn btn--ghost puzzle__submit" disabled>Prüfen</button>
            </div>
          </form>

          <p className="puzzle__pending mono">
            <span className="puzzle__cursor" aria-hidden />
            Gesperrt – Auswertung aller Beweismittel erforderlich
          </p>
        </>
      )}
    </div>
  );
}
