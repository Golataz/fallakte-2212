import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { PhotoSeriesContent } from '../../puzzles/hnw02';
import { EvidencePhoto } from './EvidencePhoto';
import './PhotoLightbox.css';

interface Props {
  series: PhotoSeriesContent;
  ids: string[];
  index: number;
  /** z. B. „Position 3 von 6“ oder „Aufnahme 3 · chronologisch“. */
  caption: (index: number) => string;
  onNavigate: (index: number) => void;
  onClose: () => void;
}

/** Vergrößerte Ansicht einer Aufnahme mit Blättern (Pfeiltasten) und Schließen (Esc). */
export function PhotoLightbox({ series, ids, index, caption, onNavigate, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = series.photos.find((p) => p.id === ids[index])!;
  const last = ids.length - 1;

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && index > 0) onNavigate(index - 1);
      if (e.key === 'ArrowRight' && index < last) onNavigate(index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, last, onClose, onNavigate]);

  // Portal an <body>: animierte Vorfahren würden `position: fixed` sonst einschränken.
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Aufnahme ${photo.id}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <figure className="lightbox__frame">
        <header className="lightbox__bar mono">
          <span className="lightbox__id">{photo.id}</span>
          <span className="lightbox__caption">{caption(index)}</span>
          <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose}>
            Schließen <span aria-hidden>×</span>
          </button>
        </header>
        <EvidencePhoto key={photo.id} photo={photo} series={series} variant="full" />
        <footer className="lightbox__nav mono">
          <button type="button" onClick={() => onNavigate(index - 1)} disabled={index === 0}>
            <span aria-hidden>←</span> Vorherige
          </button>
          <span className="lightbox__count">{index + 1} / {ids.length}</span>
          <button type="button" onClick={() => onNavigate(index + 1)} disabled={index === last}>
            Nächste <span aria-hidden>→</span>
          </button>
        </footer>
      </figure>
    </div>,
    document.body,
  );
}
