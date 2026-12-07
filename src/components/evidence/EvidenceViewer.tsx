import { useEffect, useRef, useState } from 'react';
import type { PuzzleEntry } from '../../puzzles/registry';
import { canonicalSolution, verifySolution } from '../../puzzles/verify';
import { usePuzzleProgress } from '../../state/ProgressContext';
import { HintSequence } from './HintSequence';
import { SolutionForm } from './SolutionForm';
import { SuccessReport } from './SuccessReport';
import './EvidenceViewer.css';

interface Props {
  puzzle: PuzzleEntry;
  onClose: () => void;
}

/** Geöffnetes Beweismittel: Dokument, ggf. Vorstufe, Analysehilfe, Eingabe bzw. Ergebnis. */
export function EvidenceViewer({ puzzle, onClose }: Props) {
  const { definition: def, Document, PreStage } = puzzle;
  const progress = usePuzzleProgress(def.id, def.hints.length);
  const [justSolved, setJustSolved] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Eine Vorstufe gilt auch als erledigt, wenn das Rätsel schon gelöst ist.
  const preStageDone = !PreStage || progress.stage >= 1 || progress.solved;

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    ref.current?.focus({ preventScroll: true });
  }, [def.id]);

  const handleSolved = () => {
    setJustSolved(true);
    progress.markSolved(canonicalSolution(def.id));
  };

  const instruction = (
    <p className="viewer__instruction">
      <span className="viewer__instruction-mark mono" aria-hidden>{def.instructionLabel ?? 'Auftrag'}</span>
      {def.instruction}
    </p>
  );

  const hints = (
    <HintSequence
      hints={def.hints}
      revealed={progress.hintsRevealed}
      onReveal={progress.revealHint}
      closed={progress.solved}
    />
  );

  const finale = progress.solved ? (
    <SuccessReport success={def.success} result={progress.result} animate={justSolved} />
  ) : (
    <SolutionForm
      label={def.answer.label}
      placeholder={def.answer.placeholder}
      submitLabel={def.answer.submit}
      failure={def.failure}
      verify={(input) => verifySolution(def.id, input)}
      onSolved={handleSolved}
    />
  );

  return (
    <section ref={ref} tabIndex={-1} className="viewer" aria-label={`${def.code} · ${def.title}`}>
      <header className="viewer__bar mono">
        <span className="viewer__code">{def.code}</span>
        <span className="viewer__title">{def.title}</span>
        <span className={`viewer__state viewer__state--${progress.solved ? 'ok' : 'open'}`}>
          {progress.solved ? 'Abgeschlossen' : 'In Analyse'}
        </span>
        <button type="button" className="viewer__close" onClick={onClose} aria-label="Beweismittel schließen">
          Schließen <span aria-hidden>×</span>
        </button>
      </header>

      <div className="viewer__doc">
        <Document solved={progress.solved} justSolved={justSolved} />
      </div>

      <div className="viewer__console">
        {PreStage ? (
          <>
            <PreStage
              completed={preStageDone}
              arrangement={progress.arrangement}
              onArrange={progress.setArrangement}
              onComplete={() => progress.completeStage(1)}
            />
            {hints}
            {preStageDone && (
              <div className="viewer__stage">
                {instruction}
                {finale}
              </div>
            )}
          </>
        ) : (
          <>
            {instruction}
            {hints}
            {finale}
          </>
        )}
      </div>
    </section>
  );
}
