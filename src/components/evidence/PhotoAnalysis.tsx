import { useRef, useState, type MouseEvent } from 'react';
import {
  K2_PHOTO_DETAILS,
  K2_PHOTO_TEXT,
  VISIBLE_ENOUGH,
  type PhotoDetail,
  type PhotoSettings,
} from '../../puzzles/k2bw02';
import './PhotoAnalysis.css';

interface Props {
  /** Gesicherte Auffälligkeiten (Ids). */
  found: string[];
  completed: boolean;
  onFound: (ids: string[]) => void;
  onComplete: () => void;
}

const ZOOMS = [1, 2, 3];
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Regalfächer: 4 Regale (Spalten) × 4 Fächer (Zeilen). */
const SHELF = { x: 90, y: 40, w: 470, h: 290, cols: 4, rows: 4 };
const cellW = SHELF.w / SHELF.cols;
const cellH = SHELF.h / SHELF.rows;

/** Inhalt der übrigen Fächer: kleine Päckchen in wechselnder Anordnung. */
function Parcels({ col, row }: { col: number; row: number }) {
  const x = SHELF.x + col * cellW;
  const y = SHELF.y + row * cellH;
  const seed = (col * 7 + row * 3) % 5;
  const boxes = [
    [8 + seed * 3, 30, 30, cellH - 36],
    [44 + seed, 22 + seed * 2, 26, cellH - 28 - seed * 2],
    [76 - seed, 38, 32, cellH - 44],
  ];
  return (
    <g>
      {boxes.map(([bx, by, bw, bh], i) => (
        <rect key={i} x={x + bx} y={y + by} width={bw} height={bh} fill={i % 2 ? '#5d655e' : '#535a54'} stroke="#3c423d" />
      ))}
      <rect x={x + 30} y={y + cellH - 13} width={56} height={9} fill="#6d756d" />
      <path d={`M${x + 35} ${y + cellH - 8.5} h${18} m6 0 h${22}`} stroke="#4a514b" strokeWidth="2" />
    </g>
  );
}

/**
 * Umrisse der Gestalt, von schräg hinten gesehen: Sie steht vor dem Regal,
 * greift mit dem rechten Arm ins offene Fach, der linke Arm hängt locker.
 * Füllung und sichtbare Konturen nutzen dieselben Pfade.
 */
const FIGURE = {
  jacket: 'M372 210 C384 202 398 200 412 200 C426 200 440 202 452 210 C461 216 465 228 465 244 L462 300 C461 320 460 336 458 350 L366 350 C364 336 363 320 362 300 L359 244 C359 228 363 216 372 210 Z',
  trousers: 'M368 348 L456 348 L451 452 L423 452 L413 384 L403 452 L375 452 Z',
  boots: 'M373 448 L405 448 L407 474 L365 474 C363 465 367 455 373 448 Z M421 448 L451 448 C457 455 461 465 459 474 L419 474 Z',
  // Rechter Arm: Oberarm schräg nach oben, Unterarm ins Fach
  armUp: 'M440 214 C448 198 455 185 461 174 C465 165 468 156 471 146 L493 150 C491 164 487 177 481 190 C475 204 469 219 464 236 Z',
  // Linker Arm hängt locker an der Seite herab
  armDown: 'M374 211 C362 218 355 236 353 258 L350 322 L366 324 L369 262 C370 244 373 230 380 220 Z',
  // Kapuze im Nacken, Rückennaht, Bund, Hosenfalten
  details: 'M390 206 C396 220 428 220 434 206 M412 220 L412 346 M366 338 C396 342 428 342 458 338 M390 362 L389 446 M436 362 L437 446',
};

