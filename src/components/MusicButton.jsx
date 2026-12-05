import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { music } from '../data/content.js'

const MusicButton = forwardRef(function MusicButton({ visible }, ref) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [broken, setBroken] = useState(false)

  const play = () => {
    const a = audio.current
    if (!a) return
    a.volume = music.volume
    a.play().then(() => setPlaying(true)).catch(() => {})
  }
  useImperativeHandle(ref, () => ({ play }))

  const toggle = () => {
    const a = audio.current
    if (a.paused) play()
    else { a.pause(); setPlaying(false) }
  }

  return (
    <>
      <audio ref={audio} src={`${import.meta.env.BASE_URL}${music.src}`} loop preload="auto" onError={() => setBroken(true)} />
      {visible && !broken && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="glass fixed right-4 bottom-4 z-40 grid h-12 w-12 place-items-center rounded-full text-xl text-gold shadow-lg"
        >
          <span className={playing ? 'animate-spin [animation-duration:4s]' : ''}>♪</span>
          {!playing && <span className="absolute h-7 w-px rotate-45 bg-gold" />}
        </button>
      )}
    </>
  )
})
export default MusicButton
