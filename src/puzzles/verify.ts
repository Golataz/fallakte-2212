import { normalize } from '../lib/hash';
import { HNW01 } from './hnw01';
import { HNW02, HNW02_SEQUENCE } from './hnw02';
import { HNW03, HNW03_ROUTE } from './hnw03';
import { K1BW01, K1_CLAIMS } from './k1bw01';
import { K2BW02 } from './k2bw02';
import { K2BW03 } from './k2bw03';
import { NT04, ROSTER_SOLUTION, STAFF } from './nt04';
import { NT03, SKY_SOLUTION } from './nt03';
import { NT02, NOTE_SOLUTION } from './nt02';
import { NT01, YARD_SOLUTION } from './nt01';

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
  [K2BW02.id]: K2BW02.solution,
  [K2BW03.id]: K2BW03.solution,
  [NT01.id]: NT01.solution,
  [NT02.id]: NT02.solution,
  [NT03.id]: NT03.solution,
  [NT04.id]: NT04.solution,
};

/** Lösungen von Sortier-Vorstufen. */
const SEQUENCES: Record<string, string[]> = {
  [HNW02.id]: HNW02_SEQUENCE,
  [HNW03.id]: HNW03_ROUTE,
  // Zahlenschlüssel der Hausmitteilung: Satznummern aus dem Versionsprotokoll von Bericht 041.
  [K2BW03.id]: ['4', '2', '5', '8', '6'],
  [NT01.id]: YARD_SOLUTION,
  [NT02.id]: NOTE_SOLUTION,
  [NT03.id]: SKY_SOLUTION,
  [NT04.id]: ROSTER_SOLUTION,
};

/** Eigene Vereinheitlichung der Eingabe für einzelne Rätsel. */
const NORMALIZERS: Record<string, (s: string) => string> = {
  // Minutenangabe: „5“, „05“, „5 Min.“, „5 Minuten“, „fünf“ → „5“
  [K1BW01.id]: (s) => {
    const t = normalize(s).replace(/\s+/g, '').replace(/minuten|minute|min\.?/g, '').replace(/^f(ü|ue)nf$/, '5');
    return /^\d+$/.test(t) ? String(Number(t)) : t;
  },
  // Uhrzeit: „20:36“, „20.36 Uhr“, „2036“, „8:36“
  [NT01.id]: (s) => s.replace(/\D/g, '').replace(/^0?8(?=\d\d$)/, '20'),
  // Ort: auch „Der Glockenturm“ oder „Mitternacht, Glockenturm“
  [NT02.id]: (s) => (/glockenturm/.test(normalize(s).replace(/[\s-]+/g, '')) ? 'glockenturm' : normalize(s)),
  // Wort: auch „Prosit Dienstplan“ oder „Dienst-Plan“
  [NT03.id]: (s) => normalize(s).replace(/[^a-zäöüß]/g, '').replace(/^prosit/, '').replace(/^der/, ''),
  // Zwei Namen in beliebiger Reihenfolge und Verbindung; „Mickey“ und „Micki“ zählen auch.
  [NT04.id]: (s) => {
    const t = normalize(s).replace(/mi(ck|k)(ey|i|y)/g, 'micky');
    return STAFF.filter((p) => t.includes(p.id)).map((p) => p.id).join('+');
  },
  // Ausweisnummer: nur die Ziffern zählen („Nr. 7138“, „71 38“).
  [K2BW02.id]: (s) => s.replace(/\D/g, ''),
  // Absendende Stelle: jede Schreibweise mit „Weihnachtsmann“ (z. B. „Büro des Weihnachtsmanns“).
  [K2BW03.id]: (s) => (/weihnachtsman/.test(normalize(s).replace(/\s+/g, '')) ? 'weihnachtsmann' : normalize(s)),
};

/** Ergebnis, das nach dem Lösen gespeichert und angezeigt wird, wenn es nicht die Eingabe selbst ist. */
const RESULTS: Record<string, string> = {
  [K1BW01.id]: 'GESCHENKARCHIV',
  [NT01.id]: 'ALTE STERNWARTE',
  [NT04.id]: 'MICKY ODER EVOLI',
  [K2BW02.id]: 'NR. 7138',
  [K2BW03.id]: 'BÜRO DES WEIHNACHTSMANNS',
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
