import { useState } from 'react';
import type { PhotoSeriesContent, ScenePhoto } from '../../puzzles/hnw02';
import { SceneSketch } from './SceneSketch';
import './EvidencePhoto.css';

interface Props {
  photo: ScenePhoto;
  series: PhotoSeriesContent;
  variant?: 'thumb' | 'full';
}

/** Fotografie (oder Skizze) mit eingeblendeten Spurenmarkierungen. */
export function EvidencePhoto({ photo, series, variant = 'full' }: Props) {
  const [missing, setMissing] = useState(false);
  const src = `${series.assetBase}${photo.file}.${series.imageExtension}`;

  return (
    <div className={`ephoto ephoto--${variant}`}>
      {missing ? (
        <SceneSketch photo={photo} series={series} />
      ) : (
        <img
          src={src}
          alt={`Aufnahme ${photo.id}`}
          className="ephoto__img"
          draggable={false}
          loading="lazy"
          onError={() => setMissing(true)}
        />
      )}
      <div className="ephoto__markers" aria-hidden>
        {series.zones.map((z) => (
          <span key={z.id} className="ephoto__marker mono" style={{ left: `${z.x}%`, top: `${z.y}%` }}>
            {z.letter}
          </span>
        ))}
      </div>
      <span className="ephoto__id mono" aria-hidden>{photo.id}</span>
    </div>
  );
}
