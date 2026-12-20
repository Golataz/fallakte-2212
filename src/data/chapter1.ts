import type { EvidenceSlot } from './case';

/** Titel des Weihnachtskrimis. */
export const CASE_TITLE = 'Der Fall des entführten Weihnachts-Quinn';

/** Kapitel I (22.12.2026) – entspricht CHAPTERS[0] in case.ts. */
export const CHAPTER1 = {
  id: 'eroeffnung',
  code: 'KAP-I',
  numeral: 'I',
  title: 'Die verschwundene Helferin',
  intro: [
    'Kurz vor Weihnachten ist Quinn spurlos verschwunden.',
    'Bei den ursprünglichen Ermittlungen kam es offenbar zu Manipulationen: Jemand hat versucht, falsche Informationen in die Ermittlungsakte einzuschleusen.',
    'Mit sofortiger Wirkung übernimmt Ermittlerin ANNA die Wiederaufnahme des Falls.',
  ],
  profile: {
    label: 'Personenbeschreibung',
    name: 'Quinn',
    status: 'Vermisst',
    rows: [
      ['Art', 'Känguru (Squishmallow)'],
      ['Fell', 'Pfirsich- bis hellrosa, weißer flauschiger Bauch'],
      ['Merkmale', 'Lange, aufrechte Ohren mit weißer Innenseite · schwarze Knopfaugen · rundes weißes Maul mit rosa Nase'],
      ['Funktion', 'Helferin des Weihnachtsmanns'],
    ] as [string, string][],
    confidential: 'Funktion streng vertraulich',
    portrait: 'Abb. 1 · Zeichnung nach Lichtbild',
  },
};

/** Beweismittel von Kapitel I. */
export const CHAPTER1_EVIDENCE: EvidenceSlot[] = [
  { id: 'k1-bw01', code: 'BW-01', title: 'Die letzte Aufzeichnung', puzzleId: 'k1-bw01' },
];

/**
 * Offene Spuren: Erkenntnisse, die in späteren Kapiteln wieder aufgegriffen
 * werden. Sie gelten als gesichert, sobald das Quell-Beweismittel gelöst ist
 * (siehe `useOpenLeads` in state/leads.ts).
 */
export interface Lead {
  id: string;
  code: string;
  label: string;
  detail: string;
  /** Rätsel, mit dessen Lösung die Spur gesichert ist. */
  source: string;
  sourceCode: string;
}

export const LEADS: Lead[] = [
  {
    id: 'w-17',
    code: 'W-17',
    label: 'Unbekannter Bearbeiter',
    detail: 'Hat den Vorfallsbericht 041 nachträglich verändert. Identität ungeklärt.',
    source: 'k1-bw01',
    sourceCode: 'BW-01',
  },
];
