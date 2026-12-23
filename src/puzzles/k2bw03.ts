import type { PuzzleDefinition } from './types';
import type { CaseDocument } from './k1bw01';

/* ------------------------------------------------------------------ *
 * Kapitel II · Beweismittel 03 · Die Hausmitteilung
 *
 * Stufe 1 (Entschlüsselung): Zahlenschlüssel nach Dienstanweisung D-12.
 * Schlüssel = Satznummern von W-17s letztem Eingriff in eine Akte, in der
 * Reihenfolge der Bearbeitung → Versionsprotokoll Bericht 041 (Kapitel I,
 * Dokument E): Satz 4, 2, 5, 8, 6 → 4-2-5-8-6.
 * Stufe 2: „Rückmeldung nur über Anschluss null eins“ → Hausverzeichnis:
 * Anschluss 01 = Büro des Weihnachtsmanns.
 * ------------------------------------------------------------------ */

/** Verschlüsselter Text (Großbuchstaben, nur A–Z werden verschoben). */
export const K2_CIPHER = [
  'HTNVMIPI. VAV HZMX HGS MSTHFMTKGW.',
  'Y. OWV XQILGW LXEWXAKR. FJZ MSNIMTI WRAILNFO CYTIM OQ CWKNMX SQILV LMLYPIMT.',
  'FGWQILV SCRP XNMX IKSA OWV FVMIRFAYX. CQTK WWHPKR OZMYWGS QS ETHPOZ DQMOFGS.',
  'LOI RJZYSP RQZ EWXEKMU XQKFGS MORU IZKM CHPZ HCWN TMEMB SITPMT, HCXA YMG JZQEPSB CYTIM.',
  'XYGHSSINICTK PZZ AIDJZ GRUHPRYUX VAPN JQTW.',
];

/** Entschlüsselt eine Zeilenfolge mit einem Zahlenschlüssel (Verschiebung rückwärts). */
export function decipher(lines: string[], key: number[]): string[] {
  let i = 0;
  return lines.map((line) =>
    [...line]
      .map((ch) => {
        if (ch < 'A' || ch > 'Z') return ch;
        const shift = key[i++ % key.length] ?? 0;
        return String.fromCharCode(((ch.charCodeAt(0) - 65 - shift + 26 * 10) % 26) + 65);
      })
      .join(''),
  );
}

export const K2_CIPHER_TEXT = {
  label: 'Stufe 1 · Entschlüsselung',
  instruction:
    'Stellen Sie den fünfstelligen Zahlenschlüssel nach Dienstanweisung D-12 ein. Der Text wird sofort mit dem eingestellten Schlüssel entschlüsselt.',
  wheel: (n: number) => `Schlüsselziffer ${n}`,
  preview: 'Ergebnis mit diesem Schlüssel',
  submit: 'Klartext bestätigen',
  failureTitle: 'KEIN LESBARER KLARTEXT.',
  failure: 'Mit diesem Schlüssel ergibt die Mitteilung keinen Sinn.',
  doneTitle: 'Hausmitteilung entschlüsselt',
  doneText: 'Der Klartext ist gesichert. Stufe 2 ist freigeschaltet.',
};

export const K2_CIPHER_DOCUMENTS: CaseDocument[] = [
  {
    letter: 'A',
    kind: 'Hausmitteilung',
    issuer: 'Interne Post',
    ref: 'Postausgang 21-12/117',
    title: 'Hausmitteilung, verschlüsselt',
    style: 'printout',
    stamp: 'Sichergestellt',
    blocks: [
      {
        type: 'fields',
        rows: [
          ['Abgesetzt', '21.12., 20:52 Uhr'],
          ['Absender', 'Kennung W-17'],
          ['Empfänger', 'Keine Angabe'],
          ['Vermerk', 'Verschlüsselt gemäß Dienstanweisung D-12'],
        ],
      },
      { type: 'code', lines: K2_CIPHER },
    ],
  },
  {
    letter: 'B',
    kind: 'Dienstanweisung',
    issuer: 'Zentrale Weihnachtswache',
    ref: 'Dienstanweisung D-12',
    title: 'Notfallkennungen und Notfallmitteilungen',
    style: 'report',
    stamp: 'Verbindlich',
    blocks: [
      {
        type: 'list',
        items: [
          '§ 1 · Die Kennungen W-01 bis W-20 sind Notfallkennungen. Sie sind keinem Personenkonto zugeordnet und werden ausschließlich vergeben durch: ██████████████.',
          '§ 2 · Mitteilungen unter einer Notfallkennung sind zu verschlüsseln.',
          '§ 3 · Verfahren: Jede Ziffer des fünfstelligen Schlüssels verschiebt einen Buchstaben um ebenso viele Stellen im Alphabet nach vorn (Ziffer 3 macht aus A ein D, auf Z folgt wieder A). Die Ziffern werden der Reihe nach angewendet, nach der fünften beginnt der Schlüssel von vorn. Satzzeichen und Leerzeichen bleiben unverändert und zählen nicht mit. Zahlen werden ausgeschrieben, Umlaute als AE, OE, UE.',
          '§ 4 · Ein fester Schlüssel wird nicht vereinbart. Als Schlüssel gilt die Folge der Satznummern, die der Absender bei seinem letzten Eingriff in eine Akte bearbeitet hat, in der Reihenfolge der Bearbeitung.',
        ],
      },
      { type: 'para', text: 'Mitteilungen nach D-12 sind nach Kenntnisnahme zu vernichten.', emphasis: true },
    ],
  },
  {
    letter: 'C',
    kind: 'Hausverzeichnis',
    issuer: 'Verwaltung',
    ref: 'Hausverzeichnis 2026',
    title: 'Anschlüsse und Dienstausweise',
    style: 'printout',
    stamp: 'Aktuell',
    blocks: [
      {
        type: 'table',
        head: ['Anschluss', 'Stelle', 'Ausweisnummern'],
        rows: [
          ['01', 'Büro des Weihnachtsmanns', '1000–1999'],
          ['02', 'Leitstelle', '2000–2999'],
          ['03', 'Geschenkarchiv', '3000–3999'],
          ['04', 'Sternenwerkstatt', '4000–4999'],
          ['05', 'Packstation, Lagerdienst', '5000–5999'],
          ['06', 'Rentierstall', '6000–6999'],
          ['07', 'Poststelle, Wunschlistenannahme', '7000–7999'],
          ['08', 'Torwache', '8000–8999'],
        ],
      },
      {
        type: 'note',
        label: 'Hinweis',
        text: 'Die erste Ziffer eines Dienstausweises bezeichnet die Stelle, der sein Inhaber angehört.',
      },
    ],
  },
];

