import { LEADS, type Lead } from '../data/chapter1';
import { CHAPTER2_LEADS } from '../data/chapter2';
import { INTERLUDE_LEADS } from '../data/interludes';
import { useProgressState } from './ProgressContext';

const ALL_LEADS = [...LEADS, ...CHAPTER2_LEADS, ...INTERLUDE_LEADS];

/** Gesicherte offene Spuren (z. B. W-17) im jeweils neuesten Stand – für spätere Kapitel abrufbar. */
export function useOpenLeads(): Lead[] {
  const { puzzles } = useProgressState();
  const solved = (id: string) => !!puzzles[id]?.solvedAt;
  return ALL_LEADS.filter((l) => solved(l.source)).map((l) =>
    l.update && solved(l.update.source)
      ? { ...l, label: l.update.label ?? l.label, detail: l.update.detail, sourceCode: l.update.sourceCode }
      : l,
  );
}

/** Prüft, ob eine bestimmte Spur bereits gesichert ist. */
export function useHasLead(id: string): boolean {
  return useOpenLeads().some((l) => l.id === id);
}
