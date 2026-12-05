import { useEffect, useMemo, useRef, useState } from 'react'

const VARIANT = { up: 'reveal', write: 'reveal-write', pop: 'reveal-pop', none: '' }

// variant: 'up' (fade up), 'write' (pen-stroke wipe), 'pop' (scale in), 'none' (just adds .in for children)
export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`${VARIANT[variant]} ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

// Seeded so the sky doesn't reshuffle between renders
export function Stars({ count = 70, className = '' }) {
  const stars = useMemo(() => {
    let s = 7
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: count }, () => ({
      x: rnd() * 100, y: rnd() * 100, r: rnd() * 1.6 + 0.6, d: 2 + rnd() * 4, delay: rnd() * 4,
    }))
  }, [count])
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {stars.map((st, i) => (
        <span
          key={i}
          className="star absolute rounded-full bg-moon"
          style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.r * 2, height: st.r * 2, '--d': `${st.d}s`, '--delay': `${st.delay}s` }}
        />
      ))}
    </div>
  )
}

export function Moon({ size = 200, className = '' }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden>
      <defs>
        <radialGradient id="moonFace" cx="40%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="70%" stopColor="#f6e7bf" />
          <stop offset="100%" stopColor="#e3c98d" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="url(#moonFace)" />
      <g fill="#d9bf86" opacity="0.45">
        <circle cx="70" cy="80" r="14" />
        <circle cx="128" cy="62" r="8" />
        <circle cx="120" cy="125" r="18" />
        <circle cx="78" cy="138" r="7" />
        <circle cx="150" cy="104" r="5" />
      </g>
    </svg>
  )
}

// Lotus-and-line divider (original SVG)
export function Divider({ className = '' }) {
  return (
    <div aria-hidden className={`draw flex items-center justify-center gap-3 text-gold ${className}`}>
      <svg viewBox="0 0 110 4" className="h-1 w-20 sm:w-28" stroke="currentColor" strokeWidth="1"><line x1="110" y1="2" x2="0" y2="2" /></svg>
      <svg viewBox="0 0 64 32" className="h-6 w-12" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M32 28 C26 20 26 10 32 3 C38 10 38 20 32 28Z" />
        <path d="M32 28 C22 26 15 18 14 10 C22 12 29 18 32 28Z" />
        <path d="M32 28 C42 26 49 18 50 10 C42 12 35 18 32 28Z" />
        <path d="M32 28 C20 30 9 27 3 20 C12 18 24 22 32 28Z" />
        <path d="M32 28 C44 30 55 27 61 20 C52 18 40 22 32 28Z" />
      </svg>
      <svg viewBox="0 0 110 4" className="h-1 w-20 sm:w-28" stroke="currentColor" strokeWidth="1"><line x1="0" y1="2" x2="110" y2="2" /></svg>
    </div>
  )
}

export function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-[580px] px-5 py-20 text-center sm:py-24 ${className}`}>
      {children}
    </section>
  )
}

export function Heading({ eyebrow, title, sub }) {
  return (
    <Reveal variant="none" className="mb-10">
      {eyebrow && <Reveal><p className="eyebrow mb-3">{eyebrow}</p></Reveal>}
      <Reveal variant="write" delay={150}>
        <h2 className="gold-text shimmer px-2 font-script text-5xl leading-snug sm:text-6xl">{title}</h2>
      </Reveal>
      {sub && <Reveal delay={400}><p className="mt-2 text-lg italic text-moon/75">{sub}</p></Reveal>}
      <Divider className="mt-5" />
    </Reveal>
  )
}

// Small gold birds crossing the sky (original SVG)
export function Birds({ flock = [
  { top: '18%', t: '22s', delay: '0s', s: 1 },
  { top: '24%', t: '22s', delay: '0.6s', s: 0.7 },
  { top: '14%', t: '26s', delay: '9s', s: 0.8 },
  { top: '30%', t: '30s', delay: '15s', s: 0.6 },
] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {flock.map((b, i) => (
        <svg
          key={i}
          viewBox="0 0 40 20"
          className="fly absolute left-0 w-11 text-gold/90"
          style={{ top: b.top, '--t': b.t, '--delay': b.delay, '--s': b.s }}
        >
          <g className="flap" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M2 8 Q10 0 20 10 Q30 0 38 8" />
          </g>
        </svg>
      ))}
    </div>
  )
}

// Hanging brass diya lamp that swings from a chain (original SVG)
export function Lamp({ chain = 90, className = '', style }) {
  return (
    <div aria-hidden className={`swing pointer-events-none absolute top-0 ${className}`} style={style}>
      <svg viewBox={`0 0 40 ${chain + 60}`} width="40" height={chain + 60}>
        <line x1="20" y1="0" x2="20" y2={chain} stroke="#e2b866" strokeWidth="1" strokeDasharray="3 3" />
        <g transform={`translate(0 ${chain})`}>
          <path d="M8 4 L32 4 L28 0 L12 0Z" fill="#a8812f" />
          <path d="M4 6 Q20 34 36 6Z" fill="#e2b866" />
          <path d="M8 8 Q20 26 32 8" fill="none" stroke="#a8430a" strokeWidth="1.5" />
          <circle cx="20" cy="30" r="2.5" fill="#a8812f" />
          <path d="M18 33 L22 33 L20 44Z" fill="#a8812f" />
          <g className="flicker">
            <ellipse cx="20" cy="-4" rx="9" ry="12" fill="#ffcf7a" opacity="0.25" />
            <path d="M20 -12 Q26 -2 20 3 Q14 -2 20 -12Z" fill="#ffb347" />
            <path d="M20 -7 Q23 -1 20 2 Q17 -1 20 -7Z" fill="#fff2cf" />
          </g>
        </g>
      </svg>
    </div>
  )
}
