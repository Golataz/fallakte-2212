import type { ComponentType } from 'react';
import type { PuzzleDefinition } from './types';
import { HNW01, HNW01_LOG } from './hnw01';
import { TransmissionLog } from '../components/evidence/TransmissionLog';

export interface DocumentProps {
  solved: boolean;
  /** true, wenn das Rätsel gerade eben gelöst wurde (für die Animation). */
  justSolved: boolean;
}

export interface PuzzleEntry {
  definition: PuzzleDefinition;
  /** Das Beweisdokument, das über Hinweisen und Eingabe angezeigt wird. */
  Document: ComponentType<DocumentProps>;
}

/** Alle spielbaren Rätsel. Neues Rätsel: Inhalt anlegen und hier eintragen. */
export const PUZZLES: Record<string, PuzzleEntry> = {
  [HNW01.id]: {
    definition: HNW01,
    Document: (props) => <TransmissionLog log={HNW01_LOG} {...props} />,
  },
};
