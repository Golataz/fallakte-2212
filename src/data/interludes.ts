import type { EvidenceSlot } from './case';
import type { Lead } from './chapter1';

/** Nachricht auf einer gesammelten Postkarte. */
export interface Postcard {
  /** Buchstabe auf der Briefmarke – alle vier zusammen werden in Kapitel III gebraucht. */
  fragment: string;
  place: string;
  lines: string[];
  scene?: 'sternwarte' | 'glockenturm';
}

export interface Interlude extends EvidenceSlot {
  date: string;
  postcard?: Postcard;
}

/** Nachträge zwischen Kapitel II und III. Ohne `puzzleId` bleibt ein Nachtrag versiegelt. */
export const INTERLUDES: Interlude[] = [
  {
    id: 'nt-01', code: 'NT-01', title: 'Spuren im Schnee', date: '2026-12-27', puzzleId: 'nt-01',
    postcard: {
      fragment: 'L',
      place: 'Alte Sternwarte',
      lines: ['Von hier oben sieht man alles.', 'Sogar, wer nachts noch Licht hat.', 'Such weiter. Du bist nah dran.'],
    },
  },
  {
    id: 'nt-02', code: 'NT-02', title: 'Der zerrissene Zettel', date: '2026-12-29', puzzleId: 'nt-02',
    postcard: {
      fragment: 'O',
      place: 'Glockenturm',
      scene: 'glockenturm',
      lines: ['Manches hat zwei Seiten.', 'Wer nur eine kennt, urteilt zu früh.', 'Halte dir Silvester frei.'],
    },
  },
  { id: 'nt-03', code: 'NT-03', title: 'Nachtrag 03', date: '2026-12-31' },
  { id: 'nt-04', code: 'NT-04', title: 'Nachtrag 04', date: '2027-01-02' },
];

export const INTERLUDE_TEXT = {
  code: 'NACH-22/12',
  title: 'Nachträge zur Akte',
  intro: [
    'Die Akte ruht nicht. Während die Auswertung von Kapitel II läuft, gehen bei der Weihnachtswache weitere Unterlagen ein.',
    'Mit jedem ausgewerteten Nachtrag trifft außerdem eine Postkarte ein, adressiert an Ermittlerin ANNA. Einen Absender nennt keine von ihnen.',
    'Bewahren Sie die Karten gut auf. Die Buchstaben auf den Briefmarken sind vermutlich kein Zufall.',
  ],
};

export const INTERLUDE_LEADS: Lead[] = [
  {
    id: 'kufen',
    code: 'NT-1',
    label: 'Kufenspuren',
    detail: 'Quinn verließ den Hof um 20:36 Uhr Richtung Alte Sternwarte. Dort wartete jemand mit einem Schlitten.',
    source: 'nt-01',
    sourceCode: 'NT-01',
  },
  {
    id: 'glockenturm',
    code: 'NT-2',
    label: 'Glockenturm',
    detail: 'Die verborgene Nachricht auf dem Zettel nennt Mitternacht und den Glockenturm. Um diese Zeit ist er nur an Silvester besetzt.',
    source: 'nt-02',
    sourceCode: 'NT-02',
  },
];
