import type { PuzzleDefinition } from './types';
import type { CaseDocument } from './k1bw01';

/* ------------------------------------------------------------------ *
 * Nachtrag 04 · Dienstplan der Poststelle (02.01.)
 *
 * Stufe 1: Logikrätsel, fünf Personen × fünf Stationen × fünf Pausen. Die
 * sechs Aussagen lassen genau einen Dienstplan zu (per Programm über alle
 * 14.400 Möglichkeiten geprüft); keine der sechs ist überflüssig.
 * Herleitung: Annahme 20:40 → Stempelraum 20:20, Runde 20:00, Paketausgabe
 * 20:10 → Micky 20:30 → Evoli 20:10, Grimbart 20:20, Robbi 20:00, Edda 20:40.
 * Stufe 2: Nachweise für 20:32 Uhr. Ohne Alibi bleiben zwei Personen; wer
 * von beiden es war, klärt erst Kapitel III.
 * ------------------------------------------------------------------ */

export type PersonId = 'micky' | 'evoli' | 'robbi' | 'grimbart' | 'edda';
export const STAFF: { id: PersonId; name: string }[] = [
  { id: 'micky', name: 'Micky' },
  { id: 'evoli', name: 'Evoli' },
  { id: 'robbi', name: 'Robbi' },
  { id: 'grimbart', name: 'Grimbart' },
  { id: 'edda', name: 'Edda' },
];
export const STATIONS = ['Annahme', 'Sortierung', 'Stempelraum', 'Paketausgabe', 'Briefkastenrunde'];
export const BREAKS = ['20:00', '20:10', '20:20', '20:30', '20:40'];

/** Je Person (Reihenfolge wie STAFF): erst die Station, dann die Pause, als Index. */
export const ROSTER_SOLUTION = ['1', '3', '4', '2', '0', '3', '1', '0', '2', '4'];

export const NT04_TEXT = {
  label: 'Stufe 1 · Dienstplan wiederherstellen',
  steps: [
    'Finden Sie heraus, wer an welcher Station gearbeitet hat und wer wann Pause hatte. Jede Station und jede Pause kommt genau einmal vor.',
    'Tippen Sie ein Feld an: einmal für × (ausgeschlossen), zweimal für ✓ (sicher), dreimal zum Leeren. Nach einem ✓ werden die übrigen Felder der Zeile und Spalte von selbst blass durchgestrichen.',
    'Geprüft werden die Tafeln 1 und 2. Tafel 3 ist Ihr Notizblatt: Mehrere Aussagen verbinden Stationen mit Pausen, ohne Namen zu nennen. Am besten beginnen Sie dort.',
  ],
  tables: ['Tafel 1 · Wer arbeitete wo?', 'Tafel 2 · Wer hatte wann Pause?', 'Tafel 3 · Welche Station hatte wann Pause?'],
  statements: 'Aussagen aus Dokument B',
  clear: 'Alle Felder leeren',
  submit: 'Dienstplan prüfen',
  incomplete: 'In den Tafeln 1 und 2 braucht jede Zeile und jede Spalte genau ein ✓.',
  doneTitle: 'Dienstplan wiederhergestellt',
  doneText: 'Alle Dienste und Pausen vom 21.12. sind geklärt. Stufe 2 ist freigeschaltet.',
  alibiLabel: 'Stufe 2 · Alibis für 20:32 Uhr',
  alibiText:
    'Vergleichen Sie den Dienstplan mit den Nachweisen in Dokument C. Wer war um 20:32 Uhr nachweislich an der eigenen Station? Ihre Markierungen werden gespeichert, aber nicht geprüft.',
  yes: 'Alibi',
  no: 'Kein Alibi',
};

/** Die sechs Aussagen: in Dokument B und neben den Tafeln. */
export const STATEMENTS: [string, string][] = [
  ['1 · Haustechnik', 'Die Sortierung hatte um 20:30 Uhr Pause. Solange stand die Anlage still.'],
  ['2 · Grimbart', 'Evolis Pause lag direkt vor meiner.'],
  ['3 · Robbi', 'Meine Pause war früher als die des Stempelraums.'],
  ['4 · Micky', 'Meine Pause war früher als die der Annahme.'],
  ['5 · Edda', 'Zwischen den Pausen von Briefkastenrunde und Stempelraum lag genau eine andere Pause. Welche der beiden früher war, weiß ich nicht mehr.'],
  ['6 · Evoli', 'Grimbart hatte früher Pause als Micky.'],
];

