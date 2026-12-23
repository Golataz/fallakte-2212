import type { PuzzleDefinition } from './types';
import type { CaseDocument } from './k1bw01';

/* ------------------------------------------------------------------ *
 * Kapitel II · Beweismittel 02 · Die Aufnahme von 20:32
 *
 * Stufe 1 (Bildanalyse): Die Originalaufnahme der Kamera G-04 ist stark
 * unterbelichtet. Mit Belichtung, Kontrast und Rauschfilter werden vier
 * Auffälligkeiten sichtbar – jede nur bei passenden Einstellungen – und
 * müssen auf dem Bild markiert werden.
 * Stufe 2: Der Dienstausweis ist zweigeteilt lesbar: direkt die hinteren
 * Ziffern (38), seitenverkehrt in der Vitrine die vorderen (71) → 7138.
 * ------------------------------------------------------------------ */

/** Einstellungen der Bildbearbeitung (0–100, Rauschfilter an/aus). */
export interface PhotoSettings { exposure: number; contrast: number; denoise: boolean }

export interface PhotoDetail {
  id: string;
  label: string;
  /** Trefferfläche im Bild (SVG-Koordinaten, 800 × 500). */
  area: { x: number; y: number; w: number; h: number };
  /** Markierungspunkt nach dem Fund (neben dem Detail, damit es lesbar bleibt). */
  mark: { x: number; y: number };
  /** Sichtbarkeit 0–1 bei den gegebenen Einstellungen. */
  visibility: (s: PhotoSettings) => number;
  finding: string;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const noise = (s: PhotoSettings, without: number) => (s.denoise ? 1 : without);

/** Ab dieser Sichtbarkeit lässt sich eine Auffälligkeit markieren. */
export const VISIBLE_ENOUGH = 0.6;

/** Reihenfolge = Prüfreihenfolge beim Markieren (kleine Flächen zuerst). */
export const K2_PHOTO_DETAILS: PhotoDetail[] = [
  {
    id: 'ausweis',
    label: 'Dienstausweis',
    area: { x: 344, y: 312, w: 70, h: 46 },
    mark: { x: 426, y: 322 },
    visibility: (s) => clamp((s.contrast - 60) / 20) * clamp((45 - s.exposure) / 15) * noise(s, 0.25),
    finding:
      'An der Hüfte der Gestalt ist ein Dienstausweis befestigt. Lesbar sind nur die beiden hinteren Ziffern, den vorderen Teil verdeckt die herabhängende Hand.',
  },
  {
    id: 'spiegelung',
    label: 'Spiegelung in der Vitrine',
    area: { x: 618, y: 292, w: 112, h: 84 },
    mark: { x: 724, y: 296 },
    visibility: (s) =>
      clamp((s.contrast - 45) / 20) * clamp((s.exposure - 40) / 12) * clamp((80 - s.exposure) / 12) * noise(s, 0.25),
    finding:
      'In der Glasscheibe der Vitrine spiegelt sich derselbe Ausweis, aus einem anderen Winkel und seitenverkehrt. Hier ist der vordere Teil der Nummer zu sehen.',
  },
  {
    id: 'fach',
    label: 'Offenes Regalfach',
    area: { x: 440, y: 108, w: 124, h: 82 },
    mark: { x: 470, y: 128 },
    visibility: (s) => clamp((s.exposure - 60) / 15) * noise(s, 0.35),
    finding:
      'Regal 4, Fach 2 steht offen und ist leer. Die Beschriftung lautet „Wunschlisten · Gold“.',
  },
  {
    id: 'gestalt',
    label: 'Gestalt im Mittelgang',
    area: { x: 340, y: 110, w: 156, h: 368 },
    mark: { x: 352, y: 150 },
    // Die Umrisse treten bei viel Licht oder bei starkem Kontrast hervor.
    visibility: (s) => clamp(Math.max((s.exposure - 50) / 20, ((s.contrast - 55) / 20) * ((s.exposure - 5) / 15))),
    finding:
      'Die Gestalt im Mittelgang hat kurze, runde Ohren und ist weit größer als Quinn: Sie reicht mühelos bis an das zweite Regalfach von oben. Das ist nicht Quinn.',
  },
];

export const K2_PHOTO_TEXT = {
  label: 'Stufe 1 · Bildanalyse',
  instruction:
    'Bearbeiten Sie die Originalaufnahme, bis verborgene Details sichtbar werden, und markieren Sie jede Auffälligkeit durch Antippen. Nicht alles ist bei denselben Einstellungen zu erkennen.',
  exposure: 'Belichtung',
  contrast: 'Kontrast',
  denoise: 'Rauschfilter',
  zoom: 'Vergrößerung',
  found: (n: number, total: number) => `${n}/${total} Auffälligkeiten gesichert`,
  miss: 'An dieser Stelle ist nichts Auswertbares zu erkennen.',
  faint: 'Hier lässt sich etwas erahnen, aber bei diesen Einstellungen nicht auswerten.',
  again: 'Diese Auffälligkeit ist bereits gesichert.',
  doneTitle: 'Aufnahme ausgewertet',
  doneText: 'Alle vier Auffälligkeiten sind gesichert. Stufe 2 ist freigeschaltet.',
};

export const K2_PHOTO_DOCUMENTS: CaseDocument[] = [
  {
    letter: 'A',
    kind: 'Sicherstellungsprotokoll',
    issuer: 'Technische Abteilung',
    ref: 'Asservat G-04/0832',
    title: 'Sicherstellung einer Originalaufnahme',
    style: 'report',
    stamp: 'Gesichert',
    blocks: [
      {
        type: 'fields',
        rows: [
          ['Kamera', 'G-04 – Geschenkarchiv'],
          ['Zeitstempel', '20:24:08 Uhr (Kamerazeit)'],
          ['Aufnahmezeit', '20:32:08 Uhr (korrigiert)'],
          ['Zustand', 'Stark unterbelichtet, Bildrauschen'],
        ],
      },
      {
        type: 'list',
        items: [
          'Die Originaldatei wurde unverändert aus dem Kameraspeicher gesichert.',
          'Die in Bericht 041 verwendete Fassung war zugeschnitten und zusätzlich abgedunkelt. Wann und von wem sie bearbeitet wurde, ist nicht vermerkt.',
          'Zur Auswertung stehen Belichtung, Kontrast, Rauschfilter und Vergrößerung zur Verfügung.',
        ],
      },
      { type: 'para', text: 'Laut Bericht 041 zeigt die Aufnahme Quinn im Geschenkarchiv.', emphasis: true },
    ],
  },
  {
    letter: 'B',
    kind: 'Lagerplan',
    issuer: 'Archivverwaltung',
    ref: 'Lagerplan GA-1',
    title: 'Lagerplan Geschenkarchiv, Regal 4',
    style: 'printout',
    stamp: 'Intern',
    blocks: [
      {
        type: 'table',
        head: ['Fach', 'Inhalt', 'Zustand'],
        rows: [
          ['R4 · F1', 'Geschenkpapier, Bänder', 'Offen zugänglich'],
          ['R4 · F2', 'Wunschlisten · Gold (Jahresabschluss)', 'Verschlossen'],
          ['R4 · F3', 'Ersatzschleifen', 'Offen zugänglich'],
          ['R4 · F4', 'Etiketten, Siegelwachs', 'Offen zugänglich'],
        ],
      },
      {
        type: 'note',
        label: 'Vermerk',
        text: 'Fächer werden von oben nach unten gezählt. In Fach F2 liegt jedes Jahr genau ein Umschlag: die letzte Wunschliste vor Weihnachten.',
      },
    ],
  },
];

export const K2_PHOTO_QUESTIONS = [
  'Wen zeigt die Aufnahme tatsächlich?',
  'Was hat die Person um 20:32 Uhr im Geschenkarchiv gesucht?',
  'Lässt sich die Person über ihren Dienstausweis identifizieren?',
];

export const K2_PHOTO_ASSIGNMENT = {
  code: 'BW-02',
  title: 'Die Aufnahme von 20:32',
  task:
    'Die Technische Abteilung hat die Originalaufnahme der Kamera G-04 sichergestellt, mit der Bericht 041 Quinns Aufenthalt im Geschenkarchiv belegen wollte. Werten Sie die Aufnahme selbst aus.',
};

export const K2BW02: PuzzleDefinition = {
  id: 'k2-bw02',
  code: 'BW-02',
  title: 'Die Aufnahme von 20:32',
  instructionLabel: 'Stufe 2 · Identifizierung',
  instruction: 'Welche vollständige Nummer trägt der Dienstausweis der Person auf der Aufnahme?',
  hints: [
    'Die Aufnahme ist stark unterbelichtet. Nicht jedes Detail erscheint bei denselben Einstellungen, und manches verschwindet wieder, wenn das Bild zu hell wird.',
    'Kleine Schrift geht im Bildrauschen unter, und für Ziffern lohnt sich die Vergrößerung. Achten Sie auch auf Glasflächen.',
    'Ein glänzender Ausweis überstrahlt schnell: Für seine Ziffern braucht es wenig Belichtung und viel Kontrast. Eine Spiegelung ist seitenverkehrt, also von rechts nach links lesen und jede Ziffer gedanklich umdrehen.',
  ],
  answer: {
    label: 'Ausweisnummer',
    placeholder: 'Nummer eingeben ...',
    submit: 'Abgleichen',
  },
  solution: '7138',
  failure: {
    title: 'KEIN TREFFER.',
    text: 'Diese Nummer passt nicht zu den Teilen, die auf der Aufnahme lesbar sind.',
  },
  success: {
    title: 'Beweismittel ausgewertet',
    subtitle: 'BW-02 – Abgeschlossen',
    body: [
      'Die Originalaufnahme der Kamera G-04 zeigt nicht Quinn.',
      'Zu sehen ist eine deutlich größere Gestalt mit kurzen, runden Ohren. Um 20:32 Uhr, fünf Minuten nachdem Quinn das Archiv verlassen hatte, durchsucht sie Regal 4, Fach 2: das Fach der goldenen Wunschliste. Das Fach ist leer.',
      'Vom Dienstausweis der Person sind direkt nur die hinteren Ziffern zu lesen, die vorderen spiegeln sich seitenverkehrt in der Vitrine. Zusammengesetzt ergibt sich die Nummer 7138.',
      'Der Zeuge hatte Quinn mit einem goldenen Umschlag gesehen. Wer immer um 20:32 Uhr danach suchte, kam zu spät.',
      'Bleibt die Frage, warum W-17 ausgerechnet diese Aufnahme abgedunkelt und als Beweis für Quinns Aufenthalt ausgegeben hat.',
    ],
    resultLabel: 'Dienstausweis auf der Aufnahme',
    reference: 'Offene Spur gesichert: Dienstausweis 7138',
  },
};
