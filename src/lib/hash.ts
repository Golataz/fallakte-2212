/** SHA-256 als Hex-String. Lösungen werden nur als Hash gespeichert, nie im Klartext. */
export async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Normalisiert Eingaben: Leerraum am Rand weg, Kleinschreibung. */
export const normalize = (s: string) => s.trim().toLowerCase();

export async function matchesHash(input: string, hash: string | null): Promise<boolean> {
  if (!hash) return false;
  return (await sha256(normalize(input))) === hash.toLowerCase();
}
