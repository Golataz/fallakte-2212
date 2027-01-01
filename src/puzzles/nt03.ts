import type { PuzzleDefinition } from './types';
import type { CaseDocument } from './k1bw01';

/* ------------------------------------------------------------------ *
 * Nachtrag 03 · Signale um Mitternacht (31.12.)
 *
 * Schritt 1: 40 Raketen, 8 davon sind gewöhnliches Feuerwerk. Signalraketen
 * starten am Glockenturm UND platzen als Ring. Beide Merkmale sind nötig.
 * Schritt 2: Je zwei Signale ergeben einen Buchstaben (Zeile, Spalte). Die
 * Farben am Rand der Buchstabentafel sind verbrannt und werden aus dem
 * bekannten Gruß PROSIT zurückgewonnen. Per Programm geprüft: Der Gruß lässt
 * nur offen, welche Farbe zu Zeile 1 und welche zu Zeile 5 gehört; das klärt
 * der Hinweis, dass Zeile 5 nicht gebraucht wurde.
 * Stufe 2: Die übrigen zehn Buchstaben entschlüsseln.
 * ------------------------------------------------------------------ */

export type Colour = 'r' | 'g' | 'n' | 'b' | 'w';

export const COLOURS: { id: Colour; name: string; hex: string }[] = [
  { id: 'r', name: 'Rot', hex: '#e2574b' },
  { id: 'g', name: 'Gold', hex: '#e9b23c' },
  { id: 'n', name: 'Grün', hex: '#5bb572' },
  { id: 'b', name: 'Blau', hex: '#5c97ea' },
  { id: 'w', name: 'Weiß', hex: '#f5f2e8' },
];

export interface Rocket { nr: number; colour: Colour; from: 'turm' | 'stadt'; shape: 'ring' | 'stern' }

/** Aufzeichnung: Farbe, Startort (t = Turm, s = Stadt), Form (o = Ring, x = Stern). */
export const ROCKETS: Rocket[] = (
  'rto bto gso gto nto rto rto wtx gto wto wto bsx rto gto rto bto rso rto wto rto ' +
  'ntx bto bto rto wto wso gto wto gto rto gsx rto bto rto gto rtx bto gto rto wto'
).split(' ').map((s, i) => ({
  nr: i + 1,
  colour: s[0] as Colour,
  from: s[1] === 't' ? 'turm' : 'stadt',
  shape: s[2] === 'o' ? 'ring' : 'stern',
}));

const isSignal = (r: Rocket) => r.from === 'turm' && r.shape === 'ring';
/** Nummern der Raketen, die nicht zur Nachricht gehören. */
export const SKY_FOREIGN = ROCKETS.filter((r) => !isSignal(r)).map((r) => String(r.nr));
/** Die 16 Signalpaare in der Reihenfolge des Abschusses. */
export const SKY_PAIRS: [Rocket, Rocket][] = ROCKETS.filter(isSignal)
  .reduce<[Rocket, Rocket][]>((acc, r, i, all) => (i % 2 ? [...acc, [all[i - 1], r]] : acc), []);

export const SKY_TABLE = ['ABCDE', 'FGHIK', 'LMNOP', 'QRSTU', 'VWXYZ'];
/** Bekannter Gruß am Anfang jeder Nachricht. */
export const SKY_GREETING = 'PROSIT';
/** Farben der Zeilen 1–5, danach der Spalten 1–5. */
export const SKY_SOLUTION: Colour[] = ['b', 'w', 'r', 'g', 'n', 'g', 'n', 'w', 'r', 'b'];

