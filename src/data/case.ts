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
 * Solange `null`, schlägt jede Anmeldung fehl.
 * Der Quelltext ist öffentlich lesbar – deshalb NIE das Klartext-Passwort eintragen.
 * Hash erzeugen:  npm run hash -- "dein passwort"
 */
export const ACCESS_PASSWORD_HASH: string | null = null;

export type HintStatus = 'sealed' | 'available' | 'solved';

export interface HintSlot {
  id: string;
  code: string;
  title: string;
  status: HintStatus;
  /** Wird später mit dem eigentlichen Hinweis gefüllt. */
  content?: string;
}

/** Platzhalter für die Hinweise des ersten Rätsels. */
export const RECOVERY_HINTS: HintSlot[] = [
  { id: 'h1', code: 'HNW-01', title: 'Hinweis 01', status: 'sealed' },
  { id: 'h2', code: 'HNW-02', title: 'Hinweis 02', status: 'sealed' },
  { id: 'h3', code: 'HNW-03', title: 'Hinweis 03', status: 'sealed' },
];
