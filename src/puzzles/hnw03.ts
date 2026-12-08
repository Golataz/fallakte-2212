import type { PuzzleDefinition } from './types';

/* ------------------------------------------------------------------ *
 * HNW-03 · Verschlüsselte Reiseroute
 *
 * Stufe 1: Auf einer Karte die einzige Route bestimmen, die alle Regeln
 *          des Routenvermerks erfüllt (Stationen nacheinander antippen).
 * Stufe 2: Entlang der Route die Buchstaben an den Laternen-Stationen
 *          notieren → ZIEL.
 *
 * Eindeutigkeit: Von 604 möglichen Wegen vom Hafen zum Leuchtturm erfüllt
 * genau einer alle Regeln (per Skript geprüft, siehe docs/).
 * ------------------------------------------------------------------ */

export type RouteSymbol = 'kompass' | 'anker' | 'laterne' | 'stern' | 'mond';

export interface RouteStation {
  id: string;
  name: string;
  symbol: RouteSymbol;
  number: number;
  letter: string;
  /** Position auf der Karte (viewBox 1000 × 700). */
  x: number;
  y: number;
}

export interface RouteEdge {
  from: string;
  to: string;
  kind: 'weg' | 'faehre';
}

export interface RouteMapContent {
  code: string;
  record: string;
  title: string;
  status: string;
  intro: string[];
  noticeLabel: string;
  notice: string;
  rulesLabel: string;
  rules: string[];
  symbols: { id: RouteSymbol; label: string }[];
  inscription: { station: string; text: string };
  stations: RouteStation[];
  edges: RouteEdge[];
  stage: {
    label: string;
    instruction: string;
    check: string;
    failure: { title: string; text: string };
    lockedTitle: string;
    lockedText: string;
  };
}

const stations: RouteStation[] = [
  // Westufer
  { id: 'hafen',      name: 'Hafen',      symbol: 'kompass', number: 2, letter: 'S', x: 90,  y: 470 },
  { id: 'muehle',     name: 'Mühle',      symbol: 'laterne', number: 3, letter: 'Z', x: 130, y: 150 },
  { id: 'kapelle',    name: 'Kapelle',    symbol: 'stern',   number: 5, letter: 'A', x: 300, y: 100 },
  { id: 'brunnen',    name: 'Brunnen',    symbol: 'mond',    number: 4, letter: 'R', x: 230, y: 330 },
  { id: 'wachturm',   name: 'Wachturm',   symbol: 'laterne', number: 6, letter: 'T', x: 425, y: 235 },
  { id: 'steg',       name: 'Steg',       symbol: 'anker',   number: 1, letter: 'N', x: 250, y: 560 },
  { id: 'furt',       name: 'Furt',       symbol: 'anker',   number: 3, letter: 'O', x: 390, y: 430 },
  // Ostufer
  { id: 'gasthaus',   name: 'Gasthaus',   symbol: 'laterne', number: 2, letter: 'I', x: 610, y: 400 },
  { id: 'markt',      name: 'Markt',      symbol: 'mond',    number: 4, letter: 'U', x: 650, y: 560 },
  { id: 'gipfel',     name: 'Gipfel',     symbol: 'stern',   number: 7, letter: 'K', x: 700, y: 170 },
  { id: 'tor',        name: 'Tor',        symbol: 'laterne', number: 5, letter: 'E', x: 790, y: 360 },
  { id: 'grotte',     name: 'Grotte',     symbol: 'laterne', number: 1, letter: 'R', x: 880, y: 560 },
  { id: 'leuchtturm', name: 'Leuchtturm', symbol: 'laterne', number: 9, letter: 'L', x: 900, y: 140 },
];

const w = (from: string, to: string): RouteEdge => ({ from, to, kind: 'weg' });
const f = (from: string, to: string): RouteEdge => ({ from, to, kind: 'faehre' });

const edges: RouteEdge[] = [
  w('hafen', 'muehle'), w('hafen', 'brunnen'), w('hafen', 'steg'),
  w('muehle', 'kapelle'), w('muehle', 'brunnen'),
  w('kapelle', 'wachturm'), w('kapelle', 'furt'),
  w('brunnen', 'steg'), w('wachturm', 'furt'), w('steg', 'furt'),
  f('furt', 'gasthaus'), f('steg', 'markt'), f('wachturm', 'gasthaus'), f('kapelle', 'gipfel'),
  w('gasthaus', 'markt'), w('gasthaus', 'tor'), w('gasthaus', 'gipfel'),
  w('markt', 'tor'), w('markt', 'grotte'),
  w('gipfel', 'tor'), w('gipfel', 'leuchtturm'),
  w('tor', 'grotte'), w('tor', 'leuchtturm'), w('grotte', 'leuchtturm'),
];

