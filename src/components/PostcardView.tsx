import type { Postcard } from '../data/interludes';
import { QuinnSketch } from './QuinnSketch';
import './PostcardView.css';

function Observatory() {
  return (
    <g stroke="#1a2230" strokeWidth="1.5">
      <rect x="196" y="112" width="76" height="66" fill="#8d8371" />
      <path d="M190 112 A44 44 0 0 1 278 112 Z" fill="#b9a77f" />
      <path d="M226 72 L238 69 L246 112 H228 Z" fill="#1d2b40" />
      <path d="M232 92 L262 52 L270 58 L242 98 Z" fill="#6f5a34" />
      <path d="M226 178 V150 A8 8 0 0 1 242 150 V178 Z" fill="#4a3a26" />
      <rect x="206" y="128" width="12" height="14" fill="#f0c96e" />
      <rect x="250" y="128" width="12" height="14" fill="#f0c96e" />
    </g>
  );
}

function BellTower() {
  return (
    <g stroke="#1a2230" strokeWidth="1.5">
      <path d="M206 82 L238 28 L270 82 Z" fill="#6b3b34" />
      <path d="M238 28 V14" stroke="#c4a56d" strokeWidth="2.5" />
      <rect x="211" y="82" width="54" height="102" fill="#8d8371" />
      <path d="M221 122 V104 A17 17 0 0 1 255 104 V122 Z" fill="#1d2b40" />
      <path d="M229 116 C232 112 231 98 238 98 C245 98 244 112 247 116 Z" fill="#d9b25e" />
      <circle cx="238" cy="118" r="2.5" fill="#d9b25e" />
      <circle cx="238" cy="140" r="11" fill="#f3e8cc" />
      <path d="M238 140 V131 M238 140 L236 133" strokeLinecap="round" />
      <path d="M230 184 V168 A8 8 0 0 1 246 168 V184 Z" fill="#4a3a26" />
    </g>
  );
}

/** Postkarte ohne Absender: links Quinn vor einem Schauplatz, rechts Text und Briefmarke. */
export function PostcardView({ card, code }: { card: Postcard; code: string }) {
  return (
    <article className="pcard" aria-label={`Postkarte zu ${code}`}>
      <div className="pcard__scene">
        <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <rect width="320" height="240" fill="#1d2b40" />
          <path d="M0 150 C80 120 150 140 320 110 V240 H0 Z" fill="#32445c" />
          <g fill="#f0d9a0">
            {[[30, 30], [72, 58], [110, 24], [150, 66], [196, 28], [282, 34], [300, 80], [52, 98], [250, 18]].map(([x, y], i) => (
              <path key={x} transform={`translate(${x} ${y}) scale(${i % 3 ? 0.7 : 1.1})`} d="M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2 Z" />
            ))}
          </g>
          {card.scene === 'glockenturm' ? <BellTower /> : <Observatory />}
          <path d="M0 186 C70 160 190 188 320 168 V240 H0 Z" fill="#dfe6ea" />
          {card.scene !== 'glockenturm' && <path d="M196 184 C230 196 270 206 320 206 M190 190 C226 204 268 214 320 215" fill="none" stroke="#9fb0bd" strokeWidth="2" />}
        </svg>
        <QuinnSketch className="pcard__quinn" />
      </div>
      <div className="pcard__text">
        <span className="pcard__stamp mono" aria-label={`Briefmarke mit dem Buchstaben ${card.fragment}`}>{card.fragment}</span>
        <span className="pcard__place mono">{card.place}</span>
        {card.lines.map((l) => <p key={l}>{l}</p>)}
        <span className="pcard__sender mono">Absender: ohne Angabe</span>
      </div>
    </article>
  );
}
