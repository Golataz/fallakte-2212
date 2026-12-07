import type { PuzzleDefinition } from './types';

/* ==========================================================
   HNW-02 · Fotografische Spur
   Lösungskette und Bildprompts: docs/hnw-02-loesung-und-bildprompts.md
   ========================================================== */

export type ZoneId =
  | 'fensterbank' | 'sessel' | 'regal-oben' | 'regal-unten'
  | 'schreibtisch' | 'unter-schreibtisch' | 'teppich' | 'boden-links';

/** Fester Bereich des Raums mit Spurenmarkierung. x/y = Position des Schilds im Bild (Prozent). */
export interface SceneZone {
  id: ZoneId;
  letter: string;
  label: string;
  x: number;
  y: number;
}

export type SceneObjectId = 'robbi' | 'evoli' | 'katze' | 'becherglas' | 'pipette' | 'ballettschuhe';

export interface SceneObject {
  id: SceneObjectId;
  label: string;
  short: string;
  color: string;
}

export interface ScenePlacement {
  zone: ZoneId;
  /** Zusatzzustand, z. B. „umgestürzt“. */
  note?: string;
}

export interface ScenePhoto {
  /** Archivkennung – verrät nichts über die Reihenfolge. */
  id: string;
  /** Dateiname ohne Endung in `public/evidence/hnw-02/`. */
  file: string;
  placements: Record<SceneObjectId, ScenePlacement>;
}

export interface PhotoSeriesContent {
  code: string;
  record: string;
  title: string;
  status: string;
  intro: string[];
  noticeLabel: string;
  notice: string;
  zones: SceneZone[];
  objects: SceneObject[];
  photos: ScenePhoto[];
  /** Reihenfolge, in der die Aufnahmen anfangs angezeigt werden (bewusst falsch). */
  initialOrder: string[];
  assetBase: string;
  imageExtension: 'jpg' | 'jpeg' | 'png' | 'webp';
  stage: {
    label: string;
    instruction: string;
    check: string;
    failure: { title: string; text: string };
    lockedTitle: string;
    lockedText: string;
  };
}

const zones: SceneZone[] = [
  { id: 'fensterbank', letter: 'O', label: 'Fensterbank', x: 19, y: 42 },
  { id: 'sessel', letter: 'R', label: 'Sessel', x: 47, y: 50 },
  { id: 'regal-oben', letter: 'K', label: 'Regal, oberes Brett', x: 62, y: 30 },
  { id: 'regal-unten', letter: 'A', label: 'Regal, unteres Brett', x: 58.5, y: 48 },
  { id: 'schreibtisch', letter: 'I', label: 'Schreibtisch', x: 88, y: 46 },
  { id: 'unter-schreibtisch', letter: 'S', label: 'Boden unter dem Schreibtisch', x: 85, y: 66 },
  { id: 'teppich', letter: 'E', label: 'Teppich', x: 81, y: 91 },
  { id: 'boden-links', letter: 'N', label: 'Boden vorne links', x: 27, y: 77 },
];

const objects: SceneObject[] = [
  { id: 'robbi', label: 'Robbi', short: 'ROBBI', color: '#aeb6bd' },
  { id: 'evoli', label: 'Evoli', short: 'EVOLI', color: '#c9a46a' },
  { id: 'katze', label: 'Katze', short: 'KATZE', color: '#e8e4da' },
  { id: 'becherglas', label: 'Becherglas', short: 'BECHERGLAS', color: '#5d8fc9' },
  { id: 'pipette', label: 'Eppendorf-Pipette', short: 'PIPETTE', color: '#9aa0a8' },
  { id: 'ballettschuhe', label: 'Ballettschuhe', short: 'BALLETTSCHUHE', color: '#d9a7ad' },
];

type Layout = Record<SceneObjectId, ScenePlacement>;
const base: Layout = {
  robbi: { zone: 'fensterbank' },
  evoli: { zone: 'sessel' },
  katze: { zone: 'boden-links' },
  becherglas: { zone: 'schreibtisch' },
  pipette: { zone: 'schreibtisch' },
  ballettschuhe: { zone: 'regal-unten' },
};
const after = (prev: Layout, change: Partial<Layout>): Layout => ({ ...prev, ...change });

// Chronologisch: jeweils genau eine Veränderung zur vorherigen Aufnahme.
const c1 = base;
const c2 = after(c1, { katze: { zone: 'sessel' } });
const c3 = after(c2, { evoli: { zone: 'teppich' } });
const c4 = after(c3, { katze: { zone: 'schreibtisch' } });
const c5 = after(c4, { becherglas: { zone: 'unter-schreibtisch', note: 'umgestürzt' } });
const c6 = after(c5, { robbi: { zone: 'teppich' } });

