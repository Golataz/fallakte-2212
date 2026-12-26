import { useEffect, useState } from 'react';
import { EvidenceCard } from '../components/EvidenceCard';
import { EvidenceViewer } from '../components/evidence/EvidenceViewer';
import { Panel } from '../components/Panel';
import { PostcardView } from '../components/PostcardView';
import { INTERLUDES, INTERLUDE_TEXT } from '../data/interludes';
import { isReleased } from '../lib/release';
import { PUZZLES } from '../puzzles/registry';
import { useProgressState } from '../state/ProgressContext';
import { useInterludeAccess } from '../state/interludes';
import '../components/EvidenceBoard.css';
import './ChapterView.css';
import './InterludeView.css';

const formatDate = (iso: string) => iso.split('-').reverse().join('.');

/** Nachträge zur Akte: kurze Rätsel zwischen Kapitel II und III. */
export function InterludeView({ onBack }: { onBack: () => void }) {
  const { puzzles } = useProgressState();
  const access = useInterludeAccess();
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => { if (!access) onBack(); }, [access, onBack]);
  if (!access) return null;

  const solved = (id: string) => !!puzzles[id]?.solvedAt;
  const done = INTERLUDES.filter((n) => solved(n.id));
  const puzzle = openId ? PUZZLES[openId] : undefined;

  const close = () => {
    const id = openId;
    setOpenId(null);
    window.requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>(id && solved(id) ? '.interlude__cards' : `[data-evidence="${id}"]`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  return (
    <div className="chapter view-enter">
      <nav className="chapter__crumbs mono" aria-label="Pfad">
        <button type="button" className="chapter__back" onClick={onBack}>← Untersuchungssystem</button>
        <span aria-hidden>/</span>
        <span>Nachträge</span>
      </nav>
      <Panel code={INTERLUDE_TEXT.code} title={INTERLUDE_TEXT.title}>
        <div className="chapter__intro interlude__intro">
          {INTERLUDE_TEXT.intro.map((p) => <p key={p}>{p}</p>)}
        </div>

        <div className="puzzle">
          <div className="puzzle__bar mono">
            <span>Eingegangene Unterlagen</span>
            <span className="puzzle__count" aria-live="polite">{done.length}/{INTERLUDES.length} ausgewertet</span>
          </div>
          <div className="puzzle__grid">
            {INTERLUDES.map((n) => {
              const open = !!n.puzzleId && isReleased(n.date);
              return (
                <div key={n.id} data-evidence={n.id}>
                  <EvidenceCard
                    slot={n}
                    status={solved(n.id) ? 'solved' : open ? 'available' : 'sealed'}
                    open={openId === n.id}
                    onOpen={open ? () => setOpenId(openId === n.id ? null : n.id) : undefined}
                  />
                  <span className="interlude__date mono">{open ? 'Eingegangen' : 'Erwartet'} {formatDate(n.date)}</span>
                </div>
              );
            })}
          </div>
          {puzzle && <EvidenceViewer key={puzzle.definition.id} puzzle={puzzle} onClose={close} />}
        </div>

        {done.length > 0 && (
          <section className="interlude__cards" aria-labelledby="interlude-cards">
            <h3 id="interlude-cards" className="chapter__label mono">Postkarten ohne Absender · {done.length}/{INTERLUDES.length}</h3>
            {done.map((n) => n.postcard && <PostcardView key={n.id} card={n.postcard} code={n.code} />)}
          </section>
        )}
      </Panel>
    </div>
  );
}
