import { useEffect, useRef, useState } from 'react';
import type { EvidenceSlot } from '../data/case';
import { ACCESS_PASSWORD_HASH } from '../data/case';
import { matchesHash } from '../lib/hash';
import { ACCESS_ID, FINAL_STEP } from '../puzzles/final';
import { usePuzzleProgress, usePuzzleResult } from '../state/ProgressContext';
import { HintSequence } from './evidence/HintSequence';
import { SolutionForm } from './evidence/SolutionForm';
import { SuccessReport } from './evidence/SuccessReport';
import './FinalStage.css';

interface Props {
  slots: EvidenceSlot[];
  onEnter: () => void;
}

function ResultTile({ slot, index }: { slot: EvidenceSlot; index: number }) {
  const result = usePuzzleResult(slot.puzzleId ?? slot.id);
  return (
    <li className="final__tile" style={{ animationDelay: `${index * 140}ms` }}>
      <span className="final__tile-code mono">{slot.code}</span>
      <span className="final__tile-word mono">{result}</span>
      <span className="final__tile-title">{slot.title}</span>
    </li>
  );
}

/** Letzter Schritt: alle Antworten gemeinsam, Nachricht der Fallakte, endgültiges Passwort. */
export function FinalStage({ slots, onEnter }: Props) {
  const progress = usePuzzleProgress(ACCESS_ID, FINAL_STEP.hints.length);
  const [justSolved, setJustSolved] = useState(false);
  const enterRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (justSolved) enterRef.current?.focus({ preventScroll: true });
  }, [justSolved]);

  return (
    <section className="final" aria-labelledby="final-title">
      <h3 id="final-title" className="final__label mono">{FINAL_STEP.label}</h3>

      <div>
        <p className="final__sub mono">{FINAL_STEP.resultsLabel}</p>
        <ol className="final__tiles">
          {slots.map((s, i) => <ResultTile key={s.id} slot={s} index={i} />)}
        </ol>
      </div>

      <div className="final__memo-wrap">
        <div className="recovery__memo final__memo">
          <span className="recovery__memo-label mono">{FINAL_STEP.messageLabel}</span>
          <div className="final__message">
            {FINAL_STEP.message.map((p) => <p key={p}>{p}</p>)}
          </div>
          <span className="recovery__memo-sign mono">— Hinterlegt durch: ████████</span>
        </div>
      </div>

      {!progress.solved && (
        <HintSequence
          hints={[...FINAL_STEP.hints]}
          revealed={progress.hintsRevealed}
          onReveal={progress.revealHint}
        />
      )}

      {progress.solved ? (
        <div className="final__done">
          <SuccessReport success={{ ...FINAL_STEP.success, body: [...FINAL_STEP.success.body] }} animate={justSolved} />
          <button ref={enterRef} type="button" className="btn final__enter" onClick={onEnter}>
            {FINAL_STEP.enter} <span aria-hidden>→</span>
          </button>
        </div>
      ) : (
        <SolutionForm
          label={FINAL_STEP.answer.label}
          placeholder={FINAL_STEP.answer.placeholder}
          submitLabel={FINAL_STEP.answer.submit}
          failure={FINAL_STEP.failure}
          verify={(input) => matchesHash(input, ACCESS_PASSWORD_HASH)}
          onSolved={() => { setJustSolved(true); progress.markSolved(); }}
        />
      )}
    </section>
  );
}