const photos: ScenePhoto[] = [
  { id: 'BLD-58', file: 'bld-58', placements: c1 },
  { id: 'BLD-13', file: 'bld-13', placements: c2 },
  { id: 'BLD-86', file: 'bld-86', placements: c3 },
  { id: 'BLD-31', file: 'bld-31', placements: c4 },
  { id: 'BLD-74', file: 'bld-74', placements: c5 },
  { id: 'BLD-27', file: 'bld-27', placements: c6 },
];

/** Richtige Reihenfolge (Lösung von Stufe 1). */
export const HNW02_SEQUENCE = ['BLD-58', 'BLD-13', 'BLD-86', 'BLD-31', 'BLD-74', 'BLD-27'];

export const HNW02_SERIES: PhotoSeriesContent = {
  code: 'HNW-02',
  record: 'ARCHIVDATENSATZ HNW-02',
  title: 'Fotografisches Beweismaterial',
  status: 'TEILWEISE WIEDERHERGESTELLT',
  intro: [
    'Mehrere fotografische Aufnahmen konnten aus einem beschädigten Datensatz rekonstruiert werden. Die ursprünglichen Zeitstempel sind verloren gegangen.',
    'Die Aufnahmen zeigen denselben Raum zu unterschiedlichen Zeitpunkten.',
    'Eine chronologische Zuordnung ist erforderlich.',
  ],
  noticeLabel: 'Systemvermerk',
  notice:
    'Nicht der Zustand eines einzelnen Gegenstands ist entscheidend. Erst die Veränderungen zwischen den Aufnahmen ergeben ein vollständiges Bild.',
  zones,
  objects,
  photos,
  initialOrder: ['BLD-31', 'BLD-58', 'BLD-74', 'BLD-13', 'BLD-27', 'BLD-86'],
  assetBase: `${import.meta.env.BASE_URL}evidence/hnw-02/`,
  imageExtension: 'webp',
  stage: {
    label: 'Stufe 1 · Chronologische Rekonstruktion',
    instruction:
      'Bringen Sie die Aufnahmen in ihre ursprüngliche zeitliche Reihenfolge. Ziehen Sie eine Aufnahme an die gewünschte Position oder verschieben Sie sie mit den Pfeilen.',
    check: 'Rekonstruktion prüfen',
    failure: {
      title: 'CHRONOLOGIE NICHT SCHLÜSSIG.',
      text: 'Die gewählte Reihenfolge ist mit den Veränderungen im Raum nicht vereinbar.',
    },
    lockedTitle: 'Chronologie bestätigt',
    lockedText: 'Die Aufnahmen wurden in ihre ursprüngliche Reihenfolge gebracht. Stufe 2 ist freigeschaltet.',
  },
};

export const HNW02: PuzzleDefinition = {
  id: 'hnw-02',
  code: 'HNW-02',
  title: 'Fotografische Spur',
  instructionLabel: 'Stufe 2 · Auswertung',
  instruction:
    'Werten Sie die rekonstruierte Sequenz aus. Aus den Aufnahmen lässt sich eine verborgene Information gewinnen.',
  hints: [
    'Vergleichen Sie die Aufnahmen paarweise. Zwischen zwei aufeinanderfolgenden Aufnahmen hat sich jeweils genau ein Gegenstand bewegt. Manche Veränderungen lassen sich nicht rückgängig machen.',
    'Die Markierungen auf den Aufnahmen bezeichnen feste Bereiche des Raums. Entscheidend ist nicht, wo sich die Gegenstände befinden – sondern wohin sie sich bewegt haben.',
    'Jeder Übergang zwischen zwei Aufnahmen liefert genau einen Buchstaben: die Markierung des Bereichs, in dem der bewegte Gegenstand anschließend liegt. Ein Bereich kann mehrfach vorkommen.',
  ],
  answer: {
    label: 'Entschlüsselte Nachricht',
    placeholder: 'Nachricht eingeben ...',
    submit: 'Prüfen',
  },
  solution: 'REISE',
  failure: {
    title: 'AUSWERTUNG FEHLGESCHLAGEN.',
    text: 'Die ermittelte Information stimmt nicht mit den Aufnahmen überein.',
  },
  success: {
    title: 'Beweismittel rekonstruiert',
    subtitle: 'HNW-02 – Abgeschlossen',
    body: [
      'Die fotografische Sequenz konnte rekonstruiert werden.',
      'Eine weitere Information wurde aus den Aufnahmen gewonnen und dem Ermittlungsdatensatz hinzugefügt.',
    ],
    resultLabel: 'Ermitteltes Lösungswort',
  },
};