export const NT04_DOCUMENTS: CaseDocument[] = [
  {
    letter: 'A',
    kind: 'Aushang',
    issuer: 'Poststelle',
    ref: 'Aushang PO-21',
    title: 'Spätdienst am 21. Dezember',
    style: 'report',
    stamp: 'Wasserschaden',
    blocks: [
      { type: 'fields', rows: [['Dienst', '19:30 bis 21:30 Uhr'], ['Besetzung', 'Micky, Evoli, Robbi, Grimbart, Edda'], ['Stationen', STATIONS.join(', ')]] },
      {
        type: 'list',
        items: [
          'Jede Person betreut den ganzen Abend genau eine Station.',
          'Pausen: 20:00, 20:10, 20:20, 20:30 und 20:40 Uhr, jeweils zehn Minuten. Immer nur eine Person.',
          'Während der Pause ist die Station nicht besetzt.',
          'Im Winterdienst tragen alle die blaue Jacke und die Dienstmütze mit den runden Bärenohren. Bitte tief ins Gesicht ziehen, es ist kalt.',
        ],
      },
      { type: 'note', label: 'Zustand', text: 'Die Spalte mit den Namen ist durch geschmolzenen Schnee unleserlich geworden.' },
      { type: 'note', label: 'Zum Ausweis 7138', text: 'Die 7138 ist ein Ersatzausweis. Er hängt im Flur am Haken, und alle aus dem Spätdienst können ihn nehmen. Wer ihn am 21.12. trug, hat niemand eingetragen.' },
    ],
  },
  {
    letter: 'B',
    kind: 'Aussagen',
    issuer: 'Weihnachtswache',
    ref: 'Befragung PO-22',
    title: 'Wer erinnert sich woran?',
    style: 'report',
    stamp: 'Bestätigt',
    blocks: [
      { type: 'para', text: 'Alle Angaben wurden überprüft und sind wahr. Nach der eigenen Station haben wir nicht gefragt, um niemanden zu warnen.' },
      {
        type: 'table',
        head: ['', 'Aussage'],
        rows: STATEMENTS,
      },
    ],
  },
  {
    letter: 'C',
    kind: 'Nachweise',
    issuer: 'Weihnachtswache',
    ref: 'Nachweise PO-23',
    title: 'Die Stationen um 20:32 Uhr',
    style: 'report',
    stamp: 'Geprüft',
    blocks: [
      { type: 'para', text: 'Die Aufnahme aus dem Geschenkarchiv entstand um 20:32 Uhr. Vom Archiv zur Poststelle braucht man drei Minuten.' },
      {
        type: 'table',
        head: ['Station', 'Nachweis'],
        rows: [
          ['Annahme', 'Quittungen um 20:31, 20:32 und 20:33 Uhr, jede von Hand unterschrieben.'],
          ['Sortierung', 'Die Anlage läuft nur, wenn jemand daran arbeitet.'],
          ['Stempelraum', 'Die Maschine läuft nur, solange jemand den Hebel drückt. Sie lief von 20:30 bis 20:50 Uhr ohne Unterbrechung.'],
          ['Paketausgabe', 'Letzte Ausgabe um 20:25 Uhr, die nächste erst um 20:48 Uhr. Dazwischen kein Eintrag.'],
          ['Briefkastenrunde', 'Um 20:32 Uhr am Briefkasten Winterwald abgestempelt, zwanzig Minuten vom Archiv entfernt.'],
        ],
      },
      { type: 'note', label: 'Pausenraum', text: 'Dort gibt es kein Protokoll. Eine Pause allein ist deshalb kein Alibi.' },
    ],
  },
];

export const NT04_QUESTIONS = [
  'Wer arbeitete am 21.12. an welcher Station, und wer hatte wann Pause?',
  'Wer war um 20:32 Uhr nachweislich an der eigenen Station?',
  'Wer hat für diese Zeit kein Alibi?',
];

export const NT04_ASSIGNMENT = {
  code: 'NT-04',
  title: 'Dienstplan der Poststelle',
  task:
    'Die Person auf der Aufnahme trug einen Ausweis der Poststelle. Fünf Personen hatten dort am 21.12. Spätdienst. Stellen Sie den Dienstplan wieder her und finden Sie heraus, wer kein Alibi hat.',
};