/** Gezeichnete Kameraaufnahme aus dem Geschenkarchiv. */
function Scene({ vis, found }: { vis: Record<string, number>; found: string[] }) {
  // Ein glänzender Ausweis überstrahlt bei hoher Belichtung.
  const glint = clamp(((vis.__exposure ?? 0) - 35) / 25);
  const shown = (id: string) => Math.max(vis[id], found.includes(id) ? 0.9 : 0);
  return (
    <>
      <defs>
        <filter id="pa-noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern id="pa-scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="2" fill="#000" opacity="0.35" />
        </pattern>
        <radialGradient id="pa-vignette" cx="50%" cy="50%" r="70%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.75" />
        </radialGradient>
      </defs>

      {/* Raum */}
      <rect width="800" height="500" fill="#474e48" />
      <polygon points="0,330 800,330 800,500 0,500" fill="#3a403b" />
      <path d="M0 400 H800 M0 455 H800 M140 330 L40 500 M300 330 L260 500 M460 330 L480 500 M620 330 L720 500" stroke="#323833" strokeWidth="2" />

      {/* Regal */}
      <rect x={SHELF.x - 8} y={SHELF.y - 22} width={SHELF.w + 16} height={SHELF.h + 26} fill="#5b625b" />
      {Array.from({ length: SHELF.cols * SHELF.rows }, (_, i) => {
        const col = i % SHELF.cols;
        const row = Math.floor(i / SHELF.cols);
        const x = SHELF.x + col * cellW;
        const y = SHELF.y + row * cellH;
        const open = col === 3 && row === 1;
        return (
          <g key={i}>
            <rect x={x + 3} y={y + 3} width={cellW - 6} height={cellH - 6} fill={open ? '#141715' : '#2e3330'} />
            {!open && <Parcels col={col} row={row} />}
          </g>
        );
      })}
      {['R1', 'R2', 'R3', 'R4'].map((r, i) => (
        <text key={r} x={SHELF.x + i * cellW + cellW / 2} y={SHELF.y - 7} textAnchor="middle" className="pa-svg-mono" fontSize="11" fill="#9aa39b">{r}</text>
      ))}

      {/* Offenes Fach R4 · F2: Tür steht offen, Fach ist leer */}
      <polygon points="560,114 600,102 600,194 560,182" fill="#626a63" stroke="#3c423d" />
      <circle cx="592" cy="150" r="3" fill="#8a928a" />
      <g opacity={shown('fach')}>
        <rect x="455" y="114" width="92" height="66" fill="none" stroke="#aeb8af" strokeWidth="1.5" strokeDasharray="4 3" />
        <rect x="451" y="117" width="100" height="12" fill="#c9c2a6" />
        <text x="501" y="126" textAnchor="middle" className="pa-svg-mono" fontSize="7.2" fill="#2a2a22">WUNSCHLISTEN · GOLD</text>
      </g>

      {/* Gestalt im Mittelgang, von schräg hinten: kurze runde Ohren, ein Arm im offenen Fach */}
      <g fill="#1b1f1c">
        <path d={FIGURE.trousers} />
        <path d={FIGURE.boots} />
        <path d={FIGURE.armDown} />
        <path d={FIGURE.jacket} />
        <circle cx="387" cy="144" r="12" />
        <circle cx="437" cy="144" r="12" />
        <ellipse cx="412" cy="172" rx="30" ry="29" />
        <path d={FIGURE.armUp} />
        <ellipse cx="482" cy="142" rx="10" ry="11" />
      </g>
      <g opacity={shown('gestalt')} fill="none" stroke="#b9c3ba" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        <path d={FIGURE.trousers} />
        <path d={FIGURE.boots} />
        <path d={FIGURE.armDown} />
        <path d={FIGURE.jacket} />
        <circle cx="387" cy="144" r="12" />
        <circle cx="437" cy="144" r="12" />
        <ellipse cx="412" cy="172" rx="30" ry="29" />
        <path d={FIGURE.armUp} />
        <ellipse cx="482" cy="142" rx="10" ry="11" />
        <path d={FIGURE.details} opacity="0.6" />
      </g>

      {/* Dienstausweis an der Hüfte: vorne von der herabhängenden Hand verdeckt */}
      <rect x="358" y="322" width="48" height="26" rx="2" fill="#7e877f" />
      <g opacity={shown('ausweis')}>
        <rect x="358" y="322" width="48" height="26" rx="2" fill="#dfe6df" />
        <text x="363" y="340" className="pa-svg-mono" fontSize="14" fontWeight="700" fill="#141815">7138</text>
      </g>
      <ellipse cx="366" cy="333" rx="14" ry="15" fill="#1b1f1c" />
      <ellipse cx="366" cy="333" rx="14" ry="15" fill="none" stroke="#b9c3ba" strokeWidth="1.5" opacity={shown('gestalt')} />
      <ellipse cx="384" cy="335" rx="26" ry="16" fill="#fff" opacity={glint * 0.85} filter="blur(2px)" />

      {/* Vitrine mit Spiegelung */}
      <rect x="608" y="238" width="176" height="256" fill="#4f5650" stroke="#2f3530" strokeWidth="4" />
      <rect x="620" y="250" width="152" height="186" fill="#3b4842" />
      <rect x="640" y="400" width="34" height="30" fill="#56605a" />
      <circle cx="715" cy="410" r="18" fill="#5c6862" />
      <g opacity={shown('spiegelung') * 0.95} transform="translate(1348 0) scale(-1 1)">
        <path d="M640 380 C636 352 650 318 674 306 L700 306 C718 316 724 350 720 380 Z" fill="#26302b" opacity="0.6" />
        <rect x="648" y="320" width="52" height="28" rx="2" fill="#cdd8d6" />
        <text x="652" y="328" className="pa-svg-mono" fontSize="5.5" fill="#26302b">AUSWEIS</text>
        <text x="653" y="342" className="pa-svg-mono" fontSize="14" fontWeight="700" fill="#18201c">7138</text>
        <ellipse cx="688" cy="335" rx="15" ry="17" fill="#26302b" />
      </g>
      <path d="M630 430 L700 252 M660 436 L734 252 M740 436 L770 360" stroke="#dfe9e5" strokeWidth="6" opacity="0.08" />

      {/* Bildstörung */}
      <rect width="800" height="500" fill="url(#pa-scan)" opacity="0.4" />
      <rect width="800" height="500" fill="url(#pa-vignette)" />
    </>
  );
}

