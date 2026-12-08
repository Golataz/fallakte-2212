import { normalize } from '../lib/hash';
import { HNW01 } from './hnw01';
import { HNW02, HNW02_SEQUENCE } from './hnw02';
import { HNW03, HNW03_ROUTE } from './hnw03';

/**
 * Lösungsprüfung. Bewusst asynchron, damit sie später ohne Umbau der
 * Oberfläche durch einen Serveraufruf ersetzt werden kann.
 *
 * Hinweis: Diese Prüfung läuft im Browser und ist nicht manipulationssicher.
 */
export type Verifier = (puzzleId: string, input: string) => Promise<boolean>;
export type SequenceVerifier = (puzzleId: string, ids: string[]) => Promise<boolean>;

const SOLUTIONS: Record<string, string> = {
  [HNW01.id]: HNW01.solution,
  [HNW02.id]: HNW02.solution,
  [HNW03.id]: HNW03.solution,
};

/** Lösungen von Sortier-Vorstufen. */
const SEQUENCES: Record<string, string[]> = {
  [HNW02.id]: HNW02_SEQUENCE,
  [HNW03.id]: HNW03_ROUTE,
};

export const verifyLocally: Verifier = async (puzzleId, input) => {
  const solution = SOLUTIONS[puzzleId];
  return solution !== undefined && normalize(input) === normalize(solution);
};

export const verifySolution: Verifier = verifyLocally;

export const verifySequence: SequenceVerifier = async (puzzleId, ids) => {
  const solution = SEQUENCES[puzzleId];
  return !!solution && solution.length === ids.length && solution.every((id, i) => id === ids[i]);
};

/** Kanonische Schreibweise des Lösungsworts (wird als Ergebnis gespeichert). */
export const canonicalSolution = (puzzleId: string) => SOLUTIONS[puzzleId]?.toUpperCase();
