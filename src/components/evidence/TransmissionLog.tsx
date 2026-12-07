import type { TransmissionLogContent } from '../../puzzles/hnw01';
import './TransmissionLog.css';

interface Props {
  log: TransmissionLogContent;
  solved: boolean;
  justSolved: boolean;
}

/** Ausdruck eines beschädigten Übertragungsprotokolls. */
export function TransmissionLog({ log, solved, justSolved }: Props) {
  return (
    <article className="txlog" aria-labelledby="txlog-title">
      <header className="txlog__top mono">
        <span>{log.source}</span>
        <span className="txlog__state">
          Status: <span className="txlog__damaged">{log.status}</span>
        </span>
      </header>

      <h3 id="txlog-title" className="txlog__title">
        <span className="txlog__code mono">{log.code}</span>
        <span className="txlog__name">{log.title}</span>
      </h3>

      <div className="txlog__intro">
        {log.intro.map((p) => <p key={p}>{p}</p>)}
      </div>

      <aside className="txlog__notice">
        <span className="txlog__notice-label mono">{log.noticeLabel}</span>
        <p>{log.notice}</p>
      </aside>

      <table className="txlog__table">
        <caption className="sr-only">Verbliebene Protokolleinträge</caption>
        <thead>
          <tr className="mono">
            <th scope="col">ID</th>
            <th scope="col">Datei</th>
            <th scope="col">Kanal</th>
            <th scope="col">Beendet</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {log.entries.map((e, i) => (
            <tr key={e.id} style={{ animationDelay: `${120 + i * 70}ms` }}>
              <td className="txlog__id" data-label="ID">{e.id}</td>
              <td className="txlog__file" data-label="Datei">{e.file}</td>
              <td className="txlog__chan" data-label="Kanal">{e.channel}</td>
              <td className="txlog__end" data-label="Beendet">{e.ended}</td>
              <td className="txlog__status" data-label="Status">{e.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer className="txlog__foot mono" aria-hidden>
        <span>Ende der gesicherten Einträge</span>
        <span>S. 1 / ?</span>
      </footer>

      {solved && (
        <div className={`txlog__stamp mono${justSolved ? ' txlog__stamp--new' : ''}`} aria-hidden>
          Rekonstruiert
        </div>
      )}
    </article>
  );
}
