import type { PuzzleDefinition } from './types';

/* ------------------------------------------------------------------ *
 * Kapitel I · Beweismittel 01 · Die letzte Aufzeichnung
 *
 * Stufe 1 (Widerspruchsprüfung): Der offizielle Bericht 041 enthält
 * sieben Angaben. Vier davon sind falsch und werden jeweils durch genau
 * eine andere Unterlage widerlegt. Die übrigen drei sind wahr.
 * Stufe 2: letzter belegter Aufenthaltsort → GESCHENKARCHIV.
 * ------------------------------------------------------------------ */

/** Inhaltsbausteine eines Dokuments. */
export type DocBlock =
  | { type: 'fields'; rows: [string, string][] }
  | { type: 'para'; text: string; emphasis?: boolean }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; lines: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'note'; label: string; text: string }
  /** Nummerierte Angaben, die in der Widerspruchsprüfung angefochten werden können. */
  | { type: 'claims'; ids: string[] };

export interface CaseDocument {
  /** Kennbuchstabe A–E. */
  letter: string;
  /** Art des Dokuments (Register). */
  kind: string;
  /** Ausstellende Stelle (Briefkopf). */
  issuer: string;
  /** Aktenzeichen bzw. Kennung. */
  ref: string;
  title: string;
  /** Gestaltung: Bericht auf Papier oder Systemausdruck. */
  style: 'report' | 'printout';
  stamp: string;
  blocks: DocBlock[];
}

/** Eine Angabe aus Bericht 041. */
export interface Claim {
  id: string;
  /** Satznummer im Bericht (auf sie verweist der Änderungsverlauf). */
  no: number;
  text: string;
  /** Unterlage, die die Angabe widerlegt (nur bei falschen Angaben). */
  refutedBy?: string;
  /** Unterlagen, die die Angabe ausdrücklich bestätigen. */
  confirmedBy?: string[];
  /** Erkenntnis, die nach erfolgreicher Gegenüberstellung angezeigt wird. */
  finding?: string;
}

/**
 * Lösung der Widerspruchsprüfung im Klartext. Privates Spiel: Die Prüfung
 * läuft im Browser und ist nicht manipulationssicher.
 */
export const K1_CLAIMS: Claim[] = [
  {
    id: 'zugang', no: 1, confirmedBy: ['C'],
    text: 'Quinn betrat das Geschenkarchiv um 20:22 Uhr mit ihrem persönlichen Zugangscode.',
  },
  {
    id: 'foto', no: 2, refutedBy: 'D',
    text: 'Eine Aufnahme der Archivkamera G-04 zeigt Quinn um 20:24 Uhr im Geschenkarchiv.',
    finding:
      'Die Kamera G-04 geht acht Minuten nach. Das Foto entstand tatsächlich um 20:32 Uhr – nach der Alarmmeldung. Es belegt nicht, dass Quinn zu diesem Zeitpunkt im Archiv war.',
  },
  {
    id: 'umschlag', no: 3, confirmedBy: ['B'],
    text: 'Quinn trug einen goldenen Umschlag bei sich.',
  },
  {
    id: 'verbleib', no: 4, refutedBy: 'C',
    text: 'Laut Zugangssystem hat Quinn das Geschenkarchiv danach nicht mehr verlassen.',
    finding:
      'Das Zugangsprotokoll verzeichnet um 20:27 Uhr einen Ausgang mit Quinns Code Q-01 am Geschenkarchiv – drei Minuten vor der Alarmmeldung.',
  },
  {
    id: 'zeuge', no: 5, refutedBy: 'B',
    text: 'Ein Zeuge hat Quinn zuletzt vor dem Geschenkarchiv gesehen.',
    finding:
      'Zeuge 02 sah Quinn um 20:18 Uhr im Nordflur auf dem Weg zur Sternenwerkstatt – und danach nicht mehr. Das Geschenkarchiv erwähnt er mit keinem Wort.',
  },
  {
    id: 'alarm', no: 6, confirmedBy: ['C'],
    text: 'Um 20:30 Uhr wurde am Haupteingang Alarm ausgelöst.',
  },
  {
    id: 'unveraendert', no: 7, refutedBy: 'E',
    text: 'Der Bericht wurde um 20:36 Uhr abgeschlossen und seitdem nicht mehr verändert.',
    finding:
      'Der Änderungsverlauf zeigt vier spätere Eingriffe zwischen 20:42 und 20:45 Uhr – alle unter der Kennung W-17.',
  },
];

