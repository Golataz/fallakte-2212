import type { PuzzleDefinition } from './types';

/* ------------------------------------------------------------------ *
 * Kapitel I · Beweismittel 01 · Die letzte Aufzeichnung
 *
 * Stufe 1 (Beweisführung): Bericht 041 enthält acht Angaben, fünf davon
 * sind falsch. Jede falsche Angabe muss mit der richtigen Unterlage – bei
 * zwei Angaben mit zwei Unterlagen zusammen – widerlegt werden. Geprüft
 * wird die gesamte Beweisführung auf einmal; die Rückmeldung nennt nur
 * Anzahlen, nicht welche Angaben stimmen.
 * Stufe 2: Abstand zwischen Quinns letzter Erfassung (20:27) und der
 * tatsächlichen Aufnahmezeit des Fotos (20:24 + 8 = 20:32) → 5 Minuten.
 * ------------------------------------------------------------------ */

/** Inhaltsbausteine eines Dokuments. */
export type DocBlock =
  | { type: 'fields'; rows: [string, string][] }
  | { type: 'para'; text: string; emphasis?: boolean }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; lines: string[] }
  | { type: 'table'; label?: string; head: string[]; rows: string[][] }
  | { type: 'note'; label: string; text: string }
  /** Systemausdruck in Festbreitenschrift, z. B. ein verschlüsselter Text. */
  | { type: 'code'; lines: string[] }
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
  /**
   * Nur bei falschen Angaben: Kombinationen von Unterlagen, die die Angabe
   * schlüssig widerlegen (die erste ist die Hauptlösung).
   */
  proof?: string[][];
  /** Erkenntnis, die nach erfolgreicher Beweisführung angezeigt wird. */
  finding?: string;
}

/**
 * Lösung der Beweisführung im Klartext. Privates Spiel: Die Prüfung läuft
 * im Browser und ist nicht manipulationssicher.
 */
export const K1_CLAIMS: Claim[] = [
  {
    id: 'zugang', no: 1,
    text: 'Quinn betrat das Geschenkarchiv um 20:22 Uhr.',
  },
  {
    id: 'foto', no: 2, proof: [['C', 'D']],
    text: 'Die Archivkamera hat Quinn im Geschenkarchiv aufgenommen.',
    finding:
      'Die Kamera geht acht Minuten nach: Das Foto mit dem Zeitstempel 20:24 Uhr entstand tatsächlich um 20:32 Uhr. Quinn hatte das Archiv bereits um 20:27 Uhr verlassen und nicht wieder betreten – sie kann nicht auf dem Foto sein.',
  },
  {
    id: 'umschlag', no: 3,
    text: 'Quinn trug einen goldenen Umschlag bei sich.',
  },
  {
    id: 'verbleib', no: 4, proof: [['C'], ['C', 'E']],
    text: 'Nach Betreten des Archivs hat Quinn keinen Bereich mehr verlassen.',
    finding:
      'Das Zugangsprotokoll verzeichnet um 20:27 Uhr einen Ausgang mit Quinns Code Q-01 am Geschenkarchiv.',
  },
  {
    id: 'zeuge', no: 5, proof: [['B'], ['B', 'C'], ['B', 'E']],
    text: 'Kurz vor halb neun wurde Quinn im Nordflur gesehen, auf dem Weg zum Geschenkarchiv.',
    finding:
      'Die Glocke läutet um 20:20 Uhr – kurz nachdem der Zeuge Quinn sah. Die Beobachtung fand also gegen 20:18 Uhr statt, nicht kurz vor halb neun. Und Quinn war auf dem Weg zur Sternenwerkstatt, nicht zum Geschenkarchiv.',
  },
  {
    id: 'alarm', no: 6,
    text: 'Der Alarm wurde um 20:30 Uhr am Haupteingang ausgelöst.',
  },
  {
    id: 'unveraendert', no: 7, proof: [['E']],
    text: 'Die vorliegende Fassung entspricht dem Bericht, wie ihn die Leitstelle verfasst hat.',
    finding:
      'Nach dem ersten Entwurf der Leitstelle wurde der Bericht mehrfach verändert – jedes Mal unter der Kennung W-17.',
  },
  {
    id: 'unwissen', no: 8, proof: [['D', 'E']],
    text: 'Bei Fertigstellung des Berichts lagen der Leitstelle keine Hinweise auf technische Unregelmäßigkeiten vor.',
    finding:
      'Die Kamera meldete ihre Zeitabweichung um 20:34 Uhr an die Leitstelle. Der Bericht wurde erst danach verfasst und um 20:45 Uhr abgeschlossen. Die Abweichung war bekannt.',
  },
];

/** Darstellung der Hauptlösung, z. B. „Dok. C + D“. */
export const proofLabel = (c: Claim) => (c.proof ? `Dok. ${c.proof[0].join(' + ')}` : '');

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
          'Ich war an diesem Abend im Nordflur, als Quinn an mir vorbeikam. Sie hatte einen goldenen Umschlag bei sich und ging zügig in Richtung Sternenwerkstatt.',
          'Auf die Uhr habe ich nicht gesehen. Aber kurz darauf, vielleicht zwei Minuten später, hat die große Weihnachtsglocke geläutet. Die läutet jeden Abend pünktlich um 20:20 Uhr.',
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
          ['20:44', 'Satz 8 eingefügt · Quelle: keine', 'W-17'],
          ['20:45', 'Satz 6 · Zeitangabe vereinheitlicht', 'W-17'],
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
  'Welche Angaben in Bericht 041 halten einer Überprüfung nicht stand – und womit genau lässt sich das belegen?',
  'Wann war der Zeuge im Nordflur, obwohl er nicht auf die Uhr gesehen hat?',
  'Wen oder was kann das Beweisfoto überhaupt zeigen?',
  'Was war der Leitstelle bekannt, als der Bericht fertiggestellt wurde?',
];