/** Stufe 1 von BW-02: Aufnahme bearbeiten und Auffälligkeiten markieren. */
export function PhotoAnalysis({ found, completed, onFound, onComplete }: Props) {
  const [settings, setSettings] = useState<PhotoSettings>({ exposure: 15, contrast: 30, denoise: false });
  const [zoom, setZoom] = useState(1);
  const [message, setMessage] = useState<{ text: string; tone: 'ok' | 'faint' | 'miss' } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const total = K2_PHOTO_DETAILS.length;
  const foundIds = completed ? K2_PHOTO_DETAILS.map((d) => d.id) : found;

  const vis: Record<string, number> = Object.fromEntries(K2_PHOTO_DETAILS.map((d) => [d.id, d.visibility(settings)]));
  vis.__exposure = settings.exposure;

  const filter = `brightness(${(0.12 + (settings.exposure / 100) * 1.6).toFixed(3)}) contrast(${(0.45 + (settings.contrast / 100) * 1.35).toFixed(3)})`;

  const mark = (e: MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    const hit: PhotoDetail | undefined = K2_PHOTO_DETAILS.find(
      (d) => p.x >= d.area.x && p.x <= d.area.x + d.area.w && p.y >= d.area.y && p.y <= d.area.y + d.area.h,
    );
    if (!hit) return setMessage({ text: K2_PHOTO_TEXT.miss, tone: 'miss' });
    if (foundIds.includes(hit.id)) return setMessage({ text: K2_PHOTO_TEXT.again, tone: 'faint' });
    if (vis[hit.id] < VISIBLE_ENOUGH) return setMessage({ text: K2_PHOTO_TEXT.faint, tone: 'faint' });
    const next = [...foundIds, hit.id];
    onFound(next);
    setMessage({ text: `${hit.label} gesichert.`, tone: 'ok' });
    if (next.length === total) onComplete();
  };

  const set = (patch: Partial<PhotoSettings>) => setSettings((s) => ({ ...s, ...patch }));
  const ordered = K2_PHOTO_DETAILS.filter((d) => foundIds.includes(d.id));

  return (
    <section className="pa" aria-labelledby="pa-label">
      <header className="pa__head">
        <span id="pa-label" className="pa__label mono">{K2_PHOTO_TEXT.label}</span>
        <span className={`pa__count mono${foundIds.length === total ? ' pa__count--ok' : ''}`} aria-live="polite">
          {K2_PHOTO_TEXT.found(foundIds.length, total)}
        </span>
      </header>
      {!completed && <p className="pa__instruction">{K2_PHOTO_TEXT.instruction}</p>}

      <div className="pa__frame">
        <div className="pa__viewport">
          <svg
            ref={svgRef}
            className="pa__image"
            viewBox="0 0 800 500"
            style={{ width: `${zoom * 100}%`, filter }}
            onClick={mark}
            role="img"
            aria-label="Originalaufnahme der Kamera G-04 aus dem Geschenkarchiv"
          >
            <Scene vis={vis} found={foundIds} />
            <rect width="800" height="500" filter="url(#pa-noise)" opacity={settings.denoise ? 0.05 : 0.3} pointerEvents="none" />
            {ordered.map((d) => (
              <g key={d.id} className="pa__marker" pointerEvents="none">
                <circle cx={d.mark.x} cy={d.mark.y} r="15" />
                <text x={d.mark.x} y={d.mark.y + 4} textAnchor="middle" className="pa-svg-mono" fontSize="11">
                  {K2_PHOTO_DETAILS.indexOf(d) + 1}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="pa__hud mono" aria-hidden>
          <span><i className="pa__rec" /> CAM G-04 · Geschenkarchiv</span>
          <span>21.12. 20:24:08</span>
        </div>
      </div>

      <div className="pa__controls">
        <label className="pa__slider">
          <span className="mono">{K2_PHOTO_TEXT.exposure}<b>{settings.exposure}</b></span>
          <input type="range" min={0} max={100} value={settings.exposure} onChange={(e) => set({ exposure: Number(e.target.value) })} />
        </label>
        <label className="pa__slider">
          <span className="mono">{K2_PHOTO_TEXT.contrast}<b>{settings.contrast}</b></span>
          <input type="range" min={0} max={100} value={settings.contrast} onChange={(e) => set({ contrast: Number(e.target.value) })} />
        </label>
        <div className="pa__toggles">
          <button
            type="button"
            className={`pa__toggle mono${settings.denoise ? ' pa__toggle--on' : ''}`}
            aria-pressed={settings.denoise}
            onClick={() => set({ denoise: !settings.denoise })}
          >
            {K2_PHOTO_TEXT.denoise} · {settings.denoise ? 'An' : 'Aus'}
          </button>
          <div className="pa__zoom" role="group" aria-label={K2_PHOTO_TEXT.zoom}>
            {ZOOMS.map((z) => (
              <button key={z} type="button" className={`pa__toggle mono${zoom === z ? ' pa__toggle--on' : ''}`} aria-pressed={zoom === z} onClick={() => setZoom(z)}>
                {z}×
              </button>
            ))}
          </div>
        </div>
      </div>

      {message && !completed && (
        <p className={`pa__msg pa__msg--${message.tone}`} role="status">{message.text}</p>
      )}

      {ordered.length > 0 && (
        <ol className="pa__findings">
          {ordered.map((d) => (
            <li key={d.id}>
              <span className="pa__finding-no mono">{K2_PHOTO_DETAILS.indexOf(d) + 1}</span>
              <span><strong>{d.label}.</strong> {d.finding}</span>
            </li>
          ))}
        </ol>
      )}

      {completed && (
        <div className="pa__done" role="status">
          <p className="pa__done-title mono">✓ {K2_PHOTO_TEXT.doneTitle}</p>
          <p>{K2_PHOTO_TEXT.doneText}</p>
        </div>
      )}
    </section>
  );
}
