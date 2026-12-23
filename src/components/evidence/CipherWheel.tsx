import { useState } from 'react';
import { K2_CIPHER, K2_CIPHER_TEXT, decipher } from '../../puzzles/k2bw03';
import './CipherWheel.css';

interface Props {
  /** Eingestellte Schlüsselziffern als Zeichenketten. */
  draft: string[];
  completed: boolean;
  onDraft: (digits: string[]) => void;
  onComplete: () => void;
  verify: (digits: string[]) => Promise<boolean>;
}

const LENGTH = 5;

/** Stufe 1 von BW-03: Zahlenschlüssel einstellen, Text wird live entschlüsselt. */
export function CipherWheel({ draft, completed, onDraft, onComplete, verify }: Props) {
  const digits = Array.from({ length: LENGTH }, (_, i) => Number(draft[i] ?? 0) || 0);
  const [failed, setFailed] = useState(false);
  const [checking, setChecking] = useState(false);
  const lines = decipher(K2_CIPHER, digits);

  const turn = (i: number, delta: number) => {
    const next = digits.map((d, j) => (j === i ? (d + delta + 10) % 10 : d));
    setFailed(false);
    onDraft(next.map(String));
  };

  const submit = async () => {
    setChecking(true);
    const ok = await verify(digits.map(String));
    setChecking(false);
    if (ok) onComplete();
    else setFailed(true);
  };

  return (
    <section className="cw" aria-labelledby="cw-label">
      <span id="cw-label" className="cw__label mono">{K2_CIPHER_TEXT.label}</span>
      {!completed && <p className="cw__instruction">{K2_CIPHER_TEXT.instruction}</p>}

      <div className="cw__wheels" role="group" aria-label="Zahlenschlüssel">
        {digits.map((d, i) => (
          <div key={i} className="cw__wheel">
            <button type="button" className="cw__step" onClick={() => turn(i, 1)} disabled={completed} aria-label={`${K2_CIPHER_TEXT.wheel(i + 1)} erhöhen`}>▲</button>
            <span className="cw__digit mono" aria-label={`${K2_CIPHER_TEXT.wheel(i + 1)}: ${d}`}>
              <span className="cw__digit-ghost" aria-hidden>{(d + 9) % 10}</span>
              <span className="cw__digit-now">{d}</span>
              <span className="cw__digit-ghost" aria-hidden>{(d + 1) % 10}</span>
            </span>
            <button type="button" className="cw__step" onClick={() => turn(i, -1)} disabled={completed} aria-label={`${K2_CIPHER_TEXT.wheel(i + 1)} verringern`}>▼</button>
          </div>
        ))}
      </div>

      <div className={`cw__output${completed ? ' cw__output--done' : ''}`}>
        <span className="cw__output-label mono">{completed ? 'Klartext' : K2_CIPHER_TEXT.preview}</span>
        <pre className="cw__text mono" aria-live="polite">{lines.join('\n')}</pre>
        {completed && <span className="cw__stamp mono" aria-hidden>Entschlüsselt</span>}
      </div>

      {!completed && (
        <div className="cw__actions">
          <button type="button" className="btn" onClick={submit} disabled={checking}>{K2_CIPHER_TEXT.submit}</button>
          {failed && (
            <p className="cw__fail" role="alert">
              <strong className="mono">{K2_CIPHER_TEXT.failureTitle}</strong> {K2_CIPHER_TEXT.failure}
            </p>
          )}
        </div>
      )}

      {completed && (
        <div className="pa__done" role="status">
          <p className="pa__done-title mono">✓ {K2_CIPHER_TEXT.doneTitle}</p>
          <p>{K2_CIPHER_TEXT.doneText}</p>
        </div>
      )}
    </section>
  );
}
