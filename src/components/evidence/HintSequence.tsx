import './HintSequence.css';

interface Props {
  hints: string[];
  revealed: number;
  onReveal: () => void;
  /** Nach der Lösung werden keine weiteren Hinweise mehr angeboten. */
  closed?: boolean;
}

const nr = (i: number) => String(i + 1).padStart(2, '0');

/** Hinweise, die nacheinander angefordert werden und danach sichtbar bleiben. */
export function HintSequence({ hints, revealed, onReveal, closed = false }: Props) {
  return (
    <section className="hseq" aria-label="Analysehilfe">
      <header className="hseq__head mono">
        <span>Analysehilfe</span>
        <span className="hseq__count">{revealed}/{hints.length} angefordert</span>
      </header>

      <ol className="hseq__list">
        {hints.map((text, i) => {
          if (i < revealed) {
            return (
              <li key={i} className="hseq__item hseq__item--open">
                <span className="hseq__label mono">Hinweis {nr(i)}</span>
                <p className="hseq__text">{text}</p>
              </li>
            );
          }
          if (i === revealed && !closed) {
            return (
              <li key={i} className="hseq__item">
                <button type="button" className="hseq__request mono" onClick={onReveal}>
                  <span className="hseq__plus" aria-hidden>+</span>
                  Hinweis {nr(i)} anfordern
                </button>
              </li>
            );
          }
          return (
            <li key={i} className="hseq__item hseq__item--locked mono">
              Hinweis {nr(i)}
              <span>{closed ? 'nicht angefordert' : `nach Hinweis ${nr(i - 1)}`}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
