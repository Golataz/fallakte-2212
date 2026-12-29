import { useEffect, useRef, useState } from 'react';
import { proofLabel } from '../../puzzles/k1bw01';
import type { CaseDocument, Claim, DocBlock } from '../../puzzles/k1bw01';
import { CASE } from '../../data/case';
import './CaseDossier.css';

interface Props {
  assignment: { code: string; title: string; task: string };
  documents: CaseDocument[];
  questions: string[];
  /** Angaben für Blöcke vom Typ „claims“ und welche davon schon widerlegt sind. */
  claims?: Claim[];
  refuted?: string[];
  solved: boolean;
  justSolved: boolean;
}

function Emblem() {
  return (
    <svg className="cdoc__emblem" viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="14.5" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <path d="M20 8.5 L22.6 16.4 L31 16.4 L24.2 21.3 L26.8 29.3 L20 24.4 L13.2 29.3 L15.8 21.3 L9 16.4 L17.4 16.4 Z"
        fill="currentColor" />
    </svg>
  );
}

interface ClaimState { claims: Claim[]; refuted: string[] }

function Block({ block, cs }: { block: DocBlock; cs: ClaimState }) {
  switch (block.type) {
    case 'fields':
      return (
        <dl className="cdoc__fields">
          {block.rows.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      );
    case 'para':
      return <p className={`cdoc__para${block.emphasis ? ' cdoc__para--em' : ''}`}>{block.text}</p>;
    case 'list':
      return <ul className="cdoc__list">{block.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case 'quote':
      return (
        <blockquote className="cdoc__quote">
          {block.lines.map((l, i) => (
            <p key={l}>{i === 0 && '„'}{l}{i === block.lines.length - 1 && '“'}</p>
          ))}
        </blockquote>
      );
    case 'table':
      return (
        <div className="cdoc__table-wrap">
          {block.label && <span className="cdoc__note-label">{block.label}</span>}
          <table className="cdoc__table">
            <thead><tr>{block.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {block.rows.map((r) => (
                <tr key={r.join('|')}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'note':
      return (
        <div className="cdoc__note">
          <span className="cdoc__note-label">{block.label}</span>
          <p>{block.text}</p>
        </div>
      );
    case 'code':
      return (
        <pre className="cdoc__code mono">{block.lines.join('\n')}</pre>
      );
    case 'claims':
      return (
        <ol className="cdoc__claims">
          {block.ids.map((id) => {
            const c = cs.claims.find((x) => x.id === id);
            if (!c) return null;
            const off = cs.refuted.includes(id);
            return (
              <li key={id} className={off ? 'cdoc__claim--refuted' : undefined}>
                <span className="cdoc__claim-no mono">{c.no}</span>
                <span className="cdoc__claim-text">{c.text}</span>
                {off && <span className="cdoc__claim-mark mono">Widerlegt · {proofLabel(c)}</span>}
              </li>
            );
          })}
        </ol>
      );
  }
}

function DocumentSheet({ doc, index, total, cs }: { doc: CaseDocument; index: number; total: number; cs: ClaimState }) {
  return (
    <article className={`cdoc cdoc--${doc.style}`} data-doc={doc.letter} aria-labelledby={`cdoc-${doc.letter}`}>
      <header className="cdoc__letterhead">
        <Emblem />
        <div className="cdoc__issuer">
          <span className="cdoc__issuer-name">{doc.issuer}</span>
          <span className="cdoc__issuer-sub mono">{doc.ref}</span>
        </div>
        <span className="cdoc__class mono">Vertraulich</span>
      </header>

      <div className="cdoc__meta mono">
        <span>Dokument {doc.letter}</span>
        <span>Akte {CASE.caseNumber} · Wiederaufnahme</span>
        <span>Blatt {index + 1}/{total}</span>
      </div>

      <h4 id={`cdoc-${doc.letter}`} className="cdoc__title">{doc.title}</h4>

      <div className="cdoc__body">
        {doc.blocks.map((b, i) => <Block key={i} block={b} cs={cs} />)}
      </div>

      <footer className="cdoc__foot mono">
        <span>Nur für den Dienstgebrauch</span>
        <span>{doc.ref}</span>
      </footer>

      <span className="cdoc__stamp mono" aria-hidden>{doc.stamp}</span>
    </article>
  );
}

/** Ermittlungsakte mit mehreren Unterlagen, die einzeln geöffnet werden. */
export function CaseDossier({ assignment, documents, questions, claims = [], refuted = [], solved, justSolved }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const sheetRef = useRef<HTMLDivElement>(null);

  const open = (i: number) => {
    setActive(i);
    setSeen((s) => new Set(s).add(documents[i].letter));
  };

  // Geöffnete Unterlage sichtbar machen (vor allem auf dem Smartphone).
  useEffect(() => {
    if (active === null) return;
    // Register im horizontalen Streifen (Smartphone) mitführen, ohne die Seite zu verschieben.
    const tab = document.querySelectorAll<HTMLElement>('.dossier__tab')[active];
    const strip = tab?.parentElement;
    if (tab && strip && strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: tab.offsetLeft - strip.offsetLeft - 8, behavior: 'smooth' });
    }
    sheetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [active]);

  const doc = active !== null ? documents[active] : null;

  return (
    <div className="dossier">
      <header className="dossier__head">
        <span className="dossier__label mono">Ermittlungsauftrag · {assignment.code}</span>
        <h3 className="dossier__title">{assignment.title}</h3>
        <p className="dossier__task">{assignment.task}</p>
        {solved && (
          <span className={`dossier__stamp mono${justSolved ? ' dossier__stamp--new' : ''}`} aria-hidden>
            Ausgewertet
          </span>
        )}
      </header>

      <section className="dossier__files" aria-label="Ermittlungsunterlagen">
        <div className="dossier__files-bar mono">
          <span>Ermittlungsunterlagen</span>
          <span>{seen.size}/{documents.length} gesichtet</span>
        </div>

        <div className="dossier__tabs">
          {documents.map((d, i) => (
            <button
              key={d.letter}
              type="button"
              className={`dossier__tab${active === i ? ' dossier__tab--active' : ''}${seen.has(d.letter) ? ' dossier__tab--seen' : ''}`}
              onClick={() => open(i)}
              aria-pressed={active === i}
              aria-controls="dossier-sheet"
            >
              <span className="dossier__tab-letter">{d.letter}</span>
              <span className="dossier__tab-text">
                <span className="dossier__tab-kind">{d.kind}</span>
                <span className="dossier__tab-ref mono">{d.ref}</span>
              </span>
              <span className="dossier__tab-mark mono" aria-hidden>{seen.has(d.letter) ? '✓' : ''}</span>
            </button>
          ))}
        </div>

        <div id="dossier-sheet" ref={sheetRef} className="dossier__sheet" aria-live="polite">
          {doc ? (
            <>
              <DocumentSheet key={doc.letter} doc={doc} index={active!} total={documents.length} cs={{ claims, refuted }} />
              <nav className="dossier__nav mono" aria-label="Unterlagen blättern">
                <button type="button" onClick={() => open(active! - 1)} disabled={active === 0}>
                  ‹ Dokument {active! > 0 ? documents[active! - 1].letter : ''}
                </button>
                <span>{doc.letter} · {active! + 1} von {documents.length}</span>
                <button type="button" onClick={() => open(active! + 1)} disabled={active === documents.length - 1}>
                  Dokument {active! < documents.length - 1 ? documents[active! + 1].letter : ''} ›
                </button>
              </nav>
            </>
          ) : (
            <p className="dossier__empty">
              <span className="mono">Keine Unterlage geöffnet</span>
              Wählen Sie oben ein Dokument aus, um es zu untersuchen.
            </p>
          )}
        </div>
      </section>

      <section className="dossier__questions" aria-labelledby="dossier-q">
        <h4 id="dossier-q" className="dossier__label mono">Zu klärende Fragen</h4>
        <ol>
          {questions.map((q) => <li key={q}>{q}</li>)}
        </ol>
      </section>
    </div>
  );
}