export const K1_DOCUMENTS: CaseDocument[] = [
  {
    letter: 'A',
    kind: 'Offizieller Vorfallsbericht',
    issuer: 'Zentrale Weihnachtswache',
    ref: 'Bericht 041',
    title: 'Vorfallsbericht',
    style: 'report',
    stamp: 'Endgültig',
    blocks: [
      { type: 'fields', rows: [['Vorfall', 'Verschwinden von Quinn'], ['Datum', '21.12.']] },
      { type: 'claims', ids: K1_CLAIMS.map((c) => c.id) },
      {
        type: 'note',
        label: 'Abschließende Bewertung',
        text: 'Quinn hielt sich bis zu ihrem Verschwinden im Geschenkarchiv auf. Weitere Ermittlungen sind nicht erforderlich.',
      },
    ],
  },
  {
    letter: 'B',
    kind: 'Zeugenaussage',
    issuer: 'Zentrale Weihnachtswache',
    ref: 'Zeuge 02',
    title: 'Protokoll einer Zeugenaussage',
    style: 'report',
    stamp: 'Protokolliert',
    blocks: [
      { type: 'fields', rows: [['Aussage von', 'Mitarbeiter der Weihnachtswache'], ['Aufgenommen am', '21.12., 20:50 Uhr']] },
      {
        type: 'quote',
        lines: [
          'Ich war an diesem Abend im Nordflur. Um 20:18 Uhr habe ich Quinn gesehen. Sie hatte einen goldenen Umschlag bei sich und ging zügig in Richtung Sternenwerkstatt.',
          'Bei der Uhrzeit bin ich mir sicher, weil kurz darauf die große Weihnachtsglocke geläutet hat. Die läutet jeden Abend um 20:20 Uhr.',
          'Später habe ich Quinn nicht mehr gesehen.',
        ],
      },
      { type: 'para', text: 'Vermerk: Aussage an die Leitstelle übermittelt. Rückfragen erfolgten nicht.' },
    ],
  },
  {
    letter: 'C',
    kind: 'Elektronisches Zugangsprotokoll',
    issuer: 'Sicherheitszentrale',
    ref: 'LOG 21-12',
    title: 'Zugangsprotokoll',
    style: 'printout',
    stamp: 'Systemausdruck',
    blocks: [
      {
        type: 'table',
        head: ['Uhrzeit', 'Bereich', 'Ereignis'],
        rows: [
          ['20:09', 'Packstation', 'Zugang Q-10'],
          ['20:14', 'Packstation', 'Ausgang Q-10'],
          ['20:17', 'Nordflur', 'Bewegung erkannt'],
          ['20:19', 'Sternenwerkstatt', 'Zugang Q-01'],
          ['20:21', 'Sternenwerkstatt', 'Ausgang Q-01'],
          ['20:22', 'Geschenkarchiv', 'Zugang Q-01'],
          ['20:25', 'Packstation', 'Zugang Q-10'],
          ['20:27', 'Geschenkarchiv', 'Ausgang Q-01'],
          ['20:30', 'Haupteingang', 'Alarmmeldung'],
          ['20:31', 'Packstation', 'Ausgang Q-10'],
        ],
      },
      {
        type: 'note',
        label: 'Legende',
        text: 'Q-01 = Quinn · Q-10 = Lagerdienst Nachtschicht. Türöffnungen werden automatisch erfasst. Systemzeit per Funk abgeglichen.',
      },
    ],
  },
  {
    letter: 'D',
    kind: 'Technischer Kamera-Prüfbericht',
    issuer: 'Technische Abteilung',
    ref: 'Prüfbericht K-04',
    title: 'Kamera-Prüfbericht',
    style: 'report',
    stamp: 'Geprüft',
    blocks: [
      { type: 'fields', rows: [['Kamera', 'G-04 – Geschenkarchiv'], ['Geprüft am', '22.12.']] },
      {
        type: 'list',
        items: [
          'Die Kamera versieht jede Aufnahme mit der Uhrzeit ihrer internen Uhr.',
          'Bei der Prüfung wurde festgestellt, dass diese interne Uhr exakt acht Minuten nachgeht.',
          'Die Uhren des Zugangssystems sind davon nicht betroffen.',
          'Um 20:34 Uhr meldete die Kamera die Zeitabweichung automatisch an die Leitstelle. Die Meldung wurde als zugestellt bestätigt.',
        ],
      },
      { type: 'para', text: 'Das im Bericht 041 verwendete Foto trägt den Zeitstempel 20:24 Uhr.', emphasis: true },
    ],
  },
  {
    letter: 'E',
    kind: 'Änderungsverlauf des Vorfallsberichts',
    issuer: 'Dokumentenverwaltung',
    ref: 'Versionsprotokoll Bericht 041',
    title: 'Versionsprotokoll',
    style: 'printout',
    stamp: 'Intern',
    blocks: [
      {
        type: 'table',
        head: ['Uhrzeit', 'Vorgang', 'Kennung'],
        rows: [
          ['20:36', 'Erster Berichtsentwurf gespeichert', 'LST-2'],
          ['20:42', 'Satz 4 ersetzt · alte Quelle: Zugangsprotokoll', 'W-17'],
          ['20:43', 'Satz 2 ersetzt · neue Quelle: Kamera G-04', 'W-17'],
          ['20:44', 'Satz 5 eingefügt · Quelle: keine', 'W-17'],
          ['20:45', 'Bericht als endgültig markiert', 'W-17'],
        ],
      },
      {
        type: 'note',
        label: 'Systemvermerk',
        text: 'Die Kennung W-17 ist keinem aktiven Konto zugeordnet.',
      },
    ],
  },
];

