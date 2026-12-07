/** Gemeinsame Struktur aller Rätsel. Rätselspezifische Inhalte (Dokumente) liegen daneben. */
export interface PuzzleDefinition {
  id: string;
  /** Aktenzeichen des Beweismittels, z. B. „HNW-01“. */
  code: string;
  title: string;
  /** Arbeitsauftrag für die Lösungseingabe. */
  instruction: string;
  /** Beschriftung über dem Arbeitsauftrag (Standard: „Auftrag“). */
  instructionLabel?: string;
  /** Aufeinander aufbauende Hinweise, werden der Reihe nach angefordert. */
  hints: string[];
  answer: {
    label: string;
    placeholder: string;
    submit: string;
  };
  /**
   * Lösung im Klartext. Die Prüfung läuft im Browser und ist damit NICHT
   * manipulationssicher – es ist ein privates Spiel. Später kann `verify.ts`
   * auf eine serverseitige Prüfung umgestellt werden.
   */
  solution: string;
  failure: { title: string; text: string };
  success: {
    title: string;
    subtitle: string;
    body: string[];
    reference?: string;
    /** Wenn gesetzt, wird das ermittelte Lösungswort mit dieser Beschriftung angezeigt. */
    resultLabel?: string;
  };
}