export const NT03_TEXT = {
  sortLabel: 'Stufe 1 · Schritt 1 von 2: Signale aussortieren',
  sortSteps: [
    'Spielen Sie die Aufzeichnung ab oder tippen Sie eine einzelne Rakete an. Oben sehen Sie dann, wo sie gestartet ist und wie sie geplatzt ist.',
    'Streichen Sie alle Raketen, die keine Signale sind. Dazu genügt es, eine gewählte Rakete noch einmal anzutippen. Woran man ein Signal erkennt, steht in Dokument A.',
  ],
  play: 'Aufzeichnung abspielen',
  stop: 'Anhalten',
  strike: 'Rakete streichen',
  restore: 'Wieder aufnehmen',
  sortSubmit: 'Auswahl prüfen',
  tableLabel: 'Stufe 1 · Schritt 2 von 2: Farben der Tafel bestimmen',
  tableSteps: [
    'Die 32 Signale sind unten zu 16 Paaren geordnet. Jedes Paar steht für einen Buchstaben: Die erste Farbe nennt die Zeile, die zweite die Spalte.',
    'Wählen Sie eine Farbe und tippen Sie danach das Feld am Rand der Tafel an, zu dem sie gehört. Jede Farbe kommt bei den Zeilen einmal vor und bei den Spalten noch einmal.',
  ],
  tableSubmit: 'Tafel prüfen',
  incomplete: 'Am Rand der Tafel sind noch Felder frei.',
  doneTitle: 'Buchstabentafel wiederhergestellt',
  doneText: 'Alle Farben sind zugeordnet. Stufe 2 ist freigeschaltet.',
  readLabel: 'Stufe 2 · Nachricht lesen',
  readText:
    'Der Gruß ist bereits eingetragen. Tippen Sie für jedes weitere Paar den passenden Buchstaben in der Tafel an. Das gewählte Paar ist hervorgehoben.',
};

export const NT03_DOCUMENTS: CaseDocument[] = [
  {
    letter: 'A',
    kind: 'Beobachtung',
    issuer: 'Weihnachtswache',
    ref: 'Beobachtung GT-31',
    title: 'Nachtwache am Glockenturm',
    style: 'report',
    stamp: 'Aufgezeichnet',
    blocks: [
      { type: 'fields', rows: [['Zeitraum', '31.12., 23:30 Uhr bis 01.01., 00:30 Uhr'], ['Aufzeichnung', '40 Raketen ab Mitternacht']] },
      {
        type: 'para',
        text: 'Um Mitternacht stiegen vom Glockenturm Raketen auf. Zur gleichen Zeit feierte die Stadt. Unsere Kamera hat beides aufgenommen, in der Reihenfolge des Abschusses.',
      },
      {
        type: 'note',
        label: 'So erkennt man ein Signal',
        text: 'Eine Signalrakete startet am Glockenturm und platzt als geschlossener Ring. Beides muss zutreffen. Ringe gab es auch aus der Stadt, und der Turmwart hat zwischendurch ein paar gewöhnliche Raketen mit sternförmigen Strahlen gezündet.',
      },
      { type: 'para', text: 'In der Signalkiste des Turms fehlten danach genau 32 Raketen.' },
    ],
  },
  {
    letter: 'B',
    kind: 'Signalbuch',
    issuer: 'Glockenturm',
    ref: 'Signalbuch, Blatt 7',
    title: 'Buchstabentafel für Lichtsignale',
    style: 'report',
    stamp: 'Brandschaden',
    blocks: [
      {
        type: 'table',
        label: 'Tafel (I gilt auch für J)',
        head: ['', 'Sp. 1', 'Sp. 2', 'Sp. 3', 'Sp. 4', 'Sp. 5'],
        rows: SKY_TABLE.map((row, i) => [`Zeile ${i + 1}`, ...row]),
      },
      {
        type: 'list',
        items: [
          'Zwei Raketen ergeben einen Buchstaben. Die erste Farbe nennt die Zeile, die zweite die Spalte.',
          'Jede Zeile hat eine eigene Farbe und jede Spalte ebenso. Verwendet werden Rot, Gold, Grün, Blau und Weiß.',
          'Dieselbe Farbe kann bei den Zeilen an anderer Stelle stehen als bei den Spalten.',
          'Jede Nachricht beginnt mit demselben Gruß: PROSIT.',
        ],
      },
      { type: 'note', label: 'Zustand', text: 'Der Rand des Blatts ist verbrannt. Welche Farbe zu welcher Zeile und Spalte gehört, ist nicht mehr lesbar.' },
    ],
  },
  {
    letter: 'C',
    kind: 'Aussage',
    issuer: 'Weihnachtswache',
    ref: 'Gesprächsnotiz GT-32',
    title: 'Befragung des Turmwarts',
    style: 'report',
    stamp: 'Protokolliert',
    blocks: [
      {
        type: 'quote',
        lines: [
          'Die Abschussliste lag am 28. Dezember in meinem Briefkasten, ohne Absender.',
          'Es stand nur dabei, welche Farbe wann dran ist. Und dass ich die Liste danach verbrennen soll. Dabei hat leider auch das Signalbuch Feuer gefangen.',
          'Was die Nachricht bedeutet, weiß ich nicht. Mir ist nur eines aufgefallen: Die unterste Zeile der Tafel, V bis Z, wurde kein einziges Mal gebraucht.',
        ],
      },
    ],
  },
];

