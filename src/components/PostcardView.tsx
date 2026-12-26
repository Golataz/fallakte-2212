import type { Postcard } from '../data/interludes';
import { QuinnSketch } from './QuinnSketch';
import './PostcardView.css';

/** Postkarte ohne Absender: links Quinn vor der Sternwarte, rechts Text und Briefmarke. */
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
          <g stroke="#1a2230" strokeWidth="1.5">
            <rect x="196" y="112" width="76" height="66" fill="#8d8371" />
            <path d="M190 112 A44 44 0 0 1 278 112 Z" fill="#b9a77f" />
            <path d="M226 72 L238 69 L246 112 H228 Z" fill="#1d2b40" />
            <path d="M232 92 L262 52 L270 58 L242 98 Z" fill="#6f5a34" />
            <path d="M226 178 V150 A8 8 0 0 1 242 150 V178 Z" fill="#4a3a26" />
            <rect x="206" y="128" width="12" height="14" fill="#f0c96e" />
            <rect x="250" y="128" width="12" height="14" fill="#f0c96e" />
          </g>
          <path d="M0 186 C70 160 190 188 320 168 V240 H0 Z" fill="#dfe6ea" />
          <path d="M196 184 C230 196 270 206 320 206 M190 190 C226 204 268 214 320 215" fill="none" stroke="#9fb0bd" strokeWidth="2" />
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
