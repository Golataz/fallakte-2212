import type { PuzzleDefinition } from './types';

/* ==========================================================
   HNW-01 · Übertragungsprotokoll
   ========================================================== */

export type TransmissionStatus = 'BESTÄTIGT' | 'ABGEBROCHEN' | 'ABGELEHNT';

export interface TransmissionEntry {
  id: string;
  file: string;
  channel: string;
  ended: string;
  status: TransmissionStatus;
}

export interface TransmissionLogContent {
  code: string;
  title: string;
  status: string;
  source: string;
  intro: string[];
  noticeLabel: string;
  notice: string;
  entries: TransmissionEntry[];
}

export const HNW01_LOG: TransmissionLogContent = {
  code: 'HNW-01',
  title: 'Übertragungsprotokoll',
  status: 'BESCHÄDIGT',
  source: 'ARCHIVSERVER 03 · PROTOKOLL 7A-2212',
  intro: [
    'Mehrere Datenübertragungen wurden aus dem ursprünglichen Archiv entfernt.',
    'Die verbliebenen Protokolleinträge wurden automatisch gesichert. Eine vollständige Wiederherstellung ist nicht möglich.',
  ],
  noticeLabel: 'Systemvermerk',
  notice:
    'Der Zeitpunkt des Eingangs ist bedeutungslos. Entscheidend ist, wann eine Verbindung endgültig beendet wurde. Nicht jede Übertragung wurde bestätigt.',
  // Ursprüngliche Reihenfolge – nicht sortieren.
  entries: [
    { id: 'T-04', file: 'SONNE', channel: '01', ended: '09:27', status: 'BESTÄTIGT' },
    { id: 'T-01', file: 'FENSTER', channel: '02', ended: '09:22', status: 'ABGEBROCHEN' },
    { id: 'T-06', file: 'APFEL', channel: '02', ended: '09:31', status: 'BESTÄTIGT' },
    { id: 'T-02', file: 'BRIEF', channel: '02', ended: '09:44', status: 'BESTÄTIGT' },
    { id: 'T-05', file: 'MAUS', channel: '03', ended: '09:36', status: 'BESTÄTIGT' },
    { id: 'T-03', file: 'KARTE', channel: '01', ended: '09:19', status: 'ABGELEHNT' },
  ],
};

export const HNW01: PuzzleDefinition = {
  id: 'hnw-01',
  code: 'HNW-01',
  title: 'Übertragungsprotokoll',
  instruction: 'Rekonstruieren Sie die ursprüngliche Nachricht anhand der verbliebenen Protokolleinträge.',
  hints: [
    'Nicht alle Einträge im Protokoll sind für die Wiederherstellung relevant. Achten Sie auf die Statusmeldungen.',
    'Sortieren Sie die bestätigten Übertragungen nach dem Zeitpunkt, an dem sie beendet wurden. Die Kanalnummer ist ebenfalls wichtig.',
    'Nehmen Sie aus jeder Datei den Buchstaben an der Position, die durch die Kanalnummer angegeben wird.',
  ],
  answer: {
    label: 'Rekonstruierte Nachricht',
    placeholder: 'Nachricht eingeben ...',
    submit: 'Prüfen',
  },
  solution: 'SPUR',
  failure: {
    title: 'REKONSTRUKTION FEHLGESCHLAGEN.',
    text: 'Die übermittelten Daten stimmen nicht mit dem Archivprotokoll überein.',
  },
  success: {
    title: 'Beweismittel rekonstruiert',
    subtitle: 'HNW-01 – Abgeschlossen',
    body: [
      'Die Übertragung konnte teilweise wiederhergestellt werden.',
      'Ein weiterer Datensatz wurde identifiziert. Der Zugriff darauf ist jedoch noch gesperrt.',
    ],
    reference: 'Verweis: HNW-02 · Weitere Analyse erforderlich',
  },
};
