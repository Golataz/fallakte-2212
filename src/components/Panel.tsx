import type { ReactNode } from 'react';
import './Panel.css';

interface Props {
  code?: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/** Technischer Rahmen mit Eckmarken, Kennung und Titel. */
export function Panel({ code, title, children, className = '' }: Props) {
  return (
    <section className={`panel ${className}`}>
      <span className="panel__corner panel__corner--tl" aria-hidden />
      <span className="panel__corner panel__corner--tr" aria-hidden />
      <span className="panel__corner panel__corner--bl" aria-hidden />
      <span className="panel__corner panel__corner--br" aria-hidden />
      <header className="panel__head">
        {code && <span className="panel__code mono">{code}</span>}
        <h2 className="panel__title mono">{title}</h2>
      </header>
      <div className="panel__body">{children}</div>
    </section>
  );
}
