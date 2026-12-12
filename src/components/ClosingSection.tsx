import { useEffect, useRef } from 'react';
import { RSVP_CONTACTS, LOGO_URL } from '../data/inviteData';
import { LAKE_PALACE_SVG } from '../data/sceneSvgs';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const SPARK_COLORS = ['#ffd27a', '#f2a77e', '#fff2cf', '#e2b866', '#f6dfa4'];

/**
 * Closing scene: 190vh sticky stage featuring celebratory fireworks canvas (`#fw`),
 * mirrored Udaipur Lake Palace SVG with lit water reflection, closing script message,
 * and final travel/stay contact panel.
 */
export function ClosingSection() {
  const closingRef = useRef<HTMLElement | null>(null);
  const fwCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = fwCanvasRef.current;
    const section = closingRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let sparks: Spark[] = [];
    let rafId = 0;
    let active = false;
    let nextBurstAt = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || window.innerWidth;
      const h = rect.height || window.innerHeight;
      // Place fireworks on left or right upper sky flanks to frame the moon & script
      const onLeft = Math.random() < 0.5;
      const cx = onLeft ? w * (0.1 + Math.random() * 0.22) : w * (0.68 + Math.random() * 0.22);
      const cy = h * (0.12 + Math.random() * 0.26);
      const count = 44 + Math.floor(Math.random() * 24);
      const primaryColor = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.1 + Math.random() * 2.1;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 58 + Math.random() * 26,
          color: Math.random() < 0.7 ? primaryColor : '#fff2cf',
          size: 1.3 + Math.random() * 1.4,
        });
      }
    };

    const tick = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      if (active && now >= nextBurstAt) {
        spawnBurst();
        nextBurstAt = now + 1100 + Math.random() * 1200;
      }

      sparks = sparks.filter((s) => s.life < s.maxLife);
      for (const s of sparks) {
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + 0.022;
        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (active || sparks.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        active = visible;
        if (visible && rafId === 0) {
          nextBurstAt = performance.now() + 150;
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );

    resize();
    window.addEventListener('resize', resize);
    observer.observe(section);

    return () => {
      window.removeEventListener('resize', resize);
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="closing" id="closing" ref={closingRef} aria-label="Closing">
      <div className="scene">
        <div className="stage">
          <canvas id="fw" ref={fwCanvasRef} aria-hidden="true" />
          <div
            className="ly lake"
            data-art="lakePalace"
            data-y="-4"
            data-s=".08"
            data-m="12"
            dangerouslySetInnerHTML={{ __html: LAKE_PALACE_SVG }}
          />
          <div className="txt closing-txt" data-y="-12" data-m="8">
            <svg className="divider" aria-hidden="true">
              <use href="#div" />
            </svg>
            <p className="script">We eagerly await your presence and blessings</p>
          </div>
        </div>
      </div>

      <div className="closing-info">
        <div className="panel">
          <img
            src={LOGO_URL}
            alt="Kajal & Mihir Wedding Crest"
            className="mk-crest-closing"
            width={70}
            height={80}
            loading="lazy"
            decoding="async"
          />
          <p className="eyebrow">RSVP / Contact</p>
          {RSVP_CONTACTS.length > 0 ? (
            <ul className="rsvp-list">
              {RSVP_CONTACTS.map((c) => (
                <li key={c.phone}>
                  <span className="rsvp-name">{c.name}</span>
                  <a href={`tel:${c.phone.replace(/\s+/g, '')}`}>{c.phone}</a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="note">Contact details will be shared soon.</p>
          )}
          <p className="rsvp-tag">#TheMKStory</p>
        </div>
      </div>
    </section>
  );
}
