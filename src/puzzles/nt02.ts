import type { PuzzleDefinition } from './types';
import type { CaseDocument } from './k1bw01';

/* ------------------------------------------------------------------ *
 * Nachtrag 02 · Der zerrissene Zettel (29.12.)
 *
 * Stufe 1: 14 Schnipsel, 12 davon ergeben den Zettel (4 × 3). Zwei sind
 * liniert statt kariert und gehören zu einem anderen Blatt.
 * Stufe 2: 22 Nadelstiche auf der Vorderseite zeigen auf Buchstaben der
 * Rückseite. Beim Umdrehen tauschen links und rechts: Ein Stich in Spalte A
 * liegt auf der Rückseite in Spalte L. Wer das übersieht, liest
 * „ANDERSHERUM BITTE WENDEN“, richtig ist „MITTERNACHT GLOCKENTURM“.
 * ------------------------------------------------------------------ */

export const NOTE_COLS = 'ABCDEFGHIJKL'.split('');
export const NOTE_ROWS = 6;

/** Vorderseite, eine Textzeile je Reihe. */
export const NOTE_LINES = [
  'Fahrauftrag für Schlitten 4, nur bei Dunkelheit:',
  '1. Kufen wachsen und zwei Decken bereitlegen.',
  '2. Laterne bedeckt halten, bis das Tor zu ist.',
  '3. Warten, bis die letzte Spur verschneit ist.',
  '4. Den Rest habe ich mit der Nadel notiert.',
  '5. Zettel umdrehen und Zeile für Zeile lesen.',
];

/** Nadelstiche, Felder von vorne gesehen. */
export const NOTE_HOLES = ['A1', 'E1', 'I1', 'K1', 'A2', 'B2', 'E2', 'J2', 'C3', 'E3', 'I3', 'B4', 'C4', 'E4', 'L4', 'A5', 'E5', 'G5', 'I5', 'E6', 'K6', 'L6'];

/** Buchstaben der Rückseite, von hinten gesehen. */
export const NOTE_BACK = ['AMTINETTDIET', 'RSESHENREENA', 'TERCUMDHMTHU', 'GBIWTEBLEOCT', 'ERMKWEENNTET', 'URIFDTSMMWEN'];

/** Schnipsel in der Reihenfolge der Ablage; `at` = Platz im Zettel (0–11), sonst fremd. */
export const SCRAPS: { id: string; at?: number }[] = [
  { id: 's1', at: 6 }, { id: 's2', at: 1 }, { id: 's3', at: 11 }, { id: 's4' },
  { id: 's5', at: 4 }, { id: 's6', at: 9 }, { id: 's7', at: 3 }, { id: 's8', at: 8 },
  { id: 's9', at: 2 }, { id: 's10', at: 7 }, { id: 's11' }, { id: 's12', at: 0 },
  { id: 's13', at: 10 }, { id: 's14', at: 5 },
];

export const NOTE_SOLUTION = Array.from({ length: 12 }, (_, i) => SCRAPS.find((s) => s.at === i)!.id);

export const NT02_TEXT = {
  label: 'Stufe 1 · Zettel zusammensetzen',
  steps: [
    'Tippen Sie einen Schnipsel an und danach das Feld, in das er gehört. Schnipsel im Zettel lassen sich genauso umsetzen oder tauschen.',
    'Alle Schnipsel liegen bereits richtig herum. Zwei der 14 gehören nicht zu diesem Zettel und bleiben übrig.',
  ],
  back: 'In die Ablage',
  submit: 'Zettel prüfen',
  incomplete: 'Es sind noch Felder frei.',
  doneTitle: 'Zettel zusammengesetzt',
  doneText: 'Die Spurensicherung hat beide Seiten fotografiert. Stufe 2 ist freigeschaltet.',
  sidesLabel: 'Stufe 2 · Vorder- und Rückseite',
  sidesText:
    'Die dunklen Punkte auf der Vorderseite sind Nadelstiche. Tippen Sie auf der Rückseite die Buchstaben an, die von den Stichen getroffen werden. Darunter erscheinen sie in Leserichtung.',
  front: 'Foto 1 · Vorderseite',
  backSide: 'Foto 2 · Rückseite',
  marked: 'Markiert',
  clear: 'Markierungen löschen',
};

