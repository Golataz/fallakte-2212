/**
 * Freigabe der Kapitel nach Datum (Ortszeit des Geräts, ab 00:00 Uhr).
 *
 * Hinweis: Die Sperre läuft im Browser und richtet sich nach der Geräteuhr –
 * sie ist nicht manipulationssicher. Später kann sie serverseitig erfolgen.
 *
 * Test-Hilfe: `?vorschau` in der Adresse hebt die Datumssperren in diesem
 * Browser auf, `?vorschau=aus` stellt sie wieder her.
 */
const PREVIEW_KEY = 'fallakte-2212:vorschau';

export function consumePreviewParam() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('vorschau')) return;
  try {
    if (url.searchParams.get('vorschau') === 'aus') window.localStorage.removeItem(PREVIEW_KEY);
    else window.localStorage.setItem(PREVIEW_KEY, '1');
  } catch { /* Speicher gesperrt – Vorschau bleibt aus. */ }
  url.searchParams.delete('vorschau');
  window.history.replaceState(null, '', url.pathname + url.search + url.hash);
}

export function isPreview(): boolean {
  try { return window.localStorage.getItem(PREVIEW_KEY) === '1'; } catch { return false; }
}

/** Datum im Format JJJJ-MM-TT erreicht (oder Vorschau aktiv)? */
export function isReleased(date: string, now: Date = new Date()): boolean {
  if (isPreview()) return true;
  const [y, m, d] = date.split('-').map(Number);
  return now.getTime() >= new Date(y, m - 1, d).getTime();
}
