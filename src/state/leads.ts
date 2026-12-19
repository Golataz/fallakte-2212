import { LEADS, type Lead } from '../data/chapter1';
import { useProgressState } from './ProgressContext';

/** Gesicherte offene Spuren (z. B. W-17) – für spätere Kapitel abrufbar. */
export function useOpenLeads(): Lead[] {
  const { puzzles } = useProgressState();
  return LEADS.filter((l) => !!puzzles[l.source]?.solvedAt);
}

/** Prüft, ob eine bestimmte Spur bereits gesichert ist. */
export function useHasLead(id: string): boolean {
  return useOpenLeads().some((l) => l.id === id);
}
