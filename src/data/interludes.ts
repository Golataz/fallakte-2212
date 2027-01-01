import type { EvidenceSlot } from './case';
import type { Lead } from './chapter1';

/** Nachricht auf einer gesammelten Postkarte. */
export interface Postcard {
  /** Buchstabe auf der Briefmarke – alle vier zusammen werden in Kapitel III gebraucht. */
  fragment: string;
  place: string;
  lines: string[];
  scene?: 'sternwarte' | 'glockenturm' | 'feuerwerk' | 'poststelle';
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
  {
    id: 'nt-03', code: 'NT-03', title: 'Signale um Mitternacht', date: '2026-12-31', puzzleId: 'nt-03',
    postcard: {
      fragment: 'D',
      place: 'Über den Dächern',
      scene: 'feuerwerk',
      lines: ['Schön, dass du hinaufgesehen hast.', 'Frag jetzt nicht, wer da war.', 'Frag, wer gefehlt hat.'],
    },
  },
  {
    id: 'nt-04', code: 'NT-04', title: 'Dienstplan der Poststelle', date: '2027-01-02', puzzleId: 'nt-04',
    postcard: {
      fragment: 'G',
      place: 'Poststelle',
      scene: 'poststelle',
      lines: ['Zwei sind übrig. Sei zu beiden nett.', 'Wer heimlich sucht, dem fehlt meistens etwas.', 'Wir sehen uns bei der Auflösung.'],
    },
  },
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
  {
    id: 'dienstplan',
    code: 'NT-3',
    label: 'Dienstplan',
    detail: 'In der Silvesternacht nannten Lichtsignale vom Glockenturm das Wort Dienstplan. Der Plan der Poststelle für den 21.12. fehlt noch in der Akte.',
    source: 'nt-03',
    sourceCode: 'NT-03',
  },
  {
    id: 'ohne-alibi',
    code: 'NT-4',
    label: 'Micky oder Evoli',
    detail: 'Nur diese beiden haben für 20:32 Uhr kein Alibi. Den Ersatzausweis 7138 konnten alle aus dem Spätdienst nehmen.',
    source: 'nt-04',
    sourceCode: 'NT-04',
  },
];
