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

/** Eigene Vereinheitlichung der Eingabe für einzelne Rätsel. */
const NORMALIZERS: Record<string, (s: string) => string> = {
  // Minutenangabe: „5“, „05“, „5 Min.“, „5 Minuten“, „fünf“ → „5“
  [K1BW01.id]: (s) => {
    const t = normalize(s).replace(/\s+/g, '').replace(/minuten|minute|min\.?/g, '').replace(/^f(ü|ue)nf$/, '5');
    return /^\d+$/.test(t) ? String(Number(t)) : t;
  },
};

/** Ergebnis, das nach dem Lösen gespeichert und angezeigt wird, wenn es nicht die Eingabe selbst ist. */
const RESULTS: Record<string, string> = {
  [K1BW01.id]: 'GESCHENKARCHIV',
};

export const verifyLocally: Verifier = async (puzzleId, input) => {
  const solution = SOLUTIONS[puzzleId];
  if (solution === undefined) return false;
  const custom = NORMALIZERS[puzzleId];
  if (custom) return custom(input) === custom(solution);
  return normalize(input) === normalize(solution);
};

export const verifySolution: Verifier = verifyLocally;

export const verifySequence: SequenceVerifier = async (puzzleId, ids) => {
  const solution = SEQUENCES[puzzleId];
  return !!solution && solution.length === ids.length && solution.every((id, i) => id === ids[i]);
};

/** Kanonische Schreibweise des Lösungsworts (wird als Ergebnis gespeichert). */
export const canonicalSolution = (puzzleId: string) => RESULTS[puzzleId] ?? SOLUTIONS[puzzleId]?.toUpperCase();

/** Eine beanstandete Angabe mit den zugeordneten Unterlagen. */
export interface Objection { claimId: string; letters: string[] }

export interface ArgumentResult { correct: number; total: number; wrong: number; solved: boolean }

/** Beweisführung: Wie viele Falschangaben sind schlüssig belegt, wie viele Beanstandungen nicht haltbar? */
export const verifyArgument = async (objections: Objection[]): Promise<ArgumentResult> => {
  const total = K1_FALSE_CLAIMS.length;
  let correct = 0;
  for (const o of objections) {
    const claim = K1_CLAIMS.find((c) => c.id === o.claimId);
    const key = [...o.letters].sort().join('+');
    if (claim?.proof?.some((p) => [...p].sort().join('+') === key)) correct += 1;
  }
  const wrong = objections.length - correct;
  return { correct, total, wrong, solved: correct === total && wrong === 0 };
};

/** Ids der falschen Angaben. */
export const K1_FALSE_CLAIMS = K1_CLAIMS.filter((c) => c.proof).map((c) => c.id);
