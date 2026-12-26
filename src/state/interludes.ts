import { CHAPTER2_EVIDENCE } from '../data/chapter2';
import { useProgressState } from './ProgressContext';

/** Die Nachträge setzen Kapitel II voraus, weil sie dessen Ergebnisse verwenden. */
export function useInterludeAccess(): boolean {
  const { puzzles } = useProgressState();
  return ['zugang', ...CHAPTER2_EVIDENCE.map((s) => s.id)].every((id) => !!puzzles[id]?.solvedAt);
}