/** Leitfragen der Auswertung (werden im Dossier angezeigt). */
export const K1_QUESTIONS = [
  'Welche Angaben in Bericht 041 halten einer Überprüfung nicht stand?',
  'Laufen alle Uhren, die in den Unterlagen Zeiten liefern, gleich?',
  'Wer hat den Bericht wann verändert – und welche Angaben betrifft das?',
  'Wo ist Quinn zuletzt zweifelsfrei belegt?',
];

export const K1_ASSIGNMENT = {
  code: 'BW-01',
  title: 'Die letzte Aufzeichnung',
  task:
    'Der offizielle Vorfallsbericht gilt als manipuliert. Überführen Sie jede falsche Angabe, indem Sie ihr die Unterlage gegenüberstellen, die sie widerlegt. Erst wenn der Bericht entkräftet ist, kann Quinns letzter Aufenthaltsort bestimmt werden.',
};

/** Texte der Widerspruchsprüfung. */
export const K1_CONTRADICTIONS = {
  label: 'Stufe 1 · Widerspruchsprüfung',
  instruction:
    'Wählen Sie eine Angabe aus Bericht 041 und legen Sie die Unterlage vor, die ihr widerspricht. Nicht jede Angabe ist falsch.',
  claimsLabel: 'Angabe aus Bericht 041',
  evidenceLabel: 'Vorgelegte Unterlage',
  submit: 'Gegenüberstellen',
  confirmed: (letter: string) =>
    `Kein Widerspruch. Dokument ${letter} bestätigt diese Angabe sogar.`,
  noContradiction: (letter: string) =>
    `Kein Widerspruch feststellbar. Dokument ${letter} widerlegt diese Angabe nicht.`,
  doneTitle: 'Bericht 041 entkräftet',
  doneText:
    'Vier Angaben des offiziellen Berichts sind nachweislich falsch. Stufe 2 ist freigeschaltet.',
};

export const K1BW01: PuzzleDefinition = {
  id: 'k1-bw01',
  code: 'BW-01',
  title: 'Die letzte Aufzeichnung',
  instructionLabel: 'Stufe 2 · Abschließender Befund',
  instruction:
    'Der Bericht ist widerlegt. Nennen Sie den Ort, der durch die automatischen Zugangsdaten als letzter Aufenthaltsort von Quinn belegt ist.',
  hints: [
    'Nicht jede Angabe in Bericht 041 ist falsch. Vier lassen sich widerlegen – jede durch eine andere Unterlage.',
    'Ein Zeitstempel ist nur so verlässlich wie die Uhr, die ihn setzt. Und im Zugangsprotokoll lohnt ein genauer Blick darauf, welcher Code zu wem gehört.',
    'Die Satznummern im Änderungsverlauf verweisen auf die Angaben im Bericht. Was nachträglich ersetzt oder ohne Quelle eingefügt wurde, verdient besondere Aufmerksamkeit.',
  ],
  answer: {
    label: 'Letzter belegter Aufenthaltsort',
    placeholder: 'Ort eingeben ...',
    submit: 'Auswerten',
  },
  solution: 'GESCHENKARCHIV',
  failure: {
    title: 'AUSWERTUNG NICHT SCHLÜSSIG.',
    text: 'Die Angabe lässt sich mit den automatischen Zugangsdaten nicht belegen.',
  },
  success: {
    title: 'Beweismittel ausgewertet',
    subtitle: 'BW-01 – Abgeschlossen',
    body: [
      'Die Gegenprüfung belegt: Der offizielle Vorfallsbericht 041 wurde nachträglich verfälscht.',
      'Das angebliche Beweisfoto entstand wegen der nachgehenden Kamerauhr tatsächlich um 20:32 Uhr – nach der Alarmmeldung und nachdem Quinn das Geschenkarchiv um 20:27 Uhr bereits verlassen hatte.',
      'Die Angabe über das Verlassen des Archivs wurde ersetzt, die Zeugenaussage ohne jede Quelle eingefügt.',
      'Die letzte durch das automatische Zugangssystem dokumentierte Bewegung von Quinn fand beim Verlassen des Geschenkarchivs um 20:27 Uhr statt. Wo sie sich danach aufhielt, ist nicht belegt.',
      'Alle Änderungen erfolgten unter der Kennung W-17 – acht Minuten, nachdem die Kamera ihre Zeitabweichung an die Leitstelle gemeldet hatte.',
      'Wer verbirgt sich hinter dieser Kennung? Und warum wurde der Bericht verändert?',
      'Die Ermittlungen werden fortgesetzt.',
    ],
    resultLabel: 'Belegter letzter Aufenthaltsort',
    reference: 'Offene Spur gesichert: Bearbeiterkennung W-17',
  },
};
