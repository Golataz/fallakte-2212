import type { HintSlot } from '../data/case';
import { HintCard } from './HintCard';
import './PuzzlePlaceholder.css';

interface Props {
  hints: HintSlot[];
}

/**
 * Reservierter Bereich für das erste Rätsel.
 * Später: Hinweise freischalten (status/content in data/case.ts)
 * und die Antwortprüfung an `onSubmit` anschließen.
 */
export function PuzzlePlaceholder({ hints }: Props) {
  return (
    <div className="puzzle">
      <div className="puzzle__bar mono">
        <span>Beweismittel zur Sicherheitsprüfung</span>
        <span className="puzzle__count">
          {hints.filter((h) => h.status !== 'sealed').length}/{hints.length} freigegeben
        </span>
      </div>

      <div className="puzzle__grid">
        {hints.map((h) => <HintCard key={h.id} hint={h} />)}
      </div>

      <form className="puzzle__answer" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="answer" className="field__label mono">Antwort der Sicherheitsprüfung</label>
        <div className="puzzle__answer-row">
          <input id="answer" className="field__input" placeholder="Eingabe gesperrt" disabled />
          <button type="submit" className="btn btn--ghost puzzle__submit" disabled>Prüfen</button>
        </div>
      </form>

      <p className="puzzle__pending mono">
        <span className="puzzle__cursor" aria-hidden />
        Modul in Vorbereitung – Beweismittel werden noch zugestellt
      </p>
    </div>
  );
}