export const K2_CIPHER_QUESTIONS = [
  'Welcher Schlüssel öffnet die Mitteilung, und wo ist er zu finden?',
  'Von welcher Stelle wurde die Mitteilung abgesetzt?',
  'Was verrät die Mitteilung über Quinn und den goldenen Umschlag?',
];

export const K2_CIPHER_ASSIGNMENT = {
  code: 'BW-03',
  title: 'Die Hausmitteilung',
  task:
    'Sieben Minuten nach Fertigstellung von Bericht 041 verschickte W-17 eine verschlüsselte Hausmitteilung. Die Interne Post konnte sie sicherstellen, bevor sie vernichtet wurde. Entschlüsseln Sie die Mitteilung und ermitteln Sie, von wo sie abgesetzt wurde.',
};

export const K2BW03: PuzzleDefinition = {
  id: 'k2-bw03',
  code: 'BW-03',
  title: 'Die Hausmitteilung',
  instructionLabel: 'Stufe 2 · Herkunft',
  instruction: 'Von welcher Stelle der Weihnachtswache wurde die Mitteilung abgesetzt?',
  hints: [
    'Die Dienstanweisung beschreibt das Verfahren genau, nennt den Schlüssel aber nicht. Welche Akte hat W-17 vor dieser Mitteilung zuletzt bearbeitet?',
    'Die Unterlagen aus Kapitel I sind weiterhin zugänglich. Eines davon verzeichnet jeden einzelnen Eingriff von W-17, mit Uhrzeit.',
    'Es zählen nur Satznummern, in der Reihenfolge der Bearbeitung, nicht der Größe nach. Der Schlüssel beginnt mit 4 und 2. Für Stufe 2: Wohin sollen Antworten gehen?',
  ],
  answer: {
    label: 'Absendende Stelle',
    placeholder: 'Stelle eingeben ...',
    submit: 'Zuordnen',
  },
  solution: 'Büro des Weihnachtsmanns',
  failure: {
    title: 'ZUORDNUNG NICHT SCHLÜSSIG.',
    text: 'Diese Stelle passt nicht zu den Angaben der Mitteilung und des Hausverzeichnisses.',
  },
  success: {
    title: 'Beweismittel ausgewertet',
    subtitle: 'BW-03 – Abgeschlossen',
    body: [
      'Die Hausmitteilung ist entschlüsselt. Den Schlüssel lieferte W-17 selbst: die Sätze, die unter dieser Kennung in Bericht 041 verändert worden waren.',
      'Rückmeldungen sollten über Anschluss 01 laufen, laut Hausverzeichnis das Büro des Weihnachtsmanns. Die Kennung W-17 stammt also von ganz oben.',
      'Die Verfälschung von Bericht 041 war damit kein Alleingang eines Unbekannten, sondern wurde vom Büro des Weihnachtsmanns gedeckt, wenn nicht angeordnet.',
      'Ausweisnummern ab 7000 gehören zur Poststelle, wo die Wunschlisten eingehen. Die Person auf der Aufnahme stammt von dort.',
      'Doch die Mitteilung wirft neue Fragen auf: Was heißt „Q. ist sicher draußen“? Warum darf die Person mit Ausweis 7138 nicht merken, dass sie erkannt wurde? Und wo ist der goldene Umschlag?',
    ],
    resultLabel: 'Herkunft der Kennung W-17',
    reference: 'Kennung W-17 zugeordnet: Büro des Weihnachtsmanns',
  },
};
