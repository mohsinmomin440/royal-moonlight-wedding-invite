import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  rx: number;
  ry: number;
  color: string;
  alpha: number;
  burst: boolean;
}

export interface PetalsHandle {
  burst: () => void;
}

interface PetalsCanvasProps {
  active: boolean;
}

const PETAL_COLORS = ['#e85a71', '#f2a77e', '#f6dfa4', '#fff2d6'];

function makePetal(w: number, h: number, burst = false): Petal {
  if (burst) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.6 + Math.random() * 4.2;
    return {
      x: w * 0.5 + (Math.random() - 0.5) * 140,
      y: h * 0.45 + (Math.random() - 0.5) * 80,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.09,
      rx: 4 + Math.random() * 4,
      ry: 2.2 + Math.random() * 2.2,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      alpha: 0.9,
      burst: true,
    };
  }

  return {
    x: Math.random() * w,
    y: -20 - Math.random() * h,
    vx: (Math.random() - 0.5) * 0.6,
    vy: 0.55 + Math.random() * 0.85,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.03,
    rx: 3.6 + Math.random() * 3.4,
    ry: 1.9 + Math.random() * 2,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    alpha: 0.55 + Math.random() * 0.35,
    burst: false,
  };
}

/**
 * Fixed full-viewport canvas (`#petals`) rendering gently falling petals
 * plus a celebratory petal burst when the Save the Date moon is revealed.
 * Stays idle (0 CPU) while the opener gate covers the screen.
 */
export const PetalsCanvas = forwardRef<PetalsHandle, PetalsCanvasProps>(function PetalsCanvas(
  { active },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const petalsRef = useRef<Petal[]>([]);

  useImperativeHandle(ref, () => ({
    burst() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const burstCount = w < 720 ? 28 : 42;
      for (let i = 0; i < burstCount; i++) {
        petalsRef.current.push(makePetal(w, h, true));
      }
    },
  }));

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const baseCount = window.innerWidth < 720 ? 18 : 28;
    petalsRef.current = Array.from({ length: baseCount }, () =>
      makePetal(window.innerWidth, window.innerHeight, false)
    );

    let rafId = 0;
    const tick = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const next: Petal[] = [];
      for (const p of petalsRef.current) {
        if (p.burst) {
          p.vy += 0.06;
          p.vx *= 0.99;
          p.alpha -= 0.008;
        } else {
          p.x += Math.sin(now * 0.001 + p.rot) * 0.35;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.burst && (p.alpha <= 0.02 || p.y > h + 30)) {
          continue;
        }
        if (!p.burst && p.y > h + 24) {
          p.y = -18;
          p.x = Math.random() * w;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        next.push(p);
      }

      petalsRef.current = next;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  return <canvas id="petals" ref={canvasRef} aria-hidden="true" />;
});