/** Lösung von Stufe 1. */
export const HNW03_ROUTE = [
  'hafen', 'muehle', 'kapelle', 'furt', 'gasthaus', 'markt', 'tor', 'gipfel', 'leuchtturm',
];

export const HNW03_MAP: RouteMapContent = {
  code: 'HNW-03',
  record: 'ARCHIVDATENSATZ HNW-03',
  title: 'Verschlüsselte Reiseroute',
  status: 'ROUTE UNBEKANNT',
  intro: [
    'Eine handgezeichnete Karte wurde sichergestellt. Sie verzeichnet mehrere Stationen, verbunden durch Wege und Fährverbindungen.',
    'Die ursprüngliche Route ist nicht eingezeichnet. Erhalten ist lediglich ein Routenvermerk mit den Regeln, nach denen sie angelegt wurde.',
    'Eine Rekonstruktion der Route ist erforderlich.',
  ],
  noticeLabel: 'Systemvermerk',
  notice:
    'Nicht jede Station liegt auf der Route. Und nicht jede Station der Route trägt zur Nachricht bei.',
  rulesLabel: 'Routenvermerk',
  rules: [
    'Die Reise beginnt an der Kompassrose und endet an der Station mit der höchsten Zahl.',
    'Gereist wird nur auf eingezeichneten Wegen. Keine Station wird zweimal betreten.',
    'Ein Fährweg (gestrichelt) darf nur von einer Station mit Anker aus genommen werden.',
    'Zwei aufeinanderfolgende Stationen tragen nie dasselbe Symbol.',
    'Von Station zu Station steigt oder fällt die Zahl um höchstens 2.',
    'Nur wo eine Laterne brennt, wird der Buchstabe der Station notiert.',
  ],
  symbols: [
    { id: 'kompass', label: 'Kompassrose' },
    { id: 'anker', label: 'Anker' },
    { id: 'laterne', label: 'Laterne' },
    { id: 'stern', label: 'Stern' },
    { id: 'mond', label: 'Mond' },
  ],
  inscription: {
    station: 'leuchtturm',
    text: 'Wer mich erreicht, hat unterwegs genau 40 gezählt – meine eigene Zahl eingeschlossen.',
  },
  stations,
  edges,
  stage: {
    label: 'Stufe 1 · Routenrekonstruktion',
    instruction:
      'Tippen Sie die Stationen der Route der Reihe nach auf der Karte an. Wählbar sind nur Stationen, die mit der zuletzt gewählten durch einen Weg verbunden sind. Erneutes Antippen der letzten Station nimmt sie zurück.',
    check: 'Route prüfen',
    failure: {
      title: 'ROUTE NICHT SCHLÜSSIG.',
      text: 'Die gewählte Route ist unvollständig oder verstößt gegen mindestens eine Regel des Routenvermerks.',
    },
    lockedTitle: 'Route bestätigt',
    lockedText: 'Die Reiseroute wurde rekonstruiert. Stufe 2 ist freigeschaltet.',
  },
};

export const HNW03: PuzzleDefinition = {
  id: 'hnw-03',
  code: 'HNW-03',
  title: 'Verschlüsselte Reiseroute',
  instructionLabel: 'Stufe 2 · Auswertung',
  instruction:
    'Folgen Sie der bestätigten Route vom Ausgangspunkt bis zum Ziel und werten Sie die Stationen gemäß Routenvermerk aus.',
  hints: [
    'Die Route lässt sich vom Ende her leichter erschließen als vom Anfang. Bestimmen Sie zuerst das Ziel und prüfen Sie, von welchen benachbarten Stationen aus es regelkonform erreicht werden kann.',
    'Rückwärts gelesen hat fast jede Station nur einen zulässigen Vorgänger – entscheidend sind meist die Regeln zu Zahlen und Symbolen. Erst nahe am Ausgangspunkt gibt es zwei Möglichkeiten. Dort entscheidet die Inschrift am Leuchtturm.',
    'Ab der Kapelle steht die Route fest: Kapelle – Furt – Gasthaus – Markt – Tor – Gipfel – Leuchtturm. Zusammen mit dem Hafen ergibt das 37. Es fehlt also genau eine Station.',
  ],
  answer: {
    label: 'Entschlüsselte Nachricht',
    placeholder: 'Nachricht eingeben ...',
    submit: 'Prüfen',
  },
  solution: 'ZIEL',
  failure: {
    title: 'AUSWERTUNG FEHLGESCHLAGEN.',
    text: 'Die ermittelte Information stimmt nicht mit der Route überein.',
  },
  success: {
    title: 'Beweismittel rekonstruiert',
    subtitle: 'HNW-03 – Abgeschlossen',
    body: [
      'Die verschlüsselte Reiseroute konnte vollständig rekonstruiert werden.',
      'Eine weitere Information wurde aus der Karte gewonnen und dem Ermittlungsdatensatz hinzugefügt.',
    ],
    resultLabel: 'Ermitteltes Lösungswort',
  },
};
