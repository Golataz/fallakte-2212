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

const FIREWORKS = [
  { x: 206, y: 62, r: 32, hex: '#e2574b' }, { x: 272, y: 42, r: 24, hex: '#e9b23c' }, { x: 276, y: 108, r: 20, hex: '#5c97ea' },
];

/** Dächer der Stadt unter drei Signalringen. */
function Rooftops() {
  return (
    <>
      {FIREWORKS.map(({ x, y, r, hex }) => (
        <g key={x} fill="none" stroke={hex}>
          <circle cx={x} cy={y} r={r} strokeWidth="3" strokeDasharray="1 6.5" strokeLinecap="round" />
          <circle cx={x} cy={y} r={r * 0.68} strokeWidth="2" strokeDasharray="1 6" strokeLinecap="round" opacity="0.7" />
        </g>
      ))}
      <g stroke="#1a2230" strokeWidth="1.5">
        {[[166, 152, 40], [210, 140, 42], [256, 150, 46]].map(([x, y, w]) => (
          <g key={x}>
            <rect x={x} y={y} width={w} height="42" fill="#8d8371" />
            <path d={`M${x - 5} ${y} L${x + w / 2} ${y - 20} L${x + w + 5} ${y} Z`} fill="#6b3b34" />
            <rect x={x + 7} y={y + 9} width="9" height="11" fill="#f0c96e" />
            <rect x={x + w - 16} y={y + 9} width="9" height="11" fill="#f0c96e" />
          </g>
        ))}
      </g>
    </>
  );
}

/** Poststelle mit Schild, Tür und Briefkasten. */
function PostOffice() {
  return (
    <g stroke="#1a2230" strokeWidth="1.5">
      <rect x="176" y="112" width="92" height="74" fill="#8d8371" />
      <path d="M166 114 L222 72 L278 114 Z" fill="#6b3b34" />
      <path d="M168 113 L222 73 L276 113" fill="none" stroke="#dfe6ea" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="196" y="116" width="52" height="16" fill="#e2b94f" />
      <text x="222" y="128.5" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="2" fill="#1a2230" stroke="none">POST</text>
      <rect x="184" y="142" width="18" height="18" fill="#f0c96e" /><path d="M193 142 V160 M184 151 H202" />
      <rect x="242" y="142" width="18" height="18" fill="#f0c96e" /><path d="M251 142 V160 M242 151 H260" />
      <path d="M212 186 V156 A10 10 0 0 1 232 156 V186 Z" fill="#4a3a26" />
      <path d="M290 196 V172" strokeWidth="4" />
      <path d="M279 174 V156 A11 11 0 0 1 301 156 V174 Z" fill="#b6402f" /><path d="M284 160 H296" stroke="#f3e8cc" strokeWidth="2" />
    </g>
  );
}

const SCENES = { sternwarte: Observatory, glockenturm: BellTower, feuerwerk: Rooftops, poststelle: PostOffice };

/** Postkarte ohne Absender: links Quinn vor einem Schauplatz, rechts Text und Briefmarke. */
export function PostcardView({ card, code }: { card: Postcard; code: string }) {
  const scene = card.scene ?? 'sternwarte';
  const Scene = SCENES[scene];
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
          <Scene />
          <path d="M0 186 C70 160 190 188 320 168 V240 H0 Z" fill="#dfe6ea" />
          {scene === 'sternwarte' && <path d="M196 184 C230 196 270 206 320 206 M190 190 C226 204 268 214 320 215" fill="none" stroke="#9fb0bd" strokeWidth="2" />}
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
