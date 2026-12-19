import type { PuzzleDefinition } from './types';
import type { AnswerStageContent } from '../components/evidence/AnswerStage';

/* ------------------------------------------------------------------ *
 * Kapitel I · Beweismittel 01 · Die letzte Aufzeichnung
 *
 * Fünf Ermittlungsunterlagen, die einzeln geöffnet werden. Die Lösung
 * ergibt sich aus dem Abgleich von Kamerazeit, Zugangsprotokoll und
 * Änderungsverlauf → GESCHENKARCHIV.
 * ------------------------------------------------------------------ */

/** Inhaltsbausteine eines Dokuments. */
export type DocBlock =
  | { type: 'fields'; rows: [string, string][] }
  | { type: 'para'; text: string; emphasis?: boolean }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; lines: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'note'; label: string; text: string };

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
      {
        type: 'list',
        items: [
          'Quinn wurde zuletzt um 20:24 Uhr im Geschenkarchiv gesehen.',
          'Grundlage ist eine Kameraaufzeichnung aus dem Geschenkarchiv.',
          'Quinn habe das Geschenkarchiv anschließend nicht mehr verlassen.',
          'Um 20:30 Uhr wurde das Verschwinden gemeldet.',
        ],
      },
      {
        type: 'note',
        label: 'Abschließende Bewertung',
        text: 'Quinn hielt sich nach bisherigem Kenntnisstand bis zu ihrem Verschwinden im Geschenkarchiv auf.',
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
      { type: 'fields', rows: [['Aussage von', 'Mitarbeiter der Weihnachtswache'], ['Aufgenommen am', '22.12.']] },
      {
        type: 'quote',
        lines: [
          'Ich war an diesem Abend im Nordflur. Um 20:18 Uhr habe ich Quinn gesehen. Sie hatte einen goldenen Umschlag bei sich und ging in Richtung Sternenwerkstatt.',
          'Ich bin mir bei der Uhrzeit sicher, weil ich unmittelbar danach die große Weihnachtsglocke gehört habe. Diese läutet jeden Abend um 20:20 Uhr.',
          'Später habe ich Quinn nicht mehr gesehen.',
        ],
      },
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
          ['20:12', 'Nordflur', 'Bewegung erkannt'],
          ['20:16', 'Sternenwerkstatt', 'Zugang Q-01'],
          ['20:19', 'Sternenwerkstatt', 'Ausgang Q-01'],
          ['20:22', 'Geschenkarchiv', 'Zugang Q-01'],
          ['20:27', 'Geschenkarchiv', 'Ausgang Q-01'],
          ['20:30', 'Haupteingang', 'Alarmmeldung'],
        ],
      },
      {
        type: 'note',
        label: 'Hinweis',
        text: 'Q-01 ist Quinns persönlicher Zugangscode. Das System protokolliert Türöffnungen automatisch.',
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
      { type: 'fields', rows: [['Kamera', 'G-04 – Geschenkarchiv'], ['Datum', '21.12.']] },
      {
        type: 'list',
        items: [
          'Auf dem verwendeten Beweisfoto wird als Aufnahmezeitpunkt 20:24 Uhr angezeigt.',
          'Bei einer technischen Prüfung wurde festgestellt, dass die interne Uhr der Kamera exakt acht Minuten nachgeht.',
          'Die tatsächliche Aufnahmezeit muss daher um acht Minuten nach vorne korrigiert werden.',
          'Um 20:34 Uhr wurde eine automatische Warnung über diese Zeitabweichung an die Leitstelle gesendet.',
          'Die Warnung wurde vom System als zugestellt bestätigt.',
        ],
      },
      { type: 'para', text: 'Die tatsächliche Aufnahmezeit des verwendeten Fotos beträgt somit 20:32 Uhr.', emphasis: true },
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
        head: ['Uhrzeit', 'Änderung'],
        rows: [
          ['20:36', 'Erster Berichtsentwurf gespeichert'],
          ['20:42', 'Aussage „Quinn verließ das Geschenkarchiv um 20:27 Uhr“ entfernt'],
          ['20:43', 'Aussage „Quinn wurde zuletzt um 20:24 Uhr im Geschenkarchiv gesehen“ eingefügt'],
          ['20:45', 'Bericht als endgültig markiert'],
        ],
      },
      { type: 'fields', rows: [['Bearbeiter der Änderungen', 'W-17']] },
    ],
  },
];

