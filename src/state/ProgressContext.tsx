import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  EMPTY_PROGRESS, EMPTY_PUZZLE, createLocalStore,
  type ProgressState, type ProgressStore, type PuzzleProgress,
} from '../lib/progress';
import { canonicalSolution } from '../puzzles/verify';

/** Standard-Speicher. Für geräteübergreifenden Fortschritt hier einen anderen Store einsetzen. */
export const defaultProgressStore = createLocalStore('fallakte-2212:progress');

interface ProgressContextValue {
  state: ProgressState;
  revealHint: (puzzleId: string, maxHints: number) => void;
  markSolved: (puzzleId: string, result?: string) => void;
  completeStage: (puzzleId: string, stage: number) => void;
  setArrangement: (puzzleId: string, ids: string[]) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const now = () => new Date().toISOString();

function updatePuzzle(
  state: ProgressState,
  id: string,
  fn: (p: PuzzleProgress) => PuzzleProgress,
): ProgressState {
  const prev = state.puzzles[id] ?? EMPTY_PUZZLE;
  const next = fn(prev);
  if (next === prev) return state;
  return { ...state, puzzles: { ...state.puzzles, [id]: next }, updatedAt: now() };
}

export function ProgressProvider({
  store = defaultProgressStore,
  children,
}: { store?: ProgressStore; children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => store.loadSync?.() ?? EMPTY_PROGRESS);
  const loaded = useRef(!!store.loadSync);

  // Asynchrone Stores (z. B. Server) nachladen.
  useEffect(() => {
    if (loaded.current) return;
    let alive = true;
    store.load().then((s) => {
      if (alive) { loaded.current = true; setState(s); }
    });
    return () => { alive = false; };
  }, [store]);

  // Jede Änderung speichern (erst nach dem Laden, damit nichts überschrieben wird).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (loaded.current) void store.save(state);
  }, [state, store]);

  const revealHint = useCallback((id: string, max: number) => {
    setState((s) => updatePuzzle(s, id, (p) =>
      p.solvedAt || p.hintsRevealed >= max ? p : { ...p, hintsRevealed: p.hintsRevealed + 1 }));
  }, []);

  // Idempotent: ein gelöstes Rätsel bleibt gelöst, der erste Zeitpunkt zählt.
  const markSolved = useCallback((id: string, result?: string) => {
    setState((s) => updatePuzzle(s, id, (p) =>
      (p.solvedAt ? p : { ...p, solvedAt: now(), result: result ?? p.result })));
  }, []);

  const completeStage = useCallback((id: string, stage: number) => {
    setState((s) => updatePuzzle(s, id, (p) => (p.stage >= stage ? p : { ...p, stage })));
  }, []);

  const setArrangement = useCallback((id: string, ids: string[]) => {
    setState((s) => updatePuzzle(s, id, (p) =>
      (p.arrangement && p.arrangement.join('|') === ids.join('|') ? p : { ...p, arrangement: [...ids] })));
  }, []);

  const value = useMemo(
    () => ({ state, revealHint, markSolved, completeStage, setArrangement }),
    [state, revealHint, markSolved, completeStage, setArrangement],
  );
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

function useProgressContext() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress muss innerhalb von <ProgressProvider> verwendet werden.');
  return ctx;
}

export function useProgressState() {
  return useProgressContext().state;
}

/**
 * Lösungswort eines bereits gelösten Beweismittels (z. B. HNW-02 für HNW-03).
 * Stände von vor der Einführung von `result` greifen auf die bekannte Lösung zurück.
 */
export function usePuzzleResult(puzzleId: string): string | null {
  const p = useProgressContext().state.puzzles[puzzleId];
  if (!p?.solvedAt) return null;
  return p.result ?? canonicalSolution(puzzleId) ?? null;
}

/** Fortschritt und Aktionen für ein einzelnes Rätsel. */
export function usePuzzleProgress(puzzleId: string, maxHints: number) {
  const { state, revealHint, markSolved, completeStage, setArrangement } = useProgressContext();
  const p = state.puzzles[puzzleId] ?? EMPTY_PUZZLE;
  return {
    hintsRevealed: Math.min(p.hintsRevealed, maxHints),
    solved: !!p.solvedAt,
    solvedAt: p.solvedAt,
    stage: p.stage,
    arrangement: p.arrangement,
    result: p.result,
    revealHint: () => revealHint(puzzleId, maxHints),
    markSolved: (result?: string) => markSolved(puzzleId, result),
    completeStage: (stage: number) => completeStage(puzzleId, stage),
    setArrangement: (ids: string[]) => setArrangement(puzzleId, ids),
  };
}

/**
 * Test-Hilfe: `?reset` in der Adresse löscht den gespeicherten Fortschritt
 * und entfernt den Parameter wieder aus der Adresse.
 * `?reset=kapitel-1` setzt nur die Rätsel von Kapitel I zurück (Ids „k1-…“), `?reset=kapitel-2` die von Kapitel II,
 * `?reset=nachtraege` die Nachträge.
 */
const RESET_SCOPES: Record<string, string> = { 'kapitel-1': 'k1-', 'kapitel-2': 'k2-', nachtraege: 'nt-' };

export function consumeResetParam(store: ProgressStore = defaultProgressStore) {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('reset')) return;
  const prefix = RESET_SCOPES[url.searchParams.get('reset') ?? ''];
  if (prefix && store.loadSync) {
    const state = store.loadSync();
    const puzzles = Object.fromEntries(Object.entries(state.puzzles).filter(([id]) => !id.startsWith(prefix)));
    void store.save({ ...state, puzzles, updatedAt: new Date().toISOString() });
  } else {
    void store.clear();
  }
  url.searchParams.delete('reset');
  window.history.replaceState(null, '', url.pathname + url.search + url.hash);
}
