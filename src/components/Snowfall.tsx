import { useEffect, useRef } from 'react';

const DURATION = 8000;
const GOLD = ['#d9b978', '#e8cf95', '#c4a56d'];

interface Flake {
  x: number; y: number; vy: number; sway: number; phase: number; size: number;
  angle: number; spin: number; kind: 'flake' | 'dot' | 'star'; color: string; twinkle: number;
}

/** Sechsarmige Schneeflocke mit kleinen Verästelungen. */
function drawFlake(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    const cx = Math.cos(a);
    const sy = Math.sin(a);
    ctx.moveTo(0, 0);
    ctx.lineTo(cx * r, sy * r);
    // Seitenäste bei 60 % der Armlänge
    const bx = cx * r * 0.6;
    const by = sy * r * 0.6;
    for (const d of [-1, 1]) {
      const b = a + d * 0.7;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(b) * r * 0.32, by + Math.sin(b) * r * 0.32);
    }
  }
  ctx.stroke();
}

function drawStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.42 : r;
    ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fill();
}

/** Einmaliger, sanfter Schneefall mit funkelnden goldenen Sternen. Entfällt bei reduzierter Bewegung. */
export function Snowfall({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const count = w < 600 ? 80 : 140;
    const flakes: Flake[] = Array.from({ length: count }, () => {
      const r = Math.random();
      const kind: Flake['kind'] = r < 0.45 ? 'flake' : r < 0.8 ? 'dot' : 'star';
      return {
        x: Math.random() * w,
        // Ein Teil schneit schon im Bild (sanft eingeblendet), der Rest kommt von oben nach.
        y: Math.random() * h * 1.2 - h * 0.5,
        vy: (kind === 'dot' ? 70 : 55) + Math.random() * 70,
        sway: 12 + Math.random() * 26,
        phase: Math.random() * Math.PI * 2,
        size: kind === 'flake' ? 5 + Math.random() * 7 : kind === 'star' ? 4 + Math.random() * 5 : 1.5 + Math.random() * 2.5,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 1.6,
        kind,
        color: kind === 'star' ? GOLD[Math.floor(Math.random() * GOLD.length)] : '#f6f1e6',
        twinkle: 2 + Math.random() * 3,
      };
    });

    let frame = 0;
    let last = performance.now();
    const start = last;
    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.04);
      last = now;
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      if (t > DURATION) return;
      const fade = Math.min(1, t / 500, (DURATION - t) / 1500);
      ctx.lineWidth = 1.3;
      ctx.lineCap = 'round';
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.phase += dt * 1.4;
        f.angle += f.spin * dt;
        const x = f.x + Math.sin(f.phase) * f.sway;
        ctx.save();
        ctx.translate(x, f.y);
        ctx.rotate(f.angle);
        if (f.kind === 'star') {
          ctx.globalAlpha = fade * (0.65 + 0.35 * Math.sin((t / 1000) * f.twinkle * Math.PI));
          ctx.shadowColor = 'rgba(232, 207, 149, 0.8)';
          ctx.shadowBlur = 8;
          ctx.fillStyle = f.color;
          drawStar(ctx, f.size);
        } else if (f.kind === 'flake') {
          ctx.globalAlpha = fade * 0.9;
          ctx.strokeStyle = f.color;
          drawFlake(ctx, f.size);
        } else {
          ctx.globalAlpha = fade * 0.75;
          ctx.fillStyle = f.color;
          ctx.beginPath();
          ctx.arc(0, 0, f.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
