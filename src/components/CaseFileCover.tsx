import { CASE, CHAPTERS } from '../data/case';
import './CaseFileCover.css';

const fmt = (iso: string) => iso.split('-').reverse().join('.');

/** Vergilbter Aktendeckel als atmosphärisches Begleitelement. */
export function CaseFileCover() {
  return (
    <aside className="cover" aria-label="Aktendeckel">
      <div className="cover__tab mono">Akte Nr. {CASE.caseNumber}</div>
      <div className="cover__sheet">
        <div className="cover__top mono">
          <span>{CASE.systemShort} · Abt. III</span>
          <span>Az. {CASE.caseRef}</span>
        </div>

        <div className="cover__title">
          <span className="cover__kicker mono">Ermittlungsakte</span>
          <span className="cover__name">Fallakte {CASE.caseNumber}</span>
        </div>

        <dl className="cover__rows">
          <div><dt className="mono">Ermittlerin</dt><dd>{CASE.investigatorId}</dd></div>
          <div><dt className="mono">Auftraggeber</dt><dd className="cover__redacted">████████</dd></div>
          <div><dt className="mono">Gegenstand</dt><dd>Sammlung persönlicher Erinnerungen</dd></div>
        </dl>

        <ol className="cover__chapters">
          {CHAPTERS.map((c, i) => (
            <li key={c.id}>
              <span className="mono">{fmt(c.date)}</span>
              <span>{['I', 'II', 'III'][i]}. {c.label}</span>
            </li>
          ))}
        </ol>

        <div className="cover__stamp mono" aria-hidden>Vertraulich</div>
      </div>
    </aside>
  );
}
