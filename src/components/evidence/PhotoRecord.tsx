import type { PhotoSeriesContent } from '../../puzzles/hnw02';
import './TransmissionLog.css';
import './PhotoRecord.css';

interface Props {
  series: PhotoSeriesContent;
  solved: boolean;
  justSolved: boolean;
}

/** Archivblatt zu HNW-02 – gleiche Papieroptik wie das Übertragungsprotokoll. */
export function PhotoRecord({ series, solved, justSolved }: Props) {
  return (
    <article className="txlog photorec" aria-labelledby="photorec-title">
      <header className="txlog__top mono">
        <span>{series.record}</span>
        <span className="txlog__state">
          Status: <span className="txlog__damaged">{series.status}</span>
        </span>
      </header>

      <h3 id="photorec-title" className="txlog__title">
        <span className="txlog__code mono">{series.code}</span>
        <span className="txlog__name">{series.title}</span>
      </h3>

      <div className="txlog__intro">
        {series.intro.map((p) => <p key={p}>{p}</p>)}
      </div>

      <aside className="txlog__notice">
        <span className="txlog__notice-label mono">{series.noticeLabel}</span>
        <p>{series.notice}</p>
      </aside>

      <div className="photorec__lists">
        <section>
          <h4 className="photorec__head mono">Erfasste Gegenstände</h4>
          <ul className="photorec__list">
            {series.objects.map((o) => <li key={o.id}>{o.label}</li>)}
          </ul>
        </section>
        <section>
          <h4 className="photorec__head mono">Spurenmarkierungen</h4>
          <ul className="photorec__list photorec__list--zones">
            {series.zones.map((z) => (
              <li key={z.id}>
                <span className="photorec__tag mono">{z.letter}</span>
                {z.label}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="txlog__foot mono" aria-hidden>
        <span>{series.photos.length} Aufnahmen · Zeitstempel fehlen</span>
        <span>Datensatz unvollständig</span>
      </footer>

      {solved && (
        <div className={`txlog__stamp mono${justSolved ? ' txlog__stamp--new' : ''}`} aria-hidden>
          Rekonstruiert
        </div>
      )}
    </article>
  );
}
