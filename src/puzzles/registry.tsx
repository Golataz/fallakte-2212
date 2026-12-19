import type { ComponentType } from 'react';
import type { PuzzleDefinition } from './types';
import { HNW01, HNW01_LOG } from './hnw01';
import { HNW02, HNW02_SEQUENCE, HNW02_SERIES } from './hnw02';
import { HNW03, HNW03_MAP, HNW03_ROUTE } from './hnw03';
import { K1BW01, K1_ASSIGNMENT, K1_DOCUMENTS, K1_QUESTIONS, K1_STAGE } from './k1bw01';
import { verifySequence, verifyStageAnswer } from './verify';
import { TransmissionLog } from '../components/evidence/TransmissionLog';
import { PhotoRecord } from '../components/evidence/PhotoRecord';
import { PhotoSequencer } from '../components/evidence/PhotoSequencer';
import { RouteRecord } from '../components/evidence/RouteRecord';
import { RoutePlanner } from '../components/evidence/RoutePlanner';
import { CaseDossier } from '../components/evidence/CaseDossier';
import { AnswerStage } from '../components/evidence/AnswerStage';

export interface DocumentProps {
  solved: boolean;
  /** true, wenn das Rätsel gerade eben gelöst wurde (für die Animation). */
  justSolved: boolean;
}

/** Vorgeschaltete Rätselstufe (z. B. Sortieren), bevor die Lösung eingegeben werden kann. */
export interface PreStageProps {
  completed: boolean;
  arrangement: string[] | null;
  onArrange: (ids: string[]) => void;
  onComplete: () => void;
}

export interface PuzzleEntry {
  definition: PuzzleDefinition;
  /** Das Beweisdokument, das über Hinweisen und Eingabe angezeigt wird. */
  Document: ComponentType<DocumentProps>;
  PreStage?: ComponentType<PreStageProps>;
}

/** Alle spielbaren Rätsel. Neues Rätsel: Inhalt anlegen und hier eintragen. */
export const PUZZLES: Record<string, PuzzleEntry> = {
  [HNW01.id]: {
    definition: HNW01,
    Document: (props) => <TransmissionLog log={HNW01_LOG} {...props} />,
  },
  [HNW02.id]: {
    definition: HNW02,
    Document: (props) => <PhotoRecord series={HNW02_SERIES} {...props} />,
    PreStage: (props) => (
      <PhotoSequencer
        series={HNW02_SERIES}
        solvedOrder={HNW02_SEQUENCE}
        verify={(ids) => verifySequence(HNW02.id, ids)}
        {...props}
      />
    ),
  },
  [HNW03.id]: {
    definition: HNW03,
    Document: (props) => <RouteRecord map={HNW03_MAP} {...props} />,
    PreStage: (props) => (
      <RoutePlanner
        map={HNW03_MAP}
        solvedRoute={HNW03_ROUTE}
        verify={(ids) => verifySequence(HNW03.id, ids)}
        {...props}
      />
    ),
  },
  [K1BW01.id]: {
    definition: K1BW01,
    Document: (props) => (
      <CaseDossier assignment={K1_ASSIGNMENT} documents={K1_DOCUMENTS} questions={K1_QUESTIONS} {...props} />
    ),
    PreStage: ({ completed, onComplete }) => (
      <AnswerStage
        stage={K1_STAGE}
        completed={completed}
        onComplete={onComplete}
        verify={(input) => verifyStageAnswer(K1BW01.id, input)}
      />
    ),
  },
};