export const K1_ASSIGNMENT = {
  code: 'BW-01',
  title: 'Die letzte Aufzeichnung',
  task:
    'Der offizielle Vorfallsbericht gilt als manipuliert. Beanstanden Sie jede falsche Angabe und belegen Sie den Widerspruch mit den passenden Unterlagen. Manche Widersprüche ergeben sich erst aus zwei Unterlagen zusammen. Reichen Sie Ihre Beweisführung erst ein, wenn sie vollständig ist.',
};

/** Texte der Beweisführung. */
export const K1_CONTRADICTIONS = {
  label: 'Stufe 1 · Beweisführung',
  instruction:
    'Beanstanden Sie die falschen Angaben aus Bericht 041 und ordnen Sie jeder bis zu zwei Unterlagen als Beleg zu. Geprüft wird die gesamte Beweisführung.',
  object: 'Beanstanden',
  withdraw: 'Zurückziehen',
  evidenceLabel: 'Belegt durch (max. 2)',
  submit: 'Beweisführung einreichen',
  failureTitle: 'BEWEISFÜHRUNG NICHT SCHLÜSSIG.',
  failure: (correct: number, total: number, wrong: number) =>
    `Schlüssig belegt: ${correct} von ${total} Falschangaben. Nicht haltbare Beanstandungen: ${wrong}.`,
  locked: (s: number) => `Erneute Prüfung in ${s} s möglich.`,
  doneTitle: 'Bericht 041 entkräftet',
  doneText:
    'Alle fünf Falschangaben sind schlüssig widerlegt. Stufe 2 ist freigeschaltet.',
};

export const K1BW01: PuzzleDefinition = {
  id: 'k1-bw01',
  code: 'BW-01',
  title: 'Die letzte Aufzeichnung',
  instructionLabel: 'Stufe 2 · Abschließender Befund',
  instruction:
    'Wie viele Minuten nach Quinns letzter Erfassung durch das Zugangssystem entstand das angebliche Beweisfoto tatsächlich?',
  hints: [
    'Fünf Angaben im Bericht sind falsch. Prüfen Sie jede Angabe gegen alle Unterlagen – zwei Widersprüche ergeben sich erst, wenn man zwei Unterlagen zusammen betrachtet.',
    'Die Zeugenaussage nennt keine Uhrzeit, aber einen Anhaltspunkt. Und ein Zeitstempel ist nur so verlässlich wie die Uhr, die ihn setzt.',
    'Was zeigt das Foto, wenn man seine tatsächliche Aufnahmezeit neben das Zugangsprotokoll legt? Und was wusste die Leitstelle schon, als der Bericht entstand? Vergleichen Sie dafür Kamera-Prüfbericht und Änderungsverlauf.',
  ],
  answer: {
    label: 'Zeitabstand in Minuten',
    placeholder: 'Minuten eingeben ...',
    submit: 'Auswerten',
  },
  solution: '5',
  failure: {
    title: 'AUSWERTUNG NICHT SCHLÜSSIG.',
    text: 'Die Angabe passt nicht zu den korrigierten Zeiten.',
  },
  success: {
    title: 'Beweismittel ausgewertet',
    subtitle: 'BW-01 – Abgeschlossen',
    body: [
      'Die Gegenprüfung belegt: Der offizielle Vorfallsbericht 041 wurde nachträglich verfälscht.',
      'Das angebliche Beweisfoto entstand wegen der nachgehenden Kamerauhr tatsächlich um 20:32 Uhr – fünf Minuten, nachdem Quinn das Geschenkarchiv verlassen hatte, und erst nach der Alarmmeldung. Quinn kann darauf nicht zu sehen sein.',
      'Die Angabe über das Verlassen des Archivs wurde ersetzt, die Beobachtung des Zeugen umgedeutet und ohne Quelle eingefügt.',
      'Die Zeitabweichung der Kamera war der Leitstelle bereits gemeldet, als der Bericht fertiggestellt wurde. Die Täuschung war kein Versehen.',
      'Die letzte durch das automatische Zugangssystem dokumentierte Bewegung von Quinn fand beim Verlassen des Geschenkarchivs um 20:27 Uhr statt. Wo sie sich danach aufhielt, ist nicht belegt.',
      'Alle Änderungen erfolgten unter der Kennung W-17.',
      'Wer verbirgt sich hinter dieser Kennung? Warum wurde der Bericht verändert? Und wen zeigt das Foto wirklich?',
      'Die Ermittlungen werden fortgesetzt.',
    ],
    resultLabel: 'Belegter letzter Aufenthaltsort',
    reference: 'Offene Spur gesichert: Bearbeiterkennung W-17',
  },
};
