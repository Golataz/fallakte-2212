import { useCallback, useEffect, useState } from 'react';

/** Alle Ansichten des Portals. Neue Ansichten hier ergänzen. */
export type ViewId = 'login' | 'recovery' | 'system' | 'kapitel-1' | 'kapitel-2' | 'nachtraege';

const VIEWS: ViewId[] = ['login', 'recovery', 'system', 'kapitel-1', 'kapitel-2', 'nachtraege'];

function readHash(): ViewId {
  const h = window.location.hash.replace(/^#\/?/, '') as ViewId;
  return VIEWS.includes(h) ? h : 'login';
}

/**
 * Minimale Hash-Navigation (#/login, #/recovery): kein Router nötig,
 * Zurück-Taste funktioniert, läuft auf jedem statischen Hosting.
 */
export function useView() {
  const [view, setView] = useState<ViewId>(readHash);

  useEffect(() => {
    const onHash = () => setView(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = useCallback((next: ViewId) => {
    window.location.hash = `/${next}`;
    window.scrollTo({ top: 0 });
  }, []);

  return { view, go };
}
