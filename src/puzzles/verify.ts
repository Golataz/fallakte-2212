import { normalize } from '../lib/hash';
import { HNW01 } from './hnw01';
import type { PuzzleDefinition } from './types';

/**
 * Lösungsprüfung. Bewusst asynchron, damit sie später ohne Umbau der
 * Oberfläche durch einen Serveraufruf ersetzt werden kann.
 *
 * Hinweis: Diese Prüfung läuft im Browser und ist nicht manipulationssicher.
 */
export type Verifier = (puzzleId: string, input: string) => Promise<boolean>;

const SOLUTIONS: Record<string, PuzzleDefinition['solution']> = {
  [HNW01.id]: HNW01.solution,
};

export const verifyLocally: Verifier = async (puzzleId, input) => {
  const solution = SOLUTIONS[puzzleId];
  return solution !== undefined && normalize(input) === normalize(solution);
};

export const verifySolution: Verifier = verifyLocally;
