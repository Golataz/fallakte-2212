import type { ComponentType } from 'react';
import type { PuzzleDefinition } from './types';
import { HNW01, HNW01_LOG } from './hnw01';
import { HNW02, HNW02_SEQUENCE, HNW02_SERIES } from './hnw02';
import { HNW03, HNW03_MAP, HNW03_ROUTE } from './hnw03';
import { K1BW01, K1_ASSIGNMENT, K1_CLAIMS, K1_CONTRADICTIONS, K1_DOCUMENTS, K1_QUESTIONS } from './k1bw01';
import { K2BW02, K2_PHOTO_ASSIGNMENT, K2_PHOTO_DOCUMENTS, K2_PHOTO_QUESTIONS } from './k2bw02';
import { K2BW03, K2_CIPHER_ASSIGNMENT, K2_CIPHER_DOCUMENTS, K2_CIPHER_QUESTIONS } from './k2bw03';
import { NT04, NT04_ASSIGNMENT, NT04_DOCUMENTS, NT04_QUESTIONS } from './nt04';
import { NT03, NT03_ASSIGNMENT, NT03_DOCUMENTS, NT03_QUESTIONS } from './nt03';
import { NT02, NT02_ASSIGNMENT, NT02_DOCUMENTS, NT02_QUESTIONS } from './nt02';
import { NT01, NT01_ASSIGNMENT, NT01_DOCUMENTS, NT01_QUESTIONS } from './nt01';
import { K1_FALSE_CLAIMS, verifyArgument, verifySequence } from './verify';
import { usePuzzleProgress } from '../state/ProgressContext';
import { TransmissionLog } from '../components/evidence/TransmissionLog';
import { PhotoRecord } from '../components/evidence/PhotoRecord';
import { PhotoSequencer } from '../components/evidence/PhotoSequencer';
import { RouteRecord } from '../components/evidence/RouteRecord';
import { RoutePlanner } from '../components/evidence/RoutePlanner';
import { CaseDossier } from '../components/evidence/CaseDossier';
import { ContradictionBoard } from '../components/evidence/ContradictionBoard';
import { PhotoAnalysis } from '../components/evidence/PhotoAnalysis';
import { DutyRoster } from '../components/evidence/DutyRoster';
import { SkySignals } from '../components/evidence/SkySignals';
import { TornNote } from '../components/evidence/TornNote';
import { SnowYard } from '../components/evidence/SnowYard';
import { CipherWheel } from '../components/evidence/CipherWheel';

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

/** Akte zu Kapitel I: zeigt im Bericht 041 an, welche Angaben bereits widerlegt sind. */
function K1Dossier(props: DocumentProps) {
  const { stage } = usePuzzleProgress(K1BW01.id, K1BW01.hints.length);
  return (
    <CaseDossier
      assignment={K1_ASSIGNMENT}
      documents={K1_DOCUMENTS}
      questions={K1_QUESTIONS}
      claims={K1_CLAIMS}
      refuted={props.solved || stage >= 1 ? K1_FALSE_CLAIMS : []}
      {...props}
    />
  );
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
    Document: K1Dossier,
    PreStage: ({ completed, arrangement, onArrange, onComplete }) => (
      <ContradictionBoard
        text={K1_CONTRADICTIONS}
        claims={K1_CLAIMS}
        documents={K1_DOCUMENTS.filter((d) => d.letter !== 'A')}
        draft={arrangement ?? []}
        completed={completed}
        onDraft={onArrange}
        onComplete={onComplete}
        verify={verifyArgument}
      />
    ),
  },
  [K2BW02.id]: {
    definition: K2BW02,
    Document: (props) => (
      <CaseDossier assignment={K2_PHOTO_ASSIGNMENT} documents={K2_PHOTO_DOCUMENTS} questions={K2_PHOTO_QUESTIONS} {...props} />
    ),
    PreStage: ({ completed, arrangement, onArrange, onComplete }) => (
      <PhotoAnalysis found={arrangement ?? []} completed={completed} onFound={onArrange} onComplete={onComplete} />
    ),
  },
  [K2BW03.id]: {
    definition: K2BW03,
    Document: (props) => (
      <CaseDossier assignment={K2_CIPHER_ASSIGNMENT} documents={K2_CIPHER_DOCUMENTS} questions={K2_CIPHER_QUESTIONS} {...props} />
    ),
    PreStage: ({ completed, arrangement, onArrange, onComplete }) => (
      <CipherWheel
        draft={arrangement ?? []}
        completed={completed}
        onDraft={onArrange}
        onComplete={onComplete}
        verify={(digits) => verifySequence(K2BW03.id, digits)}
      />
    ),
  },
  [NT01.id]: {
    definition: NT01,
    Document: (props) => (
      <CaseDossier assignment={NT01_ASSIGNMENT} documents={NT01_DOCUMENTS} questions={NT01_QUESTIONS} {...props} />
    ),
    PreStage: ({ completed, arrangement, onArrange, onComplete }) => (
      <SnowYard
        draft={arrangement ?? []}
        completed={completed}
        onDraft={onArrange}
        onComplete={onComplete}
        verify={(path) => verifySequence(NT01.id, path)}
      />
    ),
  },
  [NT02.id]: {
    definition: NT02,
    Document: (props) => (
      <CaseDossier assignment={NT02_ASSIGNMENT} documents={NT02_DOCUMENTS} questions={NT02_QUESTIONS} {...props} />
    ),
    PreStage: ({ completed, arrangement, onArrange, onComplete }) => (
      <TornNote
        draft={arrangement ?? []}
        completed={completed}
        onDraft={onArrange}
        onComplete={onComplete}
        verify={(ids) => verifySequence(NT02.id, ids)}
      />
    ),
  },
  [NT03.id]: {
    definition: NT03,
    Document: (props) => (
      <CaseDossier assignment={NT03_ASSIGNMENT} documents={NT03_DOCUMENTS} questions={NT03_QUESTIONS} {...props} />
    ),
    PreStage: ({ completed, arrangement, onArrange, onComplete }) => (
      <SkySignals
        draft={arrangement ?? []}
        completed={completed}
        onDraft={onArrange}
        onComplete={onComplete}
        verify={(colours) => verifySequence(NT03.id, colours)}
      />
    ),
  },
  [NT04.id]: {
    definition: NT04,
    Document: (props) => (
      <CaseDossier assignment={NT04_ASSIGNMENT} documents={NT04_DOCUMENTS} questions={NT04_QUESTIONS} {...props} />
    ),
    PreStage: ({ completed, arrangement, onArrange, onComplete }) => (
      <DutyRoster
        draft={arrangement ?? []}
        completed={completed}
        onDraft={onArrange}
        onComplete={onComplete}
        verify={(entries) => verifySequence(NT04.id, entries)}
      />
    ),
  },
};
