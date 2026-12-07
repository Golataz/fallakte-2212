import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  EMPTY_PROGRESS, EMPTY_PUZZLE, createLocalStore,
  type ProgressState, type ProgressStore, type PuzzleProgress,
} from '../lib/progress';

/** Standard-Speicher. Für geräteübergreifenden Fortschritt hier einen anderen Store einsetzen. */
export const defaultProgressStore = createLocalStore('fallakte-2212:progress');

interface ProgressContextValue {
  state: ProgressState;
  revealHint: (puzzleId: string, maxHints: number) => void;
  markSolved: (puzzleId: string) => void;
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
  const markSolved = useCallback((id: string) => {
    setState((s) => updatePuzzle(s, id, (p) => (p.solvedAt ? p : { ...p, solvedAt: now() })));
  }, []);

  const value = useMemo(() => ({ state, revealHint, markSolved }), [state, revealHint, markSolved]);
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

/** Fortschritt und Aktionen für ein einzelnes Rätsel. */
export function usePuzzleProgress(puzzleId: string, maxHints: number) {
  const { state, revealHint, markSolved } = useProgressContext();
  const p = state.puzzles[puzzleId] ?? EMPTY_PUZZLE;
  return {
    hintsRevealed: Math.min(p.hintsRevealed, maxHints),
    solved: !!p.solvedAt,
    solvedAt: p.solvedAt,
    revealHint: () => revealHint(puzzleId, maxHints),
    markSolved: () => markSolved(puzzleId),
  };
}

/**
 * Test-Hilfe: `?reset` in der Adresse löscht den gespeicherten Fortschritt
 * und entfernt den Parameter wieder aus der Adresse.
 */
export function consumeResetParam(store: ProgressStore = defaultProgressStore) {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('reset')) return;
  void store.clear();
  url.searchParams.delete('reset');
  window.history.replaceState(null, '', url.pathname + url.search + url.hash);
}
