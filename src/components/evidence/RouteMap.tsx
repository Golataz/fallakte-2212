import type { KeyboardEvent } from 'react';
import type { RouteMapContent, RouteStation } from '../../puzzles/hnw03';
import { RouteGlyph } from './RouteGlyph';
import './RouteMap.css';

interface Props {
  map: RouteMapContent;
  /** Gewählte bzw. bestätigte Route (Stations-IDs in Reihenfolge). */
  route: string[];
  confirmed?: boolean;
  /** Ohne Handler ist die Karte nur zum Ansehen. */
  onSelect?: (id: string) => void;
  isSelectable?: (id: string) => boolean;
}

const SYMBOL_LABEL: Record<string, string> = {
  kompass: 'Kompassrose', anker: 'Anker', laterne: 'Laterne', stern: 'Stern', mond: 'Mond',
};

export const stationLabel = (s: RouteStation) =>
  `${s.name}, Symbol ${SYMBOL_LABEL[s.symbol]}, Zahl ${s.number}, Buchstabe ${s.letter}`;

/** Handgezeichnete Karte mit Stationen, Wegen und Fährverbindungen. */
export function RouteMap({ map, route, confirmed = false, onSelect, isSelectable }: Props) {
  const byId = new Map(map.stations.map((s) => [s.id, s]));
  const inRoute = (a: string, b: string) => {
    for (let i = 0; i < route.length - 1; i++) {
      if ((route[i] === a && route[i + 1] === b) || (route[i] === b && route[i + 1] === a)) return true;
    }
    return false;
  };
  const insc = byId.get(map.inscription.station)!;

  const onKey = (e: KeyboardEvent<SVGGElement>, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(id);
    }
  };

  return (
    <svg viewBox="0 0 1000 700" className={`rmap${confirmed ? ' rmap--confirmed' : ''}`}
      role={onSelect ? 'group' : 'img'} aria-label="Karte mit Stationen und Wegen">
      {/* Fluss */}
      <path className="rmap__river-edge" d="M505,-10 C470,110 545,210 505,330 S455,560 515,640" />
      <path className="rmap__river" d="M505,-10 C470,110 545,210 505,330 S455,560 515,640" />
      <text className="rmap__river-label" x="0" y="0" transform="translate(528 470) rotate(-78)">Fluss</text>

      {/* Wege */}
      {map.edges.map((e) => {
        const a = byId.get(e.from)!;
        const b = byId.get(e.to)!;
        const active = inRoute(e.from, e.to);
        return (
          <line key={`${e.from}-${e.to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            className={`rmap__edge rmap__edge--${e.kind}${active ? ' rmap__edge--route' : ''}`} />
        );
      })}

      {/* Markierung der Inschrift */}
      <g className="rmap__insc-mark" transform={`translate(${insc.x + 48} ${insc.y + 6})`} aria-hidden>
        <circle r="10" />
        <text y="4.5">i</text>
      </g>

      {/* Stationen */}
      {map.stations.map((s) => {
        const pos = route.indexOf(s.id);
        const selectable = onSelect ? (isSelectable?.(s.id) ?? true) : false;
        const cls = [
          'rmap__station',
          pos >= 0 && 'rmap__station--route',
          onSelect && !selectable && pos < 0 && 'rmap__station--muted',
          onSelect && 'rmap__station--interactive',
        ].filter(Boolean).join(' ');
        return (
          <g key={s.id} className={cls} transform={`translate(${s.x} ${s.y})`}
            data-station={s.id}
            {...(onSelect ? {
              role: 'button',
              tabIndex: 0,
              'aria-label': `${stationLabel(s)}${pos >= 0 ? `, Station ${pos + 1} der Route` : ''}`,
              'aria-disabled': !selectable || undefined,
              onClick: () => onSelect(s.id),
              onKeyDown: (e: KeyboardEvent<SVGGElement>) => onKey(e, s.id),
            } : {})}>
            <circle className="rmap__hit" r="44" />
            <circle className="rmap__disc" r="27" />
            <g className="rmap__glyph"><RouteGlyph symbol={s.symbol} /></g>
            <g className="rmap__num" transform="translate(27 -27)">
              <rect x="-12" y="-12" width="24" height="24" />
              <text y="6">{s.number}</text>
            </g>
            <g className="rmap__letter" transform="translate(-27 -27)">
              <circle r="12.5" />
              <text y="5.5">{s.letter}</text>
            </g>
            <text className="rmap__name" y="52">{s.name}</text>
            {pos >= 0 && (
              <g className="rmap__order" transform="translate(-27 27)">
                <circle r="11" />
                <text y="4.5">{pos + 1}</text>
              </g>
            )}
          </g>
        );
      })}

      {/* Inschrift */}
      <g className="rmap__cartouche" transform="translate(120 618)">
        <rect width="760" height="66" />
        <text className="rmap__cartouche-label" x="20" y="24">ⓘ Inschrift am {insc.name}</text>
        <text className="rmap__cartouche-text" x="20" y="50">„{map.inscription.text}“</text>
      </g>
    </svg>
  );
}
