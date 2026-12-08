import { useState, type FormEvent } from 'react';
import { Panel } from '../components/Panel';
import { CaseFileCover } from '../components/CaseFileCover';
import { ACCESS_PASSWORD_HASH, CASE } from '../data/case';
import { matchesHash } from '../lib/hash';
import { ACCESS_ID } from '../puzzles/final';
import { usePuzzleProgress } from '../state/ProgressContext';
import '../components/Form.css';
import './LoginView.css';

interface Props {
  onForgotPassword: () => void;
  onAuthenticated: () => void;
}

export function LoginView({ onForgotPassword, onAuthenticated }: Props) {
  const access = usePuzzleProgress(ACCESS_ID, 0);
  const [password, setPassword] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (checking) return;
    setChecking(true);
    setError(null);

    // Kurze „Prüfung“ für die Atmosphäre.
    const verdict = matchesHash(password, ACCESS_PASSWORD_HASH).catch(() => false);
    window.setTimeout(async () => {
      const ok = await verdict;
      setChecking(false);
      if (ok) {
        access.markSolved();
        onAuthenticated();
        return;
      }

      setAttempts((n) => n + 1);
      setShakeKey((k) => k + 1);
      setError(password.trim() === ''
        ? 'Kein Passwort übermittelt.'
        : 'Passwort ungültig. Zugriff verweigert.');
    }, 900);
  };

  return (
    <div className="login view-enter">
      <div className="login__cover">
        <CaseFileCover />
      </div>

      <Panel code="SEC-01" title="Zugangskontrolle" className="login__panel">
        <p className="login__intro">
          Dieser Bereich ist ausschließlich autorisierten Ermittlern vorbehalten.
          Bitte authentifizieren Sie sich.
        </p>

        <form onSubmit={handleSubmit} noValidate key={shakeKey} className={shakeKey ? 'shake' : ''}>
          <div className="field">
            <label htmlFor="investigator" className="field__label mono">
              Ermittler-ID <span className="field__hint">verifiziert</span>
            </label>
            <input id="investigator" className="field__input" value={CASE.investigatorId}
              readOnly autoComplete="username" />
          </div>

          <div className="field">
            <label htmlFor="password" className="field__label mono">Passwort</label>
            <input id="password" type="password" className={`field__input${error ? ' field__input--error' : ''}`}
              value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" autoComplete="current-password" autoFocus
              aria-invalid={!!error} aria-describedby={error ? 'login-error' : undefined} />
          </div>

          {error && (
            <div className="notice login__notice" id="login-error" role="alert">
              <span>
                <strong>ZUGRIFF VERWEIGERT</strong><br />
                {error} <span className="login__attempts">Versuch {String(attempts).padStart(2, '0')}</span>
              </span>
            </div>
          )}

          <button type="submit" className="btn login__submit" disabled={checking}>
            {checking ? 'Prüfe …' : 'Anmeldung'}
          </button>
        </form>

        <div className="login__footer">
          <button type="button" className="link" onClick={onForgotPassword}>
            Passwort vergessen?
          </button>
          <span className="login__session mono">Sitzung unverschlüsselt</span>
        </div>
      </Panel>
    </div>
  );
}
