import type { RouteMapContent } from '../../puzzles/hnw03';
import { RouteGlyph } from './RouteGlyph';
import './TransmissionLog.css';
import './PhotoRecord.css';
import './RouteRecord.css';

interface Props {
  map: RouteMapContent;
  solved: boolean;
  justSolved: boolean;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

/** Archivblatt zu HNW-03 – Routenvermerk und Legende zur Karte. */
export function RouteRecord({ map, solved, justSolved }: Props) {
  return (
    <article className="txlog routerec" aria-labelledby="routerec-title">
      <header className="txlog__top mono">
        <span>{map.record}</span>
        <span className="txlog__state">
          Status: <span className="txlog__damaged">{solved ? 'ROUTE REKONSTRUIERT' : map.status}</span>
        </span>
      </header>

      <h3 id="routerec-title" className="txlog__title">
        <span className="txlog__code mono">{map.code}</span>
        <span className="txlog__name">{map.title}</span>
      </h3>

      <div className="txlog__intro">
        {map.intro.map((p) => <p key={p}>{p}</p>)}
      </div>

      <aside className="txlog__notice">
        <span className="txlog__notice-label mono">{map.noticeLabel}</span>
        <p>{map.notice}</p>
      </aside>

      <section className="routerec__rules" aria-labelledby="routerec-rules">
        <h4 id="routerec-rules" className="photorec__head mono">{map.rulesLabel}</h4>
        <ol className="routerec__list">
          {map.rules.map((r, i) => (
            <li key={r}>
              <span className="routerec__nr mono" aria-hidden>{ROMAN[i]}</span>
              <span>{r}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="routerec__legend" aria-labelledby="routerec-legend">
        <h4 id="routerec-legend" className="photorec__head mono">Legende</h4>
        <ul className="routerec__keys">
          {map.symbols.map((s) => (
            <li key={s.id}>
              <svg viewBox="-15 -15 30 30" className="routerec__icon" aria-hidden>
                <RouteGlyph symbol={s.id} />
              </svg>
              {s.label}
            </li>
          ))}
          <li>
            <svg viewBox="0 0 30 30" className="routerec__icon" aria-hidden>
              <line x1="2" y1="15" x2="28" y2="15" className="routerec__line" />
            </svg>
            Weg
          </li>
          <li>
            <svg viewBox="0 0 30 30" className="routerec__icon" aria-hidden>
              <line x1="2" y1="15" x2="28" y2="15" className="routerec__line routerec__line--faehre" />
            </svg>
            Fährweg
          </li>
        </ul>
        <p className="routerec__keynote">
          Jede Station trägt ein Symbol, eine Zahl <span className="routerec__chip routerec__chip--num mono">7</span>{' '}
          und einen Buchstaben <span className="routerec__chip routerec__chip--letter mono">K</span>.
        </p>
      </section>

      <footer className="txlog__foot mono" aria-hidden>
        <span>{map.stations.length} Stationen · Route nicht eingezeichnet</span>
        <span>Karte beiliegend</span>
      </footer>

      {solved && (
        <div className={`txlog__stamp mono${justSolved ? ' txlog__stamp--new' : ''}`} aria-hidden>
          Rekonstruiert
        </div>
      )}
    </article>
  );
}
