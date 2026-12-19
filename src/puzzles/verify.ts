import { normalize } from '../lib/hash';
import { HNW01 } from './hnw01';
import { HNW02, HNW02_SEQUENCE } from './hnw02';
import { HNW03, HNW03_ROUTE } from './hnw03';
import { K1BW01, K1_CLAIMS } from './k1bw01';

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
  [K1BW01.id]: K1BW01.solution,
};

/** Lösungen von Sortier-Vorstufen. */
const SEQUENCES: Record<string, string[]> = {
  [HNW02.id]: HNW02_SEQUENCE,
  [HNW03.id]: HNW03_ROUTE,
};

/** Rätsel, bei denen auch Leerzeichen innerhalb der Eingabe keine Rolle spielen. */
const IGNORE_INNER_SPACES = new Set([K1BW01.id]);

export const verifyLocally: Verifier = async (puzzleId, input) => {
  const solution = SOLUTIONS[puzzleId];
  if (solution === undefined) return false;
  if (IGNORE_INNER_SPACES.has(puzzleId)) {
    const compact = (s: string) => normalize(s).replace(/\s+/g, '');
    return compact(input) === compact(solution);
  }
  return normalize(input) === normalize(solution);
};

export const verifySolution: Verifier = verifyLocally;

export const verifySequence: SequenceVerifier = async (puzzleId, ids) => {
  const solution = SEQUENCES[puzzleId];
  return !!solution && solution.length === ids.length && solution.every((id, i) => id === ids[i]);
};

/** Kanonische Schreibweise des Lösungsworts (wird als Ergebnis gespeichert). */
export const canonicalSolution = (puzzleId: string) => SOLUTIONS[puzzleId]?.toUpperCase();

export type ConfrontationResult = 'refuted' | 'confirmed' | 'none';

/** Widerspruchsprüfung: Widerlegt Unterlage `letter` die Angabe `claimId`? */
export const verifyConfrontation = async (claimId: string, letter: string): Promise<ConfrontationResult> => {
  const claim = K1_CLAIMS.find((c) => c.id === claimId);
  if (!claim) return 'none';
  if (claim.refutedBy === letter) return 'refuted';
  if (claim.confirmedBy?.includes(letter)) return 'confirmed';
  return 'none';
};

/** Anzahl der falschen Angaben, die überführt werden müssen. */
export const K1_FALSE_CLAIMS = K1_CLAIMS.filter((c) => c.refutedBy).map((c) => c.id);
