import { useEffect, useRef, useState } from 'react'
import Intro from './components/Intro.jsx'
import MusicButton from './components/MusicButton.jsx'
import SaveTheDate from './components/SaveTheDate.jsx'
import Gallery from './components/Gallery.jsx'
import { Blessing, Celebrations, Compliments, Couple, Hero, Story, Venue } from './components/Sections.jsx'

const skipIntro =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  (import.meta.env.DEV && new URLSearchParams(location.search).has('skipIntro'))

// Dev only: ?shot shows every section at once for full-page screenshots
if (import.meta.env.DEV && new URLSearchParams(location.search).has('shot')) document.documentElement.classList.add('shot')

const SECTIONS = [
  ['hero', Hero],
  ['blessing', Blessing],
  ['date', SaveTheDate],
  ['couple', Couple],
  ['story', Story],
  ['moments', Gallery],
  ['events', Celebrations],
  ['venue', Venue],
  ['family', Compliments],
]
// Dev only: ?only=<section id> renders just that section (for screenshots)
const only = import.meta.env.DEV && new URLSearchParams(location.search).get('only')

export default function App() {
  const [introDone, setIntroDone] = useState(skipIntro)
  const music = useRef(null)

  useEffect(() => {
    document.body.style.overflow = introDone ? '' : 'hidden'
  }, [introDone])

  return (
    <>
      {!introDone && <Intro onOpen={() => music.current?.play()} onDone={() => { window.scrollTo(0, 0); setIntroDone(true) }} />}
      <MusicButton ref={music} visible={introDone} />
      <main className={introDone ? '' : 'invisible'}>
        {introDone && SECTIONS.filter(([id]) => !only || id === only).map(([id, C]) => <C key={id} />)}
      </main>
    </>
  )
}
