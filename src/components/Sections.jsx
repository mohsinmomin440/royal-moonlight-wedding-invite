import { img } from '../asset.js'
import { couple, events, family, mantra, opening, mapsLink } from '../data/content.js'
import { blessingLine, contact, couplePhoto, hero, inviteLine, story, venue } from '../data/extra.js'
import { Birds, Divider, Heading, Lamp, Moon, Reveal, Section, Stars } from './Decor.jsx'

const langFont = { sa: 'font-devanagari', hi: 'font-devanagari' }

export function Hero() {
  return (
    <header className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-center">
      <Stars count={90} />
      <Birds />
      <div className="bob absolute top-16 right-6 sm:right-[18%]"><Moon size={110} className="moon-glow opacity-95" /></div>
      <Lamp chain={70} className="left-[8%]" />
      <Lamp chain={130} className="left-[22%] hidden sm:block" style={{ animationDelay: '-2s' }} />
      <Lamp chain={50} className="right-[30%] hidden sm:block" style={{ animationDelay: '-0.8s' }} />
      <Reveal><p className="eyebrow">{hero.together}</p></Reveal>
      <h1 className="mt-6 font-script text-7xl leading-[1.15] sm:text-8xl">
        <Reveal variant="write" delay={300}><span className="gold-text shimmer block px-3">{couple.groom}</span></Reveal>
        <Reveal variant="pop" delay={1500}><span className="gold-text block text-5xl sm:text-6xl">&amp;</span></Reveal>
        <Reveal variant="write" delay={1900}><span className="gold-text shimmer block px-3">{couple.bride}</span></Reveal>
      </h1>
      <Reveal delay={3200}>
        <p className="mx-auto mt-8 max-w-md text-xl italic text-moon/85">{hero.line}</p>
      </Reveal>
      <a href="#blessing" className="absolute bottom-8 flex flex-col items-center gap-2 text-moon/70">
        <span className="eyebrow">Scroll</span>
        <span className="relative h-10 w-6 rounded-full border border-moon/50">
          <span className="scroll-cue absolute top-2 left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-gold" />
        </span>
      </a>
    </header>
  )
}

export function Blessing() {
  return (
    <Section id="blessing">
      <Reveal>
        <div className="bob mx-auto grid h-32 w-32 place-items-center rounded-full bg-moon shadow-[0_0_45px_rgba(251,243,220,0.45)]">
          <img src={img('logo.webp')} alt="" className="h-24 w-24 object-contain" />
        </div>
        <p className="gold-text mt-6 font-gujarati text-3xl font-semibold">{mantra.ganesh}</p>
      </Reveal>
      <Reveal delay={150} className="mt-6 font-gujarati text-lg leading-relaxed text-moon/85">
        {opening.shloka.map((l) => <p key={l}>{l}</p>)}
      </Reveal>
      <Reveal delay={300} className="mt-6 font-gujarati text-base text-gold-soft/90">
        {mantra.kuldevi.map((l) => <p key={l}>{l}</p>)}
      </Reveal>
      <Divider className="my-8" />
      <Reveal delay={400}><p className="mx-auto max-w-lg text-xl italic text-moon/80">{blessingLine}</p></Reveal>
    </Section>
  )
}

function Person({ role, name, parents, delay }) {
  return (
    <Reveal delay={delay} className="flex-1">
      <p className="eyebrow">{role}</p>
      <Reveal variant="write" delay={delay + 300}><p className="gold-text mt-2 px-3 font-script text-6xl leading-snug">{name}</p></Reveal>
      <p className="mt-2 text-lg italic text-moon/75">{parents}</p>
    </Reveal>
  )
}

export function Couple() {
  return (
    <Section id="couple">
      <Reveal><p className="mx-auto max-w-lg text-xl italic text-moon/80">{inviteLine}</p></Reveal>
      <Reveal delay={150} className="relative mx-auto my-12 w-64 sm:w-72">
        <div className="aspect-[3/4] overflow-hidden rounded-t-full border-2 border-gold/60 p-2">
          <div className="h-full w-full overflow-hidden rounded-t-full bg-midnight">
            {couplePhoto ? (
              <img src={`${import.meta.env.BASE_URL}photos/${couplePhoto}`} alt={`${couple.groom} and ${couple.bride}`} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center px-6 text-sm italic text-moon/50">Couple photo</div>
            )}
          </div>
        </div>
        <img src={img('marigold.webp')} alt="" className="bob absolute -bottom-6 -left-8 w-20" />
        <img src={img('marigold.webp')} alt="" className="bob absolute -right-8 -bottom-6 w-20 -scale-x-100 [animation-delay:-2s]" />
      </Reveal>
      <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start">
        <Person role="The Groom" name={opening.groom.name} parents={opening.groom.parents} delay={0} />
        <img src={img('ampersand.webp')} alt="&" className="h-16 self-center opacity-80 invert-[0.85] sepia" />
        <Person role="The Bride" name={opening.bride.name} parents={opening.bride.parents} delay={150} />
      </div>
    </Section>
  )
}

