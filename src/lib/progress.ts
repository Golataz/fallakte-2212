/**
 * Spielfortschritt – Datenmodell und Speicher.
 *
 * Die App spricht nur mit dem `ProgressStore`-Interface. Heute steckt dahinter
 * localStorage; später kann ein Store eingesetzt werden, der denselben Zustand
 * mit einem Server synchronisiert (load/save sind dafür bereits asynchron, und
 * `mergeProgress` führt zwei Stände zusammen, ohne Fortschritt zu verlieren).
 */

export interface PuzzleProgress {
  /** Anzahl der bereits angeforderten Hinweise (immer der Reihe nach). */
  hintsRevealed: number;
  /** ISO-Zeitpunkt der Lösung, `null` solange ungelöst. */
  solvedAt: string | null;
  /** Anzahl abgeschlossener Vorstufen (z. B. Bildsortierung bei HNW-02). */
  stage: number;
  /** Zwischenstand einer Sortieraufgabe (IDs in der gewählten Reihenfolge). */
  arrangement: string[] | null;
  /** Ermitteltes Lösungswort – wird von späteren Beweismitteln benötigt. */
  result: string | null;
}

export interface ProgressState {
  version: 1;
  puzzles: Record<string, PuzzleProgress>;
  updatedAt: string | null;
}

export const EMPTY_PROGRESS: ProgressState = { version: 1, puzzles: {}, updatedAt: null };

export const EMPTY_PUZZLE: PuzzleProgress = {
  hintsRevealed: 0, solvedAt: null, stage: 0, arrangement: null, result: null,
};

export interface ProgressStore {
  load(): Promise<ProgressState>;
  save(state: ProgressState): Promise<void>;
  clear(): Promise<void>;
  /** Optional: sofort verfügbarer Stand (vermeidet Flackern beim Start). */
  loadSync?(): ProgressState;
}

const count = (v: unknown) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
};

/** Prüft gespeicherte Daten und verwirft alles, was nicht ins Modell passt. */
export function sanitizeProgress(raw: unknown): ProgressState {
  if (!raw || typeof raw !== 'object') return EMPTY_PROGRESS;
  const r = raw as Partial<ProgressState>;
  if (r.version !== 1 || !r.puzzles || typeof r.puzzles !== 'object') return EMPTY_PROGRESS;

  const puzzles: Record<string, PuzzleProgress> = {};
  for (const [id, p] of Object.entries(r.puzzles)) {
    if (!p || typeof p !== 'object') continue;
    const q = p as Partial<PuzzleProgress>;
    puzzles[id] = {
      hintsRevealed: count(q.hintsRevealed),
      solvedAt: typeof q.solvedAt === 'string' ? q.solvedAt : null,
      stage: count(q.stage),
      arrangement: Array.isArray(q.arrangement) && q.arrangement.every((x) => typeof x === 'string')
        ? q.arrangement : null,
      result: typeof q.result === 'string' ? q.result : null,
    };
  }
  return { version: 1, puzzles, updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : null };
}

/** Führt zwei Stände zusammen: Fortschritt geht nie verloren (für spätere Synchronisierung). */
export function mergeProgress(a: ProgressState, b: ProgressState): ProgressState {
  const puzzles: Record<string, PuzzleProgress> = { ...a.puzzles };
  for (const [id, pb] of Object.entries(b.puzzles)) {
    const pa = puzzles[id] ?? EMPTY_PUZZLE;
    const solved = [pa.solvedAt, pb.solvedAt].filter((s): s is string => !!s).sort();
    puzzles[id] = {
      hintsRevealed: Math.max(pa.hintsRevealed, pb.hintsRevealed),
      solvedAt: solved[0] ?? null,
      stage: Math.max(pa.stage, pb.stage),
      arrangement: pa.arrangement ?? pb.arrangement,
      result: pa.result ?? pb.result,
    };
  }
  const updated = [a.updatedAt, b.updatedAt].filter((s): s is string => !!s).sort();
  return { version: 1, puzzles, updatedAt: updated.at(-1) ?? null };
}

export function createLocalStore(key: string): ProgressStore {
  const read = (): ProgressState => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? sanitizeProgress(JSON.parse(raw)) : EMPTY_PROGRESS;
    } catch {
      return EMPTY_PROGRESS;
    }
  };
  return {
    loadSync: read,
    load: async () => read(),
    save: async (state) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(state));
      } catch {
        /* Speicher voll oder gesperrt (z. B. privater Modus) – Spiel läuft trotzdem weiter. */
      }
    },
    clear: async () => {
      try { window.localStorage.removeItem(key); } catch { /* ignorieren */ }
    },
  };
}
