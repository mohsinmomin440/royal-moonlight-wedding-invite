import { useState } from 'react'
import { Birds, Lamp, Moon, Stars } from './Decor.jsx'
import { couple } from '../data/content.js'

// "Tap the moon to begin": the moon swells until it fills the screen, then fades away.
export default function Intro({ onOpen, onDone }) {
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    onOpen()
    setTimeout(onDone, 1700)
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-night transition-opacity duration-700 ${opening ? 'opacity-0 delay-1000' : ''}`}
      style={{ background: 'radial-gradient(ellipse at 50% 45%, #2b2459, #141038 45%, #0b0a24 75%, #05041a)' }}
    >
      <Stars count={110} />
      <Birds />
      <Lamp chain={60} className="left-[10%]" />
      <Lamp chain={110} className="right-[12%]" style={{ animationDelay: '-1.5s' }} />
      <p className={`eyebrow relative transition-all duration-700 ${opening ? 'opacity-0' : ''}`}>The wedding of</p>
      <h1 className={`gold-text shimmer relative mt-3 px-4 text-center font-script text-5xl leading-snug transition-all duration-700 sm:text-7xl ${opening ? 'opacity-0 -translate-y-6' : ''}`}>
        {couple.groom} <span className="text-4xl sm:text-5xl">&amp;</span> {couple.bride}
      </h1>

      <button
        type="button"
        onClick={open}
        aria-label="Tap the moon to begin"
        className="relative mt-12 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold"
      >
        <span
          className="block transition-transform ease-in"
          style={{ transform: opening ? 'scale(14)' : 'scale(1)', transitionDuration: opening ? '1.6s' : '0s' }}
        >
          <Moon size={170} className="moon-glow float" />
        </span>
        {!opening && (
          <>
            <span className="ring pointer-events-none absolute inset-0 rounded-full border-2 border-gold-soft/70" />
            <span className="ring pointer-events-none absolute inset-0 rounded-full border border-gold-soft/50 [animation-delay:1.2s]" />
          </>
        )}
      </button>

      <p className={`relative mt-10 text-lg italic text-moon/80 transition-opacity duration-500 ${opening ? 'opacity-0' : 'animate-pulse'}`}>
        Tap the moon to begin
      </p>
    </div>
  )
}
