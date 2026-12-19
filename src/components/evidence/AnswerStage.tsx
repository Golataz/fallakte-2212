import { useState } from 'react';
import { SolutionForm } from './SolutionForm';
import './PhotoSequencer.css';

export interface AnswerStageContent {
  label: string;
  instruction: string;
  answer: { label: string; placeholder: string; submit: string };
  failure: { title: string; text: string };
  lockedTitle: string;
  lockedText: string;
}

interface Props {
  stage: AnswerStageContent;
  completed: boolean;
  onComplete: () => void;
  verify: (input: string) => Promise<boolean>;
}

/** Vorstufe mit einer einzelnen Eingabe (z. B. Zeitabgleich), bevor die Lösung freigeschaltet wird. */
export function AnswerStage({ stage, completed, onComplete, verify }: Props) {
  const [justCompleted, setJustCompleted] = useState(false);

  return (
    <section className={`seq${completed ? ' seq--done' : ''}`} aria-label={stage.label}>
      <p className="viewer__instruction">
        <span className="viewer__instruction-mark mono">{stage.label}</span>
        {completed ? stage.lockedText : stage.instruction}
      </p>
      {completed ? (
        <p className={`seq__confirmed mono${justCompleted ? ' seq__confirmed--new' : ''}`} role="status">
          <span aria-hidden>✓</span> {stage.lockedTitle}
        </p>
      ) : (
        <SolutionForm
          label={stage.answer.label}
          placeholder={stage.answer.placeholder}
          submitLabel={stage.answer.submit}
          failure={stage.failure}
          verify={verify}
          onSolved={() => { setJustCompleted(true); onComplete(); }}
        />
      )}
    </section>
  );
}