export const NT04: PuzzleDefinition = {
  id: 'nt-04',
  code: 'NT-04',
  title: 'Dienstplan der Poststelle',
  instructionLabel: 'Stufe 2 · Ohne Alibi',
  instruction: 'Welche zwei Personen haben für 20:32 Uhr kein Alibi?',
  hints: [
    'Stufe 1: Beginnen Sie mit Tafel 3 und lassen Sie die Namen zuerst beiseite. Aussage 1 können Sie sofort eintragen: Sortierung 20:30.',
    'Stufe 1: Aussagen 2 und 6 ergeben zusammen eine Reihenfolge: zuerst Evoli, direkt danach Grimbart, später Micky. Vor Mickys Pause liegen also mindestens zwei andere. Micky hatte frühestens um 20:20 Uhr Pause.',
    'Stufe 1: Nach Aussage 4 war die Annahme noch später dran als Micky, also frühestens um 20:30 Uhr. Um 20:30 Uhr hatte aber die Sortierung Pause. Für die Annahme bleibt nur 20:40 Uhr.',
    'Stufe 1: Jetzt sind noch 20:00, 20:10 und 20:20 Uhr frei. Briefkastenrunde und Stempelraum haben eine Pause zwischen sich (Aussage 5), liegen also auf 20:00 und 20:20 Uhr. Da Robbi vor dem Stempelraum dran war (Aussage 3), kann der Stempelraum nicht der erste gewesen sein. Ergebnis: Briefkastenrunde 20:00, Paketausgabe 20:10, Stempelraum 20:20.',
    'Stufe 1: Nun zu den Namen. Der Stempelraum hatte um 20:20 Uhr Pause, Robbi also um 20:00 oder 20:10 Uhr. Micky war vor der Annahme dran, also um 20:20 oder 20:30 Uhr. Bei 20:20 Uhr müssten Evoli und Grimbart um 20:00 und 20:10 Uhr Pause gehabt haben, und für Robbi wäre nichts mehr frei. Also Micky 20:30.',
    'Stufe 1: Vor Micky liegen Robbi, Evoli und Grimbart. Evoli und Grimbart folgen direkt aufeinander, und Robbi war vor 20:20 Uhr dran. Das geht nur so: Robbi 20:00, Evoli 20:10, Grimbart 20:20. Für Edda bleibt 20:40. Vergleichen Sie diese Zeiten mit Tafel 3, dann haben Sie auch die Stationen.',
    'Stufe 2: Gehen Sie die Nachweise einzeln durch. Annahme, Stempelraum und Briefkastenrunde waren um 20:32 Uhr sicher besetzt. Edda, Grimbart und Robbi haben damit ein Alibi.',
    'Stufe 2: Die Sortierung hatte um 20:32 Uhr Pause, und an der Paketausgabe fehlt zwischen 20:25 und 20:48 Uhr jeder Eintrag. Gesucht sind die beiden Personen, die dort arbeiteten.',
  ],
  answer: { label: 'Zwei Namen', placeholder: 'Zum Beispiel: Name und Name', submit: 'Abgleichen' },
  solution: 'Micky und Evoli',
  failure: { title: 'NICHT BESTÄTIGT.', text: 'Gesucht sind genau zwei Namen. Mindestens eine Angabe passt nicht zu den Nachweisen.' },
  success: {
    title: 'Nachtrag ausgewertet',
    subtitle: 'NT-04 – Abgeschlossen',
    body: [
      'Robbi, Grimbart und Edda waren um 20:32 Uhr nachweislich an ihren Stationen. Sie sind entlastet.',
      'Micky hatte Pause. Evoli war allein an der Paketausgabe. Für beide gibt es niemanden, der sie um diese Zeit gesehen hat.',
      'Eine von diesen zwei Personen stand im Geschenkarchiv. Die Aufnahme allein verrät nicht, welche: In Jacke und Dienstmütze sehen in der Poststelle alle gleich aus.',
      'Offen ist auch das Warum. Beide gelten als hilfsbereit, und etwas Böses traut ihnen in der Poststelle niemand zu.',
      'Damit sind alle Nachträge ausgewertet. Legen Sie die vier Postkarten nebeneinander. Ihre Buchstaben werden am 03.01. gebraucht.',
    ],
    resultLabel: 'Ohne Alibi',
    reference: 'Offene Spur gesichert: Micky oder Evoli',
  },
};
