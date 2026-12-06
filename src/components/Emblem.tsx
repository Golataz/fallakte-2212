/** Siegel des Central Investigation System. */
export function Emblem({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className="emblem">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.55" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="currentColor" strokeWidth="2.4"
        strokeDasharray="0.6 3.3" opacity="0.5" />
      <path d="M32 14 L46 21 V33 C46 42 39.5 47.5 32 50 C24.5 47.5 18 42 18 33 V21 Z"
        fill="none" stroke="currentColor" strokeWidth="1.3" />
      <text x="32" y="37" textAnchor="middle" fontFamily="IBM Plex Mono, monospace"
        fontSize="10" fontWeight="500" letterSpacing="1" fill="currentColor">CIS</text>
    </svg>
  );
}
