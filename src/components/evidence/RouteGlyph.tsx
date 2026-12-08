import type { RouteSymbol } from '../../puzzles/hnw03';

const star = (outer: number, inner: number, points = 5) =>
  Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (-90 + i * (180 / points)) * (Math.PI / 180);
    return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
  }).join(' ');

const STAR = star(11, 4.6);

/** Kartensymbol, zentriert um (0,0), ca. 24 × 24 Einheiten. Farbe über `currentColor`. */
export function RouteGlyph({ symbol }: { symbol: RouteSymbol }) {
  switch (symbol) {
    case 'kompass':
      return (
        <g>
          <circle r="11" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <polygon points="0,-13 2.6,-2.6 13,0 2.6,2.6 0,13 -2.6,2.6 -13,0 -2.6,-2.6" fill="currentColor" />
          <circle r="1.6" fill="var(--c-paper)" />
        </g>
      );
    case 'anker':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cy="-8" r="2.8" />
          <path d="M0,-5.2 V10" />
          <path d="M-5.5,-1.5 H5.5" />
          <path d="M-9,3 Q-8,10.5 0,10 Q8,10.5 9,3" />
          <path d="M-9,3 l-1.6,2.6 M9,3 l1.6,2.6" />
        </g>
      );
    case 'laterne':
      return (
        <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M-3.2,-11 Q0,-14.5 3.2,-11" fill="none" />
          <path d="M-6,-8 L-4,-11 H4 L6,-8 Z" fill="currentColor" />
          <rect x="-4.6" y="-8" width="9.2" height="13.5" fill="none" />
          <ellipse cy="-0.8" rx="1.9" ry="3.3" fill="currentColor" stroke="none" />
          <rect x="-6" y="5.5" width="12" height="3.2" fill="currentColor" />
        </g>
      );
    case 'stern':
      return <polygon points={STAR} fill="currentColor" />;
    case 'mond':
      return <path d="M4,-10.5 A11,11 0 1 0 4,10.5 A8.5,8.5 0 1 1 4,-10.5 Z" fill="currentColor" />;
  }
}
