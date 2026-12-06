import './StatusIndicator.css';

interface Props {
  label: string;
  tone?: 'ok' | 'alert' | 'idle';
  pulse?: boolean;
}

export function StatusIndicator({ label, tone = 'ok', pulse = true }: Props) {
  return (
    <span className={`status status--${tone}`}>
      <span className={`status__dot${pulse ? ' status__dot--pulse' : ''}`} aria-hidden />
      <span className="mono">{label}</span>
    </span>
  );
}
