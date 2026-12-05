import { useEffect, useState } from 'react'
import { Heading, Reveal, Section } from './Decor.jsx'
import { gallery, galleryPlaceholders } from '../data/extra.js'

const photo = (name) => `${import.meta.env.BASE_URL}photos/${name}`

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const items = gallery.length ? gallery : Array.from({ length: galleryPlaceholders }, () => null)
  const real = gallery.length > 0

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <Section id="moments">
      <Heading eyebrow="Our Moments" title="Captured Memories" sub="A few of our favourite memories" />
      <div className="columns-2 gap-4">
        {items.map((name, i) => (
          <Reveal variant="pop" key={i} delay={(i % 2) * 150} className="mb-4 break-inside-avoid">
            {real ? (
              <button type="button" onClick={() => setOpen(i)} className="block w-full overflow-hidden rounded-xl border border-gold/30">
                <img src={photo(name)} alt="" loading="lazy" className="w-full transition-transform duration-700 hover:scale-105" />
              </button>
            ) : (
              <div className={`glass grid place-items-center rounded-xl text-sm italic text-moon/50 ${i % 2 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                Photo {i + 1}
              </div>
            )}
          </Reveal>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setOpen(null)}>
          <img src={photo(gallery[open])} alt="" className="max-h-[85vh] max-w-full rounded-lg" onClick={(e) => e.stopPropagation()} />
          <button type="button" aria-label="Close" className="absolute top-4 right-5 text-3xl text-moon" onClick={() => setOpen(null)}>✕</button>
          <button type="button" aria-label="Previous" className="absolute left-3 text-4xl text-moon" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + gallery.length) % gallery.length) }}>‹</button>
          <button type="button" aria-label="Next" className="absolute right-3 text-4xl text-moon" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % gallery.length) }}>›</button>
        </div>
      )}
    </Section>
  )
}
