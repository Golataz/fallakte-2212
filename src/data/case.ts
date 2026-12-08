/**
 * Zentrale Falldaten. Alles Inhaltliche der Schatzsuche lebt hier,
 * damit Rätsel, Termine und Texte später ohne Umbau ergänzt werden können.
 */

export const CASE = {
  system: 'Central Investigation System',
  systemShort: 'CIS',
  caseNumber: '22/12',
  caseRef: 'AKT-2212-ANW',
  classification: 'RESTRICTED',
  investigatorId: 'ANNA',
  terminal: 'TRM-07',
} as const;

/** Ermittlungsabschnitte über die drei Tage. */
export const CHAPTERS = [
  { id: 'eroeffnung', date: '2026-12-22', label: 'Eröffnung der Ermittlungsakte' },
  { id: 'fortsetzung', date: '2026-12-24', label: 'Fortsetzung der Ermittlungen' },
  { id: 'aufloesung', date: '2027-01-03', label: 'Auflösung des Falls' },
] as const;

/**
 * SHA-256-Hash des Zugangspassworts (kleingeschrieben, ohne Leerzeichen am Rand).
 * Solange `null`, schlägt jede Anmeldung fehl. Dasselbe Passwort ist die Lösung
 * des letzten Schritts der Passwort-Wiederherstellung (puzzles/final.ts).
 * Der Quelltext ist öffentlich lesbar – deshalb NIE das Klartext-Passwort eintragen.
 * Hash erzeugen:  npm run hash -- "dein passwort"
 */
export const ACCESS_PASSWORD_HASH: string | null =
  '07451b2a9944a5b6c9b9ffc05c550cf61deca5212836d7de52e8718e8348a7fd';

export type EvidenceStatus = 'sealed' | 'available' | 'solved';

export interface EvidenceSlot {
  id: string;
  code: string;
  title: string;
  /** Verweis auf ein Rätsel in `puzzles/registry.tsx`. Ohne Rätsel bleibt die Karte versiegelt. */
  puzzleId?: string;
  /** Wird erst freigeschaltet, wenn dieses Rätsel gelöst ist. */
  requires?: string;
}

/** Beweismittel der Passwort-Wiederherstellung. */
export const RECOVERY_EVIDENCE: EvidenceSlot[] = [
  { id: 'hnw-01', code: 'HNW-01', title: 'Übertragungsprotokoll', puzzleId: 'hnw-01' },
  { id: 'hnw-02', code: 'HNW-02', title: 'Fotografische Spur', puzzleId: 'hnw-02', requires: 'hnw-01' },
  { id: 'hnw-03', code: 'HNW-03', title: 'Verschlüsselte Reiseroute', puzzleId: 'hnw-03', requires: 'hnw-02' },
];
