import { useEffect, useRef, useState } from 'react'
import { Heading, Reveal, Section } from './Decor.jsx'
import { saveTheDate, weddingAt } from '../data/extra.js'

function ScratchCard({ revealed, onReveal, children }) {
  const canvas = useRef(null)
  const drawing = useRef(false)

  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const dpr = window.devicePixelRatio || 1
    const { width, height } = c.getBoundingClientRect()
    c.width = width * dpr
    c.height = height * dpr
    const ctx = c.getContext('2d')
    ctx.scale(dpr, dpr)
    const g = ctx.createLinearGradient(0, 0, width, height)
    g.addColorStop(0, '#a8812f'); g.addColorStop(0.35, '#ffe7b0'); g.addColorStop(0.6, '#e2b866'); g.addColorStop(1, '#ffcf7a')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, width, height)
    // foil sparkle
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.35})`
      ctx.fillRect(Math.random() * width, Math.random() * height, 1.5, 1.5)
    }
    ctx.globalCompositeOperation = 'destination-out'
    // Write the label once the web font is ready, unless scratching has started
    document.fonts.load('22px "Marcellus"').finally(() => {
      ctx.save()
      ctx.globalCompositeOperation = 'source-atop'
      ctx.fillStyle = '#7a4a1a'
      ctx.font = '22px "Marcellus", serif'
      ctx.textAlign = 'center'
      ctx.fillText('SCRATCH TO REVEAL', width / 2, height / 2 + 7)
      ctx.restore()
    })
  }, [])

  const scratch = (e) => {
    if (!drawing.current || revealed) return
    const c = canvas.current
    const r = c.getBoundingClientRect()
    const ctx = c.getContext('2d')
    ctx.beginPath()
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2)
    ctx.fill()
  }

  const checkCleared = () => {
    drawing.current = false
    const c = canvas.current
    const data = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
    let clear = 0
    for (let i = 3; i < data.length; i += 64) if (data[i] === 0) clear++
    if (clear / (data.length / 64) > 0.45) onReveal()
  }

  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl">
      {children}
      <canvas
        ref={canvas}
        aria-hidden
        className={`absolute inset-0 h-full w-full touch-none cursor-grab transition-opacity duration-700 ${revealed ? 'pointer-events-none opacity-0' : ''}`}
        onPointerDown={(e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e) }}
        onPointerMove={scratch}
        onPointerUp={checkCleared}
        onPointerCancel={checkCleared}
      />
    </div>
  )
}

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    done: diff === 0,
    parts: [
      ['Days', Math.floor(diff / 864e5)],
      ['Hours', Math.floor(diff / 36e5) % 24],
      ['Mins', Math.floor(diff / 6e4) % 60],
      ['Secs', Math.floor(diff / 1e3) % 60],
    ],
  }
}

export default function SaveTheDate() {
  const [revealed, setRevealed] = useState(false)
  const { done, parts } = useCountdown(weddingAt)

  return (
    <Section id="date">
      <Heading eyebrow="Mark your calendar" title="Save the Date" />
      <Reveal>
        <ScratchCard revealed={revealed} onReveal={() => setRevealed(true)}>
          <div className="glass rounded-2xl px-6 py-8">
            <p className="text-xl italic text-moon/80">{saveTheDate.weekday}</p>
            <p className="gold-text font-serif text-7xl font-semibold leading-none sm:text-8xl">{saveTheDate.day}</p>
            <p className="mt-2 text-2xl tracking-[0.3em] uppercase text-gold-soft">{saveTheDate.month}</p>
            <p className="text-xl tracking-[0.4em] text-moon/80">{saveTheDate.year}</p>
            <p className="mt-3 text-sm italic text-moon/60">{saveTheDate.note}</p>
          </div>
        </ScratchCard>
        {!revealed && (
          <button type="button" onClick={() => setRevealed(true)} className="mt-4 text-sm italic text-moon/60 underline underline-offset-4 hover:text-gold">
            Can't scratch? Tap here to reveal
          </button>
        )}
      </Reveal>

      <Reveal delay={150} className={`mt-12 transition-opacity duration-700 ${revealed ? '' : 'opacity-40'}`}>
        {done ? (
          <Reveal variant="write"><p className="gold-text px-2 font-script text-5xl leading-snug">Just married!</p></Reveal>
        ) : (
          <div className="mx-auto grid max-w-md grid-cols-4 gap-3">
            {parts.map(([label, v], i) => (
              <Reveal variant="pop" delay={i * 120} key={label} className="glass rounded-xl py-4">
                <div className="font-serif text-3xl font-semibold tabular-nums text-moon sm:text-4xl">{revealed ? String(v).padStart(2, '0') : '--'}</div>
                <div className="eyebrow mt-1 text-[0.65rem]">{label}</div>
              </Reveal>
            ))}
          </div>
        )}
      </Reveal>
    </Section>
  )
}
