import { useEffect, type RefObject } from 'react';

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

interface ChandniMotionOptions {
  duskRef: RefObject<HTMLDivElement | null>;
  starfieldRef: RefObject<HTMLDivElement | null>;
  moonRef: RefObject<HTMLDivElement | null>;
}

/**
 * Event-driven, zero-thrash "Chandni" scroll & pointer choreography:
 * - Caches DOM element references (no per-frame querySelectorAll)
 * - Batches all layout reads before all DOM writes
 * - Runs rAF only while scrolling, resizing, or pointer-lerping (0 idle CPU on phones)
 */
export function useChandniMotion({ duskRef, starfieldRef, moonRef }: ChandniMotionOptions) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rvObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            rvObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    const evObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('play');
            evObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    const observedRv = new WeakSet<Element>();
    const observedEv = new WeakSet<Element>();

    // Cached element references
    let heroEl: HTMLElement | null = null;
    let heroLayers: Array<{
      el: HTMLElement;
      dx: number;
      dy: number;
      ds: number;
      dm: number;
      fadeStart: number | null;
      fadeEnd: number | null;
    }> = [];
    let txt1: { el: HTMLElement; dy: number; dm: number } | null = null;
    let txt2: { el: HTMLElement; dy: number; dm: number } | null = null;
    let bands: Array<{
      el: HTMLElement;
      layers: Array<{ el: HTMLElement; dx: number; dy: number; dm: number }>;
    }> = [];
    let pxEls: Array<{ el: HTMLElement; dx: number; dy: number }> = [];
    let tickets: Array<{ tk: HTMLElement }> = [];
    let closingEl: HTMLElement | null = null;
    let lakeEl: HTMLElement | null = null;
    let cTxtEl: HTMLElement | null = null;

    const refreshRefs = () => {
      document.querySelectorAll('.rv').forEach((el) => {
        if (!observedRv.has(el)) {
          observedRv.add(el);
          rvObserver.observe(el);
        }
      });
      document.querySelectorAll('.ev').forEach((el) => {
        if (!observedEv.has(el)) {
          observedEv.add(el);
          evObserver.observe(el);
        }
      });

      heroEl = document.getElementById('hero');
      if (heroEl) {
        heroLayers = Array.from(heroEl.querySelectorAll<HTMLElement>('.ly')).map((el) => {
          let fadeStart: number | null = null;
          let fadeEnd: number | null = null;
          if (el.dataset.fade) {
            const parts = el.dataset.fade.split(',').map(Number);
            fadeStart = parts[0];
            fadeEnd = parts[1];
          }
          return {
            el,
            dx: parseFloat(el.dataset.x || '0'),
            dy: parseFloat(el.dataset.y || '0'),
            ds: parseFloat(el.dataset.s || '0'),
            dm: parseFloat(el.dataset.m || '0'),
            fadeStart,
            fadeEnd,
          };
        });
        const t1 = heroEl.querySelector<HTMLElement>('.hero-txt');
        txt1 = t1
          ? { el: t1, dy: parseFloat(t1.dataset.y || '-24'), dm: parseFloat(t1.dataset.m || '8') }
          : null;
        const t2 = heroEl.querySelector<HTMLElement>('.hero-txt2');
        txt2 = t2
          ? { el: t2, dy: parseFloat(t2.dataset.y || '-16'), dm: parseFloat(t2.dataset.m || '8') }
          : null;
      }

      bands = Array.from(document.querySelectorAll<HTMLElement>('.band')).map((band) => ({
        el: band,
        layers: Array.from(band.querySelectorAll<HTMLElement>('.ly')).map((ly) => ({
          el: ly,
          dx: parseFloat(ly.dataset.x || '0'),
          dy: parseFloat(ly.dataset.y || '0'),
          dm: parseFloat(ly.dataset.m || '0'),
        })),
      }));

      pxEls = Array.from(document.querySelectorAll<HTMLElement>('.px')).map((el) => ({
        el,
        dx: parseFloat(el.dataset.x || '0'),
        dy: parseFloat(el.dataset.y || '0'),
      }));

      tickets = Array.from(document.querySelectorAll<HTMLElement>('.ev'))
        .map((ev) => ({ tk: ev.querySelector<HTMLElement>('.tk')! }))
        .filter((x) => Boolean(x.tk));

      closingEl = document.querySelector<HTMLElement>('.closing');
      lakeEl = closingEl ? closingEl.querySelector<HTMLElement>('.ly.lake') : null;
      cTxtEl = closingEl ? closingEl.querySelector<HTMLElement>('.closing-txt') : null;
    };

    refreshRefs();

    let targetMx = 0;
    let targetMy = 0;
    let mx = 0;
    let my = 0;
    let rafId = 0;
    let needsUpdate = true;

    const schedule = () => {
      needsUpdate = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFrame);
      }
    };

    const mutationObserver = new MutationObserver(() => {
      refreshRefs();
      schedule();
    });
    const mainCard = document.querySelector('main.card');
    if (mainCard) {
      mutationObserver.observe(mainCard, { childList: true, subtree: true });
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetMx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetMy = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      schedule();
    };

    const onScrollOrResize = () => {
      schedule();
    };

    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    const updateFrame = () => {
      rafId = 0;
      const pointerMoving =
        !reducedMotion &&
        (Math.abs(targetMx - mx) > 0.002 || Math.abs(targetMy - my) > 0.002);

      if (!needsUpdate && !pointerMoving) {
        return;
      }
      needsUpdate = false;

      mx = lerp(mx, targetMx, 0.12);
      my = lerp(my, targetMy, 0.12);
      if (Math.abs(targetMx - mx) <= 0.002) mx = targetMx;
      if (Math.abs(targetMy - my) <= 0.002) my = targetMy;

      // ---------- PHASE 1: BATCHED READS ----------
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const docScrollH = document.documentElement.scrollHeight;
      const ms = Math.min(180, Math.round(vw * 0.36));

      const heroHeight = heroEl ? heroEl.offsetHeight : vh * 2.7;
      const bandRects = !reducedMotion ? bands.map((b) => b.el.getBoundingClientRect()) : [];
      const pxRects = !reducedMotion ? pxEls.map((p) => p.el.getBoundingClientRect()) : [];
      const ticketRects = tickets.map((t) => ({
        rect: t.tk.getBoundingClientRect(),
        h: Math.max(120, t.tk.offsetHeight),
      }));
      const closingRect = closingEl ? closingEl.getBoundingClientRect() : null;
      const closingHeight = closingEl ? closingEl.offsetHeight : vh * 1.9;

      // ---------- PHASE 2: BATCHED WRITES ----------
      const moonEl = moonRef.current;
      const duskEl = duskRef.current;
      const starEl = starfieldRef.current;

      if (moonEl) {
        moonEl.style.setProperty('--ms', `${ms}px`);
      }

      if (starEl && !reducedMotion) {
        const sy = -Math.min(70, scrollY * 0.008);
        starEl.style.transform = `translate3d(0px, ${sy.toFixed(1)}px, 0px) scale(1.1)`;
      }

      // 1. Hero parallax
      const heroRange = Math.max(1, heroHeight - vh);
      const heroProgress = clamp(scrollY / heroRange, 0, 1);

      if (heroEl && !reducedMotion && scrollY <= heroHeight + 100) {
        const easedX = heroProgress * (0.45 + 0.55 * heroProgress);
        for (const ly of heroLayers) {
          const tx = ly.dx * 0.01 * vw * easedX + mx * ly.dm;
          const ty = ly.dy * 0.01 * vh * heroProgress + my * ly.dm * 0.45;
          const sc = 1 + ly.ds * heroProgress;
          ly.el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), ${ty.toFixed(1)}px, 0px) scale(${sc.toFixed(3)})`;

          if (ly.fadeStart !== null && ly.fadeEnd !== null) {
            const op = clamp(
              (ly.fadeEnd - heroProgress) / Math.max(0.01, ly.fadeEnd - ly.fadeStart),
              0,
              1
            );
            ly.el.style.opacity = op.toFixed(3);
          }
        }

        if (txt1) {
          const ty = txt1.dy * 0.01 * vh * heroProgress + my * txt1.dm * 0.45;
          const tx = mx * txt1.dm;
          const op = clamp((0.38 - heroProgress) / (0.38 - 0.14), 0, 1);
          txt1.el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0px)`;
          txt1.el.style.opacity = op.toFixed(3);
        }

        if (txt2) {
          const fadeIn = clamp((heroProgress - 0.24) / 0.18, 0, 1);
          const fadeOut = clamp((0.94 - heroProgress) / 0.16, 0, 1);
          const op = fadeIn * fadeOut;
          const ty =
            txt2.dy * 0.01 * vh * clamp((heroProgress - 0.25) / 0.75, 0, 1) + my * txt2.dm * 0.45;
          const tx = mx * txt2.dm;
          txt2.el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0px)`;
          txt2.el.style.opacity = op.toFixed(3);
        }
      }

      // 2. Garden Bands parallax
      if (!reducedMotion) {
        for (let i = 0; i < bands.length; i++) {
          const rect = bandRects[i];
          if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue;
          const bp = clamp((vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh + rect.height), -1, 1);

          for (const ly of bands[i].layers) {
            const tx = ly.dx * 0.004 * vw * bp + mx * ly.dm;
            const ty = ly.dy * 0.01 * vh * bp + my * ly.dm * 0.45;
            ly.el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), ${ty.toFixed(1)}px, 0px) scale(1)`;
          }
        }

        // 3. `.px` elements
        for (let i = 0; i < pxEls.length; i++) {
          const rect = pxRects[i];
          if (rect.bottom < -vh || rect.top > vh * 2) continue;
          const { el, dx, dy } = pxEls[i];
          const remain = clamp((rect.top - vh * 0.36) / (vh * 0.68), 0, 1);
          const tx = dx * 0.01 * vw * remain;
          const ty = dy * 0.01 * vh * remain;
          el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0px)`;
        }
      }

      // 4. Sticky Event Tickets stacking
      for (let i = 0; i < tickets.length; i++) {
        const currTk = tickets[i].tk;
        const currRect = ticketRects[i].rect;
        if (currRect.bottom < -vh || currRect.top > vh * 2) continue;

        let cover = 0;
        if (i < tickets.length - 1) {
          const nextRect = ticketRects[i + 1].rect;
          const currH = ticketRects[i].h;
          const stackGap = 12;
          cover = clamp((currRect.top + currH - nextRect.top) / (currH - stackGap), 0, 1);
        }
        currTk.style.setProperty('--cover', cover.toFixed(3));
        currTk.style.transform = `scale(${(1 - cover * 0.06).toFixed(4)})`;
        currTk.style.filter = `brightness(${(1 - cover * 0.35).toFixed(3)})`;
      }

      // 5. Closing, Dusk & Travelling Moon
      let closeProg = 0;
      let closingStartY = docScrollH - vh * 1.9;
      if (closingRect) {
        closingStartY = scrollY + closingRect.top;
        closeProg = clamp((vh - closingRect.top) / Math.max(1, closingHeight), 0, 1);

        if (!reducedMotion && closingRect.top < vh * 1.3) {
          if (lakeEl) {
            const ty = -4 * 0.01 * vh * closeProg + my * 5;
            const tx = mx * 12;
            const sc = 1 + 0.08 * closeProg;
            lakeEl.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), ${ty.toFixed(1)}px, 0px) scale(${sc.toFixed(3)})`;
          }
          if (cTxtEl) {
            const ty = -12 * 0.01 * vh * closeProg + my * 4;
            const tx = mx * 8;
            cTxtEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0px)`;
          }
        }
      }

      if (duskEl) {
        let duskVal = 0;
        if (heroProgress < 0.45) {
          duskVal = clamp(1 - heroProgress / 0.44, 0, 1);
        } else if (closingEl && scrollY + vh > closingStartY) {
          duskVal = 0.05 + closeProg * 0.25;
        }
        duskEl.style.setProperty('--dusk', duskVal.toFixed(3));
      }

      if (moonEl) {
        const centerX = vw / 2 - ms / 2;
        const heroEndY = heroRange;
        const midSpan = Math.max(1, closingStartY - vh * 0.55 - heroEndY);

        let moonX = centerX;
        let moonY = vh * 0.7 - ms / 2;
        let moonScale = 0.76;

        if (scrollY <= heroEndY) {
          const e =
            heroProgress < 0.5
              ? 2 * heroProgress * heroProgress
              : 1 - (-2 * heroProgress + 2) ** 2 / 2;
          const endX = centerX + Math.min(vw * 0.24, 300);
          const endY = vh * 0.12 - ms / 2;
          moonX = lerp(centerX, endX, e);
          moonY = lerp(vh * 0.7 - ms / 2, endY, e);
          moonScale = lerp(0.76, 0.618, e);
        } else if (scrollY < closingStartY - vh * 0.55) {
          const midP = clamp((scrollY - heroEndY) / midSpan, 0, 1);
          const startX = centerX + Math.min(vw * 0.24, 300);
          const swayTarget = centerX + Math.cos(midP * Math.PI * 3.0) * Math.min(vw * 0.34, 380);
          const blendIn = clamp(midP / 0.14, 0, 1);
          const blendOut = clamp((1 - midP) / 0.18, 0, 1);
          moonX = lerp(centerX, lerp(startX, swayTarget, blendIn), blendOut);
          moonY = vh * 0.11 - ms / 2 + Math.sin(midP * Math.PI * 2.5) * (vh * 0.035);
          moonScale = lerp(0.616, 0.8, 1 - blendOut);
        } else {
          moonX = centerX;
          moonY = lerp(vh * 0.15 - ms / 2, vh * 0.19 - ms / 2, closeProg);
          moonScale = lerp(0.8, 0.86, closeProg);
        }

        if (!reducedMotion) {
          moonX += mx * 9;
          moonY += my * 5;
        }

        moonEl.style.transform = `translate3d(${moonX.toFixed(1)}px, ${moonY.toFixed(1)}px, 0px) scale(${moonScale.toFixed(3)})`;
      }

      if (!reducedMotion && (Math.abs(targetMx - mx) > 0.002 || Math.abs(targetMy - my) > 0.002)) {
        schedule();
      }
    };

    schedule();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      rvObserver.disconnect();
      evObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [duskRef, starfieldRef, moonRef]);
}
