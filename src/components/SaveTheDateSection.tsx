import { useCallback, useEffect, useRef, useState } from 'react';
import { TARGET_WEDDING_DATE } from '../data/inviteData';

interface SaveTheDateSectionProps {
  onRevealBurst: () => void;
}

function formatTwo(n: number) {
  return String(Math.max(0, n)).padStart(2, '0');
}

function getCountdown() {
  const diff = Math.max(0, TARGET_WEDDING_DATE - Date.now());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff / 3_600_000) % 24);
  const mins = Math.floor((diff / 60_000) % 60);
  const secs = Math.floor((diff / 1_000) % 60);
  return {
    days: String(days),
    hours: formatTwo(hours),
    mins: formatTwo(mins),
    secs: formatTwo(secs),
  };
}

/**
 * Interactive "Save the Date" scratch-off new moon + live lunar-phase countdown.
 */
export function SaveTheDateSection({ onRevealBurst }: SaveTheDateSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown);

  // Live countdown tick
  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Draw dark new-moon scratch foil once fonts & canvas are ready
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const paintFoil = () => {
      const size = 312;
      canvas.width = size;
      canvas.height = size;
      const cx = size / 2;
      const cy = size / 2;

      const grad = ctx.createRadialGradient(size * 0.36, size * 0.32, 12, cx, cy, size * 0.54);
      grad.addColorStop(0, '#221c54');
      grad.addColorStop(0.6, '#15113b');
      grad.addColorStop(1, '#0d0a27');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      // Subtle lunar craters matching reference foil texture
      const craters: Array<[number, number, number, number]> = [
        [108, 92, 16, 0.38],
        [192, 86, 11, 0.32],
        [214, 122, 18, 0.35],
        [92, 152, 12, 0.3],
        [164, 198, 22, 0.42],
        [124, 212, 14, 0.36],
        [198, 210, 9, 0.32],
        [136, 74, 8, 0.28],
        [228, 174, 11, 0.28],
        [76, 194, 7, 0.26],
      ];
      for (const [x, y, r, alpha] of craters) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(9, 7, 28, ${alpha})`;
        ctx.fill();
      }

      // Faint starlight grain
      ctx.fillStyle = 'rgba(248, 242, 228, 0.12)';
      for (let i = 0; i < 60; i++) {
        const rx = ((i * 73) % 280) + 16;
        const ry = ((i * 137) % 280) + 16;
        ctx.fillRect(rx, ry, 1.2, 1.2);
      }

      // Double hairline rim
      ctx.strokeStyle = 'rgba(226, 184, 102, 0.48)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, size / 2 - 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(248, 242, 228, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, size / 2 - 11, 0, Math.PI * 2);
      ctx.stroke();

      // Foil prompt text
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f8f2e4';
      ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Scratch the moon', cx, cy - 12);

      ctx.fillStyle = '#e2b866';
      ctx.font = '400 12px "Marcellus", "Times New Roman", serif';
      const label = 'TO REVEAL THE DATE'.split('').join('\u200A');
      ctx.fillText(label, cx, cy + 20);
    };

    paintFoil();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!revealed && strokeCountRef.current === 0) paintFoil();
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerReveal = useCallback(() => {
    setRevealed((prev) => {
      if (!prev) {
        onRevealBurst();
      }
      return true;
    });
  }, [onRevealBurst]);

  const checkScratchedPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    const cx = width / 2;
    const cy = height / 2;
    const rSq = (width * 0.44) ** 2;

    for (let y = 0; y < height; y += 6) {
      for (let x = 0; x < width; x += 6) {
        const dx = x - cx;
        const dy = y - cy;
        if (dx * dx + dy * dy <= rSq) {
          total++;
          const alpha = data[(y * width + x) * 4 + 3];
          if (alpha < 40) cleared++;
        }
      }
    }

    if (total > 0 && cleared / total >= 0.44) {
      triggerReveal();
    }
  }, [triggerReveal]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    if (lastPtRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPtRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      checkScratchedPercent();
    }
  };

  return (
    <section className="panel rv" aria-label="Wedding date">
      <p className="eyebrow">Save the Date</p>

      <div className="scratch" id="scratch">
        <div className="date-reveal" aria-live="polite">
          <span className="weekday">Tuesday</span>
          <span className="day">16</span>
          <span className="month">FEBRUARY 2027</span>
        </div>

        <canvas
          ref={canvasRef}
          id="foil"
          role="img"
          aria-label="A dark new moon. Scratch it to reveal the date"
          className={revealed ? 'done' : undefined}
          onPointerDown={(e) => {
            if (revealed) return;
            drawingRef.current = true;
            lastPtRef.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current || revealed) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
            lastPtRef.current = null;
            if (!revealed) checkScratchedPercent();
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
            lastPtRef.current = null;
          }}
        />
      </div>

      <button
        className="reveal-link"
        id="revealAll"
        type="button"
        hidden={revealed}
        onClick={triggerReveal}
      >
        Can&apos;t scratch? Tap here to reveal
      </button>

      <div className="countdown" aria-label="Countdown to the wedding">
        <div>
          <b id="cdD">{countdown.days}</b>
          <span>Days</span>
        </div>
        <div>
          <b id="cdH">{countdown.hours}</b>
          <span>Hours</span>
        </div>
        <div>
          <b id="cdM">{countdown.mins}</b>
          <span>Mins</span>
        </div>
        <div>
          <b id="cdS">{countdown.secs}</b>
          <span>Secs</span>
        </div>
      </div>
    </section>
  );
}
