import type { PuzzleDefinition } from './types';
import type { CaseDocument } from './k1bw01';

/* ------------------------------------------------------------------ *
 * Nachtrag 01 · Spuren im Schnee (27.12.)
 *
 * Stufe 1 (Fährte): Bodensensoren zählen je Reihe und Spalte, wie oft
 * Felder betreten wurden. Im Zählerstand steckt auch der Rundgang der
 * Torwache um 20:10 Uhr (der um 19:40 Uhr lag vor der Rückstellung).
 * Nach Abzug bleibt genau eine Fährte vom Haupteingang zu einem Tor –
 * per Programm geprüft: eindeutig, und ohne Abzug gar nicht lösbar.
 * Stufe 2: Laternen auf Feld 1 (20:30), 13 (20:33) und 21 (20:35) → vier
 * Felder je Minute, Feld 25 um 20:36 Uhr.
 * ------------------------------------------------------------------ */

export const YARD_COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
export const YARD_ROWS = ['1', '2', '3', '4', '5', '6', '7', '8'];
export const YARD_START = 'D1';

/** Zählerstände der Bodensensoren um 20:45 Uhr (einschließlich Rundgang). */
export const YARD_COL_COUNTS = [4, 4, 7, 5, 4, 6, 3, 5];
export const YARD_ROW_COUNTS = [4, 4, 8, 4, 4, 9, 4, 1];

export const YARD_OBSTACLES: Record<string, 'tree' | 'fountain'> = {
  B2: 'tree', D4: 'fountain', E4: 'fountain', G6: 'tree', D7: 'tree',
};
export const YARD_GATES: Record<string, string> = {
  A6: 'Rentierstall', H3: 'Poststelle', C8: 'Alte Sternwarte', G8: 'Winterwald',
};
export const YARD_LAMPS: Record<string, string> = { D1: 'L1', E2: 'L2', D5: 'L3', F7: 'L4' };

export const YARD_SOLUTION =
  'D1 C1 B1 A1 A2 A3 B3 B4 C4 C3 D3 E3 E2 F2 G2 G3 F3 F4 F5 E5 D5 D6 C6 C7 C8'.split(' ');

export const NT01_TEXT = {
  label: 'Stufe 1 · Fährte rekonstruieren',
  instruction:
    'Zeichnen Sie Quinns Weg vom Haupteingang (D1) bis zu einem der vier Tore. Tippen Sie dazu Feld für Feld an oder gleich das Ende einer geraden Strecke. Antippen eines Feldes der Fährte kürzt sie bis dorthin.',
  counters:
    'Am Rand stehen die abgelesenen Zählerstände. Durch Antippen lassen sie sich für Ihre eigenen Berechnungen verringern.',
  draw: 'Fährte',
  note: 'Notiz',
  clear: 'Fährte löschen',
  submit: 'Fährte prüfen',
  blocked: 'Dorthin führt vom letzten Feld kein gerader, freier Weg.',
  noGate: 'Die Fährte endet noch nicht an einem Tor.',
  failure: 'Diese Fährte lässt sich mit den Aufzeichnungen nicht vereinbaren.',
  doneTitle: 'Fährte rekonstruiert',
  doneText: 'Quinns Weg über den Hof ist gesichert. Stufe 2 ist freigeschaltet.',
};