/** Leitfragen der Auswertung (werden im Dossier angezeigt). */
export const K1_QUESTIONS = [
  'Welche tatsächliche Uhrzeit zeigt das angebliche Beweisfoto?',
  'Warum kann das Foto nicht belegen, dass Quinn vor der Alarmmeldung noch im Geschenkarchiv war?',
  'Welche Aussage wurde im ursprünglichen Bericht nachträglich verändert?',
  'Welcher Ort ist durch die automatischen Zugangsdaten als letzter Aufenthaltsort von Quinn belegt?',
];

export const K1_ASSIGNMENT = {
  code: 'BW-01',
  title: 'Die letzte Aufzeichnung',
  task:
    'Rekonstruieren Sie die letzten bestätigten Bewegungen von Quinn. Prüfen Sie die ursprünglichen Ermittlungsunterlagen auf nachträgliche Veränderungen.',
};

/**
 * Stufe 1: Erst die tatsächliche Aufnahmezeit des Fotos bestimmen. Verhindert,
 * dass die Lösung ungeprüft aus dem (manipulierten) Dokument A übernommen wird.
 */
export const K1_STAGE: AnswerStageContent = {
  label: 'Stufe 1 · Zeitabgleich',
  instruction:
    'Bevor ein Aufenthaltsort bewertet werden kann, muss das angebliche Beweisfoto zeitlich eingeordnet werden. Zu welcher tatsächlichen Uhrzeit wurde es aufgenommen?',
  answer: { label: 'Tatsächliche Aufnahmezeit', placeholder: 'hh:mm', submit: 'Zeit prüfen' },
  failure: {
    title: 'ZEITANGABE NICHT SCHLÜSSIG.',
    text: 'Die Angabe stimmt nicht mit den technischen Unterlagen überein.',
  },
  lockedTitle: 'Aufnahmezeit bestätigt',
  lockedText:
    'Das Beweisfoto entstand tatsächlich um 20:32 Uhr – nach der Alarmmeldung. Stufe 2 ist freigeschaltet.',
};

/** Lösung von Stufe 1 (Format hh:mm). */
export const K1_STAGE_TIME = '20:32';

export const K1BW01: PuzzleDefinition = {
  id: 'k1-bw01',
  code: 'BW-01',
  title: 'Die letzte Aufzeichnung',
  instructionLabel: 'Stufe 2 · Ergebnis der Auswertung',
  instruction:
    'Nennen Sie den Ort, der durch die automatischen Zugangsdaten als letzter Aufenthaltsort von Quinn belegt ist.',
  hints: [
    'Verlassen Sie sich nicht nur auf die Uhrzeiten, die in den Dokumenten stehen. Prüfen Sie, ob alle Systeme dieselbe Zeit verwenden.',
    'Die Kamera geht acht Minuten nach. Vergleichen Sie die korrigierte Aufnahmezeit mit dem Zugangsprotokoll und der Alarmmeldung.',
    'Achten Sie auf den Änderungsverlauf. Der erste Berichtsentwurf und die endgültige Version enthalten unterschiedliche Aussagen. Die letzte automatische Zugangsbuchung zeigt, wann Quinn den letzten dokumentierten Bereich verlassen hat.',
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
      'Die Auswertung der Beweismittel bestätigt, dass der offizielle Vorfallsbericht nachträglich verändert wurde.',
      'Das verwendete Kamerafoto entstand tatsächlich um 20:32 Uhr – nach der Alarmmeldung und nachdem Quinn das Geschenkarchiv bereits verlassen hatte.',
      'Der Änderungsverlauf belegt, dass die ursprüngliche Aussage über das Verlassen des Archivs gezielt entfernt wurde.',
      'Die letzte durch das automatische Zugangssystem dokumentierte Bewegung von Quinn fand im Geschenkarchiv statt.',
      'Die Manipulation ist damit nachgewiesen. Der Bearbeiter wurde unter der Kennung W-17 geführt.',
      'Wer verbirgt sich hinter dieser Kennung? Und warum wurde der Bericht verändert?',
      'Die Ermittlungen werden fortgesetzt.',
    ],
    resultLabel: 'Belegter letzter Aufenthaltsort',
    reference: 'Offene Spur gesichert: Bearbeiterkennung W-17',
  },
};
