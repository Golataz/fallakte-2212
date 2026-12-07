import { useId, useState, type FormEvent } from 'react';
import '../Form.css';
import './SolutionForm.css';

interface Props {
  label: string;
  placeholder: string;
  submitLabel: string;
  failure: { title: string; text: string };
  /** Prüft die Eingabe – asynchron, damit später ein Server prüfen kann. */
  verify: (input: string) => Promise<boolean>;
  onSolved: () => void;
}

export function SolutionForm({ label, placeholder, submitLabel, failure, verify, onSolved }: Props) {
  const id = useId();
  const [value, setValue] = useState('');
  const [failed, setFailed] = useState(false);
  const [checking, setChecking] = useState(false);
  const [shaking, setShaking] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (checking || value.trim() === '') return;
    setChecking(true);
    setFailed(false);
    // Kurze Bedenkzeit für die Atmosphäre.
    const [ok] = await Promise.all([
      verify(value).catch(() => false),
      new Promise((r) => window.setTimeout(r, 650)),
    ]);
    setChecking(false);
    if (ok) {
      onSolved();
    } else {
      setFailed(true);
      setShaking(true);
    }
  };

  return (
    <form
      className={`solform${shaking ? ' shake' : ''}`}
      onSubmit={submit}
      onAnimationEnd={(e) => { if (e.target === e.currentTarget) setShaking(false); }}
      noValidate
    >
      <label htmlFor={id} className="field__label mono">{label}</label>
      <div className="solform__row">
        <input
          id={id}
          className={`field__input solform__input${failed ? ' field__input--error' : ''}`}
          value={value}
          onChange={(e) => { setValue(e.target.value); if (failed) setFailed(false); }}
          placeholder={placeholder}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-invalid={failed}
          aria-describedby={failed ? `${id}-err` : undefined}
        />
        <button type="submit" className="btn solform__submit" disabled={checking || value.trim() === ''}>
          {checking ? 'Prüfe …' : submitLabel}
        </button>
      </div>
      {failed && (
        <div className="notice solform__notice" id={`${id}-err`} role="alert">
          <span><strong>{failure.title}</strong><br />{failure.text}</span>
        </div>
      )}
    </form>
  );
}