export const NT01_DOCUMENTS: CaseDocument[] = [
  {
    letter: 'A',
    kind: 'Spurenbericht',
    issuer: 'Spurensicherung',
    ref: 'Spurenbericht SP-1',
    title: 'Fährte im Innenhof',
    style: 'report',
    stamp: 'Verschneit',
    blocks: [
      { type: 'fields', rows: [['Ort', 'Innenhof vor dem Haupteingang'], ['Aufgenommen', '21.12., 21:10 Uhr'], ['Schneefall', 'Ab 20:40 Uhr, stark']] },
      {
        type: 'list',
        items: [
          'Am Haupteingang (Feld D1) beginnt eine Fährte. Abdruckform und Größe passen zu Quinn. Alle weiteren Abdrücke sind zugeschneit.',
          'Quinn bewegte sich von Feld zu Feld, nur waagerecht oder senkrecht. Kein Feld hat sie zweimal betreten.',
          'Bäume und Brunnen waren nicht passierbar. Quinn verließ den Hof durch eines der vier Tore.',
          'Der Abstand der ersten Abdrücke ist auffallend regelmäßig: Sie war mit gleichbleibendem Tempo unterwegs und blieb nirgends stehen.',
        ],
      },
    ],
  },
  {
    letter: 'B',
    kind: 'Sensorprotokoll',
    issuer: 'Sicherheitszentrale',
    ref: 'Bodensensoren HOF-1',
    title: 'Bodensensoren Innenhof',
    style: 'printout',
    stamp: 'Systemausdruck',
    blocks: [
      { type: 'table', head: ['Spalte', 'Stand', 'Reihe', 'Stand'], rows: YARD_COLS.map((c, i) => [c, String(YARD_COL_COUNTS[i]), YARD_ROWS[i], String(YARD_ROW_COUNTS[i])]) },
      {
        type: 'note',
        label: 'Funktionsweise',
        text: 'Jeder Schritt auf ein Feld erhöht den Zähler seiner Spalte und seiner Reihe um eins, gleich von wem er stammt. Start- und Zielfeld zählen mit. Letzte Rückstellung auf null: 20:00 Uhr. Abgelesen: 20:45 Uhr.',
      },
    ],
  },
  {
    letter: 'C',
    kind: 'Wachbuch',
    issuer: 'Torwache',
    ref: 'Wachbuch 21.12.',
    title: 'Rundgänge im Innenhof',
    style: 'report',
    stamp: 'Abgezeichnet',
    blocks: [
      {
        type: 'table',
        head: ['Uhrzeit', 'Weg'],
        rows: [
          ['19:40', 'H3 – H5 – B5 – B8 – C8'],
          ['20:10', 'A6 – F6 – F7 – H7 – H3'],
          ['20:40', 'Entfallen (Alarm)'],
        ],
      },
      {
        type: 'note',
        label: 'Vermerk',
        text: 'Zwischen den angegebenen Feldern geht die Wache geradeaus und betritt jedes Feld dazwischen. Außer der Torwache und Quinn war bis zum Ablesen der Sensoren niemand im Hof.',
      },
    ],
  },
  {
    letter: 'D',
    kind: 'Laternenprotokoll',
    issuer: 'Haustechnik',
    ref: 'Laternen L1–L4',
    title: 'Schaltprotokoll der Hoflaternen',
    style: 'printout',
    stamp: 'Systemausdruck',
    blocks: [
      {
        type: 'table',
        head: ['Uhrzeit', 'Laterne', 'Feld'],
        rows: [['20:12', 'L4', 'F7'], ['20:30', 'L1', 'D1'], ['20:33', 'L2', 'E2'], ['20:35', 'L3', 'D5']],
      },
      {
        type: 'note',
        label: 'Hinweis',
        text: 'Eine Laterne schaltet immer, wenn jemand genau ihr Feld betritt. Das Protokoll ist für die Zeit von 20:00 bis 20:45 Uhr vollständig. Alle Zeiten gelten zur vollen Minute.',
      },
    ],
  },
];

export const NT01_QUESTIONS = [
  'Welche Schritte im Sensorprotokoll stammen gar nicht von Quinn?',
  'Welche Felder verraten die Laternen, und welches schließen sie aus?',
  'Durch welches Tor hat Quinn den Hof verlassen?',
];

export const NT01_ASSIGNMENT = {
  code: 'NT-01',
  title: 'Spuren im Schnee',
  task:
    'Laut Hausmitteilung war Quinn „sicher draußen“. Vor dem Haupteingang beginnt tatsächlich eine Fährte, doch der Schnee hat sie fast vollständig verdeckt. Rekonstruieren Sie Quinns Weg aus den Aufzeichnungen des Hofs.',
};

export const NT01: PuzzleDefinition = {
  id: 'nt-01',
  code: 'NT-01',
  title: 'Spuren im Schnee',
  instructionLabel: 'Stufe 2 · Zeitpunkt',
  instruction: 'Um wie viel Uhr betrat Quinn das letzte Feld ihrer Fährte?',
  hints: [
    'Reihe 6 zählt neun Schritte, hat aber nur acht Felder. Dort war also nicht nur Quinn unterwegs. Achten Sie darauf, wann die Zähler zuletzt auf null gestellt wurden.',
    'Ziehen Sie nur den Rundgang von 20:10 Uhr ab, Feld für Feld, in Spalten und Reihen. Für Spalte H bleibt dann null: Quinn hat sie nie betreten. Nach 20:12 Uhr schaltete L4 nicht mehr, F7 scheidet also ebenfalls aus.',
    'Die Fährte beginnt D1, C1, B1, A1 und endet am Tor in Spalte C. Für Stufe 2: Zählen Sie die Schritte zwischen zwei Laternen. Das Tempo blieb bis zum Schluss gleich.',
  ],
  answer: { label: 'Uhrzeit', placeholder: 'Uhrzeit eingeben ...', submit: 'Abgleichen' },
  solution: '20:36',
  failure: { title: 'ZEITPUNKT NICHT SCHLÜSSIG.', text: 'Diese Uhrzeit passt nicht zu Quinns Tempo zwischen den Laternen.' },
  success: {
    title: 'Nachtrag ausgewertet',
    subtitle: 'NT-01 – Abgeschlossen',
    body: [
      'Quinn verließ den Hof um 20:36 Uhr durch das Tor zur Alten Sternwarte.',
      'Ihr Weg führte kreuz und quer, aber in gleichmäßigem Tempo über den Hof. Sie hat keinen Moment gezögert.',
      'Hinter dem Tor enden die Abdrücke nach wenigen Metern. Dort beginnen zwei schmale, parallele Linien im Schnee: Kufen. Jemand hat mit einem Schlitten gewartet.',
      'Neben der Spur lagen Papierschnipsel, halb vom Schnee bedeckt. Die Spurensicherung trocknet sie gerade.',
    ],
    resultLabel: 'Richtung der Fährte',
    reference: 'Offene Spur gesichert: Kufenspuren an der Alten Sternwarte',
  },
};
