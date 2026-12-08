/**
 * Abschluss der Passwort-Wiederherstellung: Die drei Lösungswörter werden
 * zusammengeführt, daraus ergibt sich das Zugangspasswort.
 *
 * Geprüft wird gegen `ACCESS_PASSWORD_HASH` (case.ts) – dasselbe Passwort
 * öffnet später auch die Anmeldung. Die Prüfung läuft im Browser und ist
 * nicht manipulationssicher.
 */

/** Fortschritts-ID des wiederhergestellten Zugangs (im selben Speicher wie die Rätsel). */
export const ACCESS_ID = 'zugang';

export const FINAL_STEP = {
  label: 'Abschluss der Sicherheitsprüfung',
  resultsLabel: 'Ermittelte Antworten',
  messageLabel: 'Letzte Nachricht aus der Fallakte',
  message: [
    'Drei Antworten wurden gefunden. Doch keine davon ist der gesuchte Zugang.',
    'Eine Spur wird verfolgt. Eine Reise wird angetreten. Ein Ziel wird gesucht.',
    'Doch wie nennt man das Ganze, wenn all diese Dinge zusammenkommen?',
    'Gesucht ist nicht der Weg, nicht die Reise und nicht das Ziel. Gesucht ist das, was daraus entsteht.',
  ],
  hints: [
    'Denke nicht an die einzelnen Wörter, sondern daran, was sie gemeinsam beschreiben.',
    'Man kann einer Spur folgen, eine Reise unternehmen und ein Ziel verfolgen – aber was erlebt man dabei?',
    'Es beginnt oft mit einer Spur, führt über eine Reise und ist voller Überraschungen.',
  ],
  answer: {
    label: 'Endgültiges Passwort',
    placeholder: 'Passwort eingeben ...',
    submit: 'Zugang wiederherstellen',
  },
  failure: {
    title: 'PASSWORT UNGÜLTIG.',
    text: 'Die Eingabe verbindet die ermittelten Antworten nicht. Zugang weiterhin gesperrt.',
  },
  success: {
    title: 'Zugang wiederhergestellt',
    subtitle: 'Sicherheitsprüfung abgeschlossen',
    body: [
      'Die Identität der Ermittlerin wurde bestätigt. Das Passwort ist ab sofort hinterlegt.',
      'Die Wiederherstellung ist beendet. Das Untersuchungssystem steht bereit.',
    ],
  },
  enter: 'Untersuchungssystem betreten',
} as const;