export function Story() {
  return (
    <Section id="story">
      <Heading eyebrow="How it all began" title="Our Story" />
      <ol className="relative mx-auto max-w-xl border-l border-gold/40 pl-8 text-left">
        {story.map((s, i) => (
          <Reveal as="li" key={i} delay={i * 120} className="relative mb-12 last:mb-0">
            <Reveal variant="pop" delay={i * 120 + 300} className="absolute top-1.5 -left-[2.4rem]">
              <span className="block h-4 w-4 rounded-full border-2 border-gold bg-rust shadow-[0_0_12px_rgba(226,184,102,0.7)]" />
            </Reveal>
            <p className="eyebrow">{s.when}</p>
            <h3 className="mt-1 text-2xl font-semibold text-gold-soft">{s.title}</h3>
            <p className="mt-2 text-lg leading-relaxed text-moon/80">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

// Cards pin one after another and pile up as you scroll, each a little lower than the last
function EventCard({ e, i }) {
  return (
    <div className="sticky" style={{ top: `${72 + i * 14}px` }}>
    <Reveal className="ev-card flex min-h-[22rem] flex-col rounded-2xl p-6 text-center">
      <p className="eyebrow">Janam {e.janam} · {e.era}</p>
      <h3 className="gold-text mt-3 font-script text-4xl leading-tight">{e.title}</h3>
      {e.subtitle && <p className="italic text-moon/70">{e.subtitle}</p>}
      <p className="mt-3 text-lg font-semibold text-moon">{e.date}</p>
      {e.dateNote && <p className="text-sm italic text-moon/60">{e.dateNote}</p>}
      <ul className="mt-3 space-y-1 text-moon/85">
        {e.schedule.map((s) => (
          <li key={s.label}>
            <span className="text-gold-soft">{s.label}</span> — {s.time}
            {s.note && <span className="block text-sm italic text-moon/60">{s.note}</span>}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-moon/75">
        <span>Dress code: {e.dressCode.label}</span>
        {e.dressCode.colors.map((c) => (
          <span key={c} className="h-3.5 w-3.5 rounded-full border border-moon/40" style={{ background: c }} />
        ))}
      </div>
      <div className="mt-4 grow text-sm text-moon/70">{e.venue.map((l) => <p key={l}>{l}</p>)}</div>
      <a href={mapsLink(e.venue)} target="_blank" rel="noreferrer" className="mt-4 text-sm tracking-widest text-gold uppercase underline-offset-4 hover:underline">
        View on map →
      </a>
    </Reveal>
    </div>
  )
}

export function Celebrations() {
  return (
    <Section id="events">
      <Heading eyebrow="Saptabandhan" title="The Celebrations" sub="Seven janams, seven celebrations, one love" />
      <div className="flex flex-col gap-[40vh] pb-[10vh]">
        {events.map((e, i) => <EventCard key={e.id} e={e} i={i} />)}
      </div>
    </Section>
  )
}

export function Venue() {
  return (
    <Section id="venue">
      <Heading eyebrow="Where" title="The Venue" />
      <Reveal className="glass relative overflow-hidden rounded-2xl px-6 py-10">
        <img src={img('peacock.webp')} alt="" className="pointer-events-none absolute -bottom-4 -left-6 w-28 opacity-80" />
        <p className="text-3xl font-semibold text-gold-soft">{venue.name}</p>
        <p className="mt-1 text-lg text-moon/80">{venue.address}</p>
        <p className="mx-auto mt-4 max-w-sm italic text-moon/65">{venue.note}</p>
        <a
          href={mapsLink([venue.name, venue.address])}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-full bg-gradient-to-r from-[#a8812f] via-[#ffe7b0] to-gold px-8 py-3 font-semibold tracking-wider text-night shadow-lg transition-transform hover:scale-105"
        >
          Open in Google Maps
        </a>
      </Reveal>
    </Section>
  )
}

export function Compliments() {
  return (
    <footer className="relative overflow-hidden pb-24">
      <Stars count={50} />
      <Section id="family">
        <Heading eyebrow={family.title} title="With Best Compliments From" />
        <ul className="space-y-4">
          {family.couples.map((pair, i) => (
            <Reveal as="li" key={pair[0]} delay={(i % 3) * 80} className="text-lg">
              <p className="text-moon">{pair[0]}</p>
              <p className="text-moon/70">{pair[1]}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10">
          <Reveal variant="write"><p className="gold-text px-2 font-script text-4xl leading-snug">{family.awaits}</p></Reveal>
          <p className="mt-4 italic text-moon/70">{family.note}</p>
        </Reveal>
        <Divider className="my-10" />
        <Reveal>
          <Reveal variant="write"><p className="gold-text px-2 font-script text-5xl leading-snug">Your presence means the world to us</p></Reveal>
          <p className="mt-6 text-moon/70">
            Need help finding the way? Call {contact.name} on{' '}
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-gold underline-offset-4 hover:underline">{contact.phone}</a>
          </p>
          <div className="bob mx-auto mt-10 w-fit"><Moon size={70} className="moon-glow" /></div>
          <p className="mt-4 font-script text-3xl text-gold-soft">{couple.groom} &amp; {couple.bride}</p>
        </Reveal>
      </Section>
    </footer>
  )
}
