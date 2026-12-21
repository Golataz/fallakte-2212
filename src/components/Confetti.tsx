import { useEffect, useRef } from 'react';

const COLORS = ['#d9b978', '#c4a56d', '#f3e6c4', '#a63d32', '#efab8f', '#8aa77b'];
const DURATION = 5200;

interface Piece {
  x: number; y: number; vx: number; vy: number;
  size: number; angle: number; spin: number; flip: number; flipSpeed: number;
  color: string; star: boolean;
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

/** Einmaliger Konfettiregen aus der Bildmitte (Papierschnipsel und Sterne). Entfällt bei reduzierter Bewegung. */
export function Confetti({ className }: { className?: string }) {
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

    const spread = Math.min(w, 900);
    const pieces: Piece[] = Array.from({ length: w < 600 ? 90 : 150 }, () => {
      const dir = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
      const speed = 0.35 + Math.random() * 0.75;
      return {
        x: w / 2, y: h * 0.45,
        vx: Math.cos(dir) * speed * spread, vy: Math.sin(dir) * speed * h * 0.95,
        size: 5 + Math.random() * 5,
        angle: Math.random() * Math.PI * 2, spin: (Math.random() - 0.5) * 7,
        flip: Math.random() * Math.PI * 2, flipSpeed: 4 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        star: Math.random() < 0.22,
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
      ctx.globalAlpha = Math.min(1, (DURATION - t) / 1200);
      for (const p of pieces) {
        // Luftwiderstand bremst den Wurf, danach sinken die Schnipsel gleichmäßig.
        p.vx *= Math.exp(-1.7 * dt);
        p.vy = p.vy * Math.exp(-1.7 * dt) + 420 * dt;
        p.x += (p.vx + Math.sin(p.flip) * 18) * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;
        p.flip += p.flipSpeed * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, p.star ? 1 : Math.cos(p.flip));
        ctx.fillStyle = p.color;
        if (p.star) drawStar(ctx, p.size);
        else ctx.fillRect(-p.size / 2, -p.size * 0.8, p.size, p.size * 1.6);
        ctx.restore();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
