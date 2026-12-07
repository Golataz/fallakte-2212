import type { PhotoSeriesContent, ScenePhoto, SceneObjectId, ZoneId } from '../../puzzles/hnw02';

interface Props {
  photo: ScenePhoto;
  series: PhotoSeriesContent;
}

const LINE = 'rgba(196,165,109,0.45)';
const FAINT = 'rgba(196,165,109,0.2)';

/**
 * Schematische Rekonstruktion eines Raumzustands. Wird angezeigt, solange
 * die zugehörige Fotografie noch nicht im Asset-Ordner liegt.
 */
export function SceneSketch({ photo, series }: Props) {
  const byZone = new Map<ZoneId, SceneObjectId[]>();
  for (const obj of series.objects) {
    const zone = photo.placements[obj.id].zone;
    byZone.set(zone, [...(byZone.get(zone) ?? []), obj.id]);
  }
  const spilled = Object.values(photo.placements).some((p) => p.note);

  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="sketch" role="img"
      aria-label={`Schematische Rekonstruktion der Aufnahme ${photo.id}`}>
      <rect width="400" height="300" fill="#0f141b" />
      <rect width="400" height="168" fill="#131a24" />
      <line x1="0" y1="168" x2="400" y2="168" stroke={LINE} />
      {/* Fenster + Fensterbank */}
      <rect x="14" y="26" width="48" height="86" fill="#18222f" stroke={LINE} />
      <line x1="38" y1="26" x2="38" y2="112" stroke={FAINT} />
      <line x1="14" y1="66" x2="62" y2="66" stroke={FAINT} />
      <rect x="6" y="112" width="64" height="7" fill="none" stroke={LINE} />
      {/* Sessel */}
      <rect x="84" y="126" width="58" height="40" rx="7" fill="none" stroke={LINE} />
      <rect x="78" y="160" width="70" height="22" rx="4" fill="none" stroke={LINE} />
      <line x1="84" y1="182" x2="84" y2="194" stroke={LINE} />
      <line x1="142" y1="182" x2="142" y2="194" stroke={LINE} />
      {/* Regal */}
      <rect x="176" y="40" width="72" height="128" fill="none" stroke={LINE} />
      <line x1="176" y1="76" x2="248" y2="76" stroke={LINE} />
      <line x1="176" y1="144" x2="248" y2="144" stroke={LINE} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={182 + i * 7} y={60 - (i % 2) * 3} width="5" height={16 + (i % 2) * 3} fill="none" stroke={FAINT} />
      ))}
      {/* Schreibtisch */}
      <rect x="262" y="138" width="112" height="6" fill="none" stroke={LINE} />
      <line x1="267" y1="144" x2="267" y2="250" stroke={LINE} />
      <line x1="369" y1="144" x2="369" y2="250" stroke={LINE} />
      {/* Teppich */}
      <ellipse cx="200" cy="234" rx="66" ry="17" fill="none" stroke={LINE} strokeDasharray="3 3" />
      {/* Pfütze */}
      {spilled && <ellipse cx="320" cy="236" rx="40" ry="8" fill="rgba(93,143,201,0.35)" stroke="rgba(93,143,201,0.7)" />}

      {series.zones.map((zone) => {
        const items = byZone.get(zone.id) ?? [];
        const ax = zone.x * 4;
        const ay = zone.y * 3 + 11;
        return items.map((id, i) => {
          const obj = series.objects.find((o) => o.id === id)!;
          const note = photo.placements[id].note;
          const text = note ? `${obj.short} · ${note.toUpperCase()}` : obj.short;
          const w = text.length * 5.4 + 14;
          const y = ay + i * 13;
          return (
            <g key={id}>
              <rect x={ax - w / 2} y={y} width={w} height="11" rx="1.5" fill="#0b0e13" stroke="rgba(196,165,109,0.35)" />
              <circle cx={ax - w / 2 + 6} cy={y + 5.5} r="2.3" fill={obj.color} />
              <text x={ax - w / 2 + 11} y={y + 8} fontFamily="IBM Plex Mono, monospace" fontSize="7.5"
                letterSpacing="0.4" fill="#dcd8cf">{text}</text>
            </g>
          );
        });
      })}

      <text x="392" y="294" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="7" letterSpacing="1" fill="rgba(196,165,109,0.55)">
        SCHEMA · BILDDATEI NICHT VERFÜGBAR
      </text>
    </svg>
  );
}