export const NT02_DOCUMENTS: CaseDocument[] = [
  {
    letter: 'A',
    kind: 'Fundbericht',
    issuer: 'Spurensicherung',
    ref: 'Fundbericht SP-2',
    title: 'Papierschnipsel im Schnee',
    style: 'report',
    stamp: 'Getrocknet',
    blocks: [
      { type: 'fields', rows: [['Fundort', 'Am Ende von Quinns Fährte'], ['Gesichert', '21.12., 21:25 Uhr'], ['Umfang', '14 Schnipsel']] },
      {
        type: 'list',
        items: [
          'Zwölf Schnipsel ergeben einen vollständigen Zettel: vier nebeneinander, drei übereinander.',
          'Die Außenkanten des Zettels sind glatt. Nur die Risse im Inneren sind ausgefranst.',
          'Zwei Schnipsel stammen von einem anderen Blatt. Der Wind hat sie vermutlich dazugeweht.',
        ],
      },
    ],
  },
  {
    letter: 'B',
    kind: 'Laborbericht',
    issuer: 'Labor der Weihnachtswache',
    ref: 'Papieranalyse L-29',
    title: 'Untersuchung des Zettels',
    style: 'report',
    stamp: 'Geprüft',
    blocks: [
      { type: 'fields', rows: [['Papier', 'Kariert, 12 Spalten und 6 Reihen'], ['Vorderseite', 'Handschrift, blaue Tinte'], ['Rückseite', 'Buchstaben, einer je Kästchen']] },
      {
        type: 'note',
        label: 'Auffälligkeit',
        text: 'Der Zettel wurde an 22 Stellen mit einer Nadel ganz durchstochen. Jeder Stich trifft auf der Rückseite genau einen Buchstaben. Auf dem Foto der Rückseite sind die Löcher zwischen den Buchstaben leider nicht zu erkennen.',
      },
      {
        type: 'note',
        label: 'Zu den Fotos',
        text: 'Für das zweite Foto wurde der Zettel seitlich umgedreht wie eine Buchseite. Oben blieb oben. Die Buchstaben und Zahlen am Rand gehören zum Fototisch, nicht zum Zettel.',
      },
    ],
  },
];

export const NT02_QUESTIONS = [
  'Welche zwölf Schnipsel gehören zusammen, und in welcher Reihenfolge?',
  'Welche Buchstaben der Rückseite treffen die Nadelstiche?',
  'Welcher Ort steht in der verborgenen Nachricht?',
];

export const NT02_ASSIGNMENT = {
  code: 'NT-02',
  title: 'Der zerrissene Zettel',
  task:
    'Am Ende von Quinns Fährte lagen Papierschnipsel im Schnee. Setzen Sie den Zettel zusammen und finden Sie heraus, was sein Verfasser nicht offen schreiben wollte.',
};

export const NT02: PuzzleDefinition = {
  id: 'nt-02',
  code: 'NT-02',
  title: 'Der zerrissene Zettel',
  instructionLabel: 'Stufe 2 · Verborgene Nachricht',
  instruction: 'Welcher Ort wird in der verborgenen Nachricht genannt?',
  hints: [
    'Stufe 1: Sehen Sie sich das Papier an. Der gesuchte Zettel ist kariert, zwei Schnipsel sind nur liniert. Diese beiden bleiben übrig.',
    'Stufe 1: Beginnen Sie mit den Ecken und Rändern, sie haben glatte Kanten. Die Zeilen sind nummeriert: Oben stehen die Überschrift und Punkt 1, in der Mitte die Punkte 2 und 3, unten die Punkte 4 und 5.',
    'Stufe 2: Der Zettel wurde nur seitlich umgedreht. Ein Stich in Reihe 1 liegt also auch auf der Rückseite in Reihe 1. Ergibt Ihre Nachricht „Andersherum, bitte wenden“, stimmen die Reihen, aber noch nicht die Spalten.',
    'Stufe 2: Beim Umdrehen tauschen links und rechts die Plätze. Was vorne ganz links in Spalte A liegt, liegt hinten ganz rechts in Spalte L. Aus B wird K, aus C wird J, aus D wird I, aus E wird H und aus F wird G. Umgekehrt gilt dasselbe.',
    'Stufe 2: Übertragen Sie alle 22 Stiche so und lesen Sie die Rückseite von links nach rechts, Reihe für Reihe. Die ersten drei Reihen ergeben das Wort MITTERNACHT, die letzten drei den gesuchten Ort.',
  ],
  answer: { label: 'Ort', placeholder: 'Ort eingeben ...', submit: 'Abgleichen' },
  solution: 'Glockenturm',
  failure: { title: 'ORT NICHT BESTÄTIGT.', text: 'Dieser Ort geht aus den Nadelstichen nicht hervor.' },
  success: {
    title: 'Nachtrag ausgewertet',
    subtitle: 'NT-02 – Abgeschlossen',
    body: [
      'Die verborgene Nachricht lautet: „Mitternacht, Glockenturm“.',
      'Der Fahrauftrag auf der Vorderseite war echt. Die Nachricht auf der Rückseite war nur für jemanden bestimmt, der weiß, wo man suchen muss.',
      'Der Glockenturm ist das ganze Jahr verschlossen. Nur in einer einzigen Nacht ist er um Mitternacht besetzt: an Silvester.',
      'Die Weihnachtswache wird den Turm am 31.12. beobachten.',
    ],
    resultLabel: 'Ort der Nachricht',
    reference: 'Offene Spur gesichert: Glockenturm, Silvester um Mitternacht',
  },
};
