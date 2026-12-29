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
  instruction: 'Zeichnen Sie Quinns Weg vom Haupteingang (D1) bis zu einem der vier Tore.',
  steps: [
    'Fährte: Tippen Sie das nächste Feld an oder gleich das Ende einer geraden Strecke. Tippen Sie ein Feld der Fährte an, wird sie bis dorthin gekürzt.',
    'Notiz: Markieren Sie Felder mit × (ausgeschlossen) oder ○ (vermutet).',
    'Große Zahl am Rand: Zählerstand des Sensors. Jedes Antippen zieht eins ab, zum Beispiel für Schritte, die nicht von Quinn stammen.',
    'Kleine Zahl am Rand: Felder, die Sie dort bereits gezeichnet haben. Stimmen beide Zahlen überein, werden sie grün.',
  ],
  resetCounters: 'Zähler zurücksetzen',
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
      { type: 'table', label: 'Spalten: Wie oft wurde ein Feld der Spalte betreten?', head: YARD_COLS, rows: [YARD_COL_COUNTS.map(String)] },
      { type: 'table', label: 'Reihen: Wie oft wurde ein Feld der Reihe betreten?', head: YARD_ROWS, rows: [YARD_ROW_COUNTS.map(String)] },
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
    'Die Sensoren zählen alle Schritte, nicht nur Quinns. Das sieht man an Reihe 6: Dort wurden neun Schritte gezählt, die Reihe hat aber nur acht Felder, und Quinn betrat kein Feld zweimal. Laut Wachbuch war außer ihr nur die Torwache im Hof.',
    'Nicht jeder Rundgang steckt in den Zahlen. Die Zähler wurden um 20:00 Uhr auf null gestellt. Der Rundgang um 19:40 Uhr zählt also nicht, der um 20:40 Uhr fiel aus. Es bleibt nur der von 20:10 Uhr: A6 – F6 – F7 – H7 – H3.',
    'Gehen Sie diesen Rundgang Feld für Feld ab und ziehen Sie für jedes Feld eins von seiner Spalte und eins von seiner Reihe ab. Das erste Stück A6 bis F6 zum Beispiel nimmt den Spalten A bis F je eins und der Reihe 6 sechs. Eckfelder zählen nur einmal. Insgesamt sind es 13 Felder.',
    'Für Quinn allein bleiben übrig: Spalten A 3, B 3, C 6, D 4, E 3, F 4, G 2, H 0. Reihen: 1 → 4, 2 → 4, 3 → 7, 4 → 3, 5 → 3, 6 → 2, 7 → 1, 8 → 1. Ihr Weg ist also 25 Felder lang.',
    'Beginnen Sie am Ende. Reihe 8 hat nur einen Schritt, dort muss also das Zieltor liegen: C8 oder G8. Auch Reihe 7 hat nur einen Schritt, Quinn kam also gerade von oben. Über G8 steht auf G6 ein Baum. Der Weg endet deshalb mit C6 – C7 – C8.',
    'Eine Laterne schaltet, wenn jemand ihr Feld betritt. Quinn war also auf D1, E2 und D5, aber nie auf F7. Reihe 6 hat für sie nur zwei Schritte, D5 liegt kurz vor dem Ziel: Der Weg endet mit D5 – D6 – C6 – C7 – C8.',
    'Der Anfang des Weges lautet D1 – C1 – B1 – A1 – A2 – A3 – B3 – B4 – C4 – C3. Von dort geht es nach rechts zur Laterne auf E2. Für den Rest helfen die Zahlen am Rand.',
    'Stufe 2: Zählen Sie auf der fertigen Fährte die Schritte von D1 (20:30 Uhr) bis E2 (20:33 Uhr). Es sind 12 Schritte in drei Minuten, also vier pro Minute. Zählen Sie nun die Schritte von D5 (20:35 Uhr) bis C8 und rechnen Sie die Zeit dazu.',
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