export const NT03_QUESTIONS = [
  'Welche der 40 Raketen waren Signale?',
  'Welche Farbe gehört zu welcher Zeile und zu welcher Spalte der Tafel?',
  'Was steht nach dem Gruß in der Nachricht?',
];

export const NT03_ASSIGNMENT = {
  code: 'NT-03',
  title: 'Signale um Mitternacht',
  task:
    'In der Silvesternacht hat jemand vom Glockenturm aus eine Nachricht in den Himmel schreiben lassen. Finden Sie die Signale im Feuerwerk und entschlüsseln Sie, was sie bedeuten.',
};

export const NT03: PuzzleDefinition = {
  id: 'nt-03',
  code: 'NT-03',
  title: 'Signale um Mitternacht',
  instructionLabel: 'Stufe 2 · Die Nachricht',
  instruction: 'Welches Wort folgt in der Nachricht auf den Gruß?',
  hints: [
    'Schritt 1: Achten Sie bei jeder Rakete auf zwei Dinge. Beginnt die Leuchtspur links am Turm oder rechts in der Stadt? Und platzt sie als Ring oder mit einzelnen Strahlen? Nur Turm und Ring zusammen ergeben ein Signal.',
    'Schritt 1: Genau acht Raketen müssen gestrichen werden: fünf aus der Stadt, egal in welcher Form, und drei vom Turm, die mit Strahlen platzen.',
    'Schritt 2: Sie kennen die ersten sechs Buchstaben bereits, sie lauten PROSIT. Das erste Paar steht also für P, das zweite für R, das dritte für O und so weiter.',
    'Schritt 2: Ein Beispiel. Das P steht in der Tafel in Zeile 3 und Spalte 5. Das erste Paar ist Rot und Blau. Also gehört Rot zu Zeile 3 und Blau zu Spalte 5. Machen Sie es mit R, O, S, I und T genauso.',
    'Schritt 2: Nach dem Gruß fehlt bei den Spalten nur noch eine Farbe. Sie gehört zu Spalte 1. Bei den Zeilen fehlen noch zwei Farben, für Zeile 1 und Zeile 5.',
    'Schritt 2: Der Turmwart sagt, dass Zeile 5 nie gebraucht wurde. Suchen Sie die Farbe, die in keinem der 16 Paare an erster Stelle steht. Das ist Grün, und es gehört zu Zeile 5. Für Zeile 1 bleibt Blau.',
    'Stufe 2: Lesen Sie ab Paar 7 weiter. Suchen Sie die erste Farbe links am Rand und die zweite oben. Wo sich Zeile und Spalte treffen, steht der Buchstabe. Paar 7 ist Blau und Rot: Zeile 1, Spalte 4, also D.',
    'Stufe 2: Das Wort hat zehn Buchstaben und beginnt mit DIENST. Gesucht ist etwas, das an der Wand hängt und zeigt, wer wann arbeitet.',
  ],
  answer: { label: 'Wort', placeholder: 'Wort eingeben ...', submit: 'Abgleichen' },
  solution: 'Dienstplan',
  failure: { title: 'NACHRICHT NICHT BESTÄTIGT.', text: 'Dieses Wort geht aus den Signalen nicht hervor.' },
  success: {
    title: 'Nachtrag ausgewertet',
    subtitle: 'NT-03 – Abgeschlossen',
    body: [
      'Die Nachricht über der Stadt lautete: „Prosit. Dienstplan.“',
      'Wer die Abschussliste geschrieben hat, ist offen. Sicher ist nur: Diese Person wusste, dass die Weihnachtswache zusehen würde.',
      'Ein Dienstplan zeigt, wer wann wo gewesen sein müsste. Der Ausweis 7138 gehört zur Poststelle, und gerade von dort liegt der Plan für den 21.12. bisher nicht vor.',
      'Die Weihnachtswache hat ihn angefordert. Er wird am 02.01. erwartet.',
    ],
    resultLabel: 'Inhalt der Nachricht',
    reference: 'Offene Spur gesichert: Dienstplan der Poststelle',
  },
};
