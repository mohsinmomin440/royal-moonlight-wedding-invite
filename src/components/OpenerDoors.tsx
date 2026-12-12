import { LOGO_URL } from '../data/inviteData';
import { useRef, useState } from 'react';
import { MoonArtwork } from './SvgSymbols';

interface OpenerDoorsProps {
  onOpenStart: () => void;
  onRevealHero: () => void;
  onComplete: () => void;
  getMoonTargetRect: () => DOMRect | null;
}

/**
 * Full-screen eclipse opener gate ("Tap the moon to begin").
 * Features the recreated MK Royal Moonlight crest above the couple title,
 * parts the eclipse shadow on tap, and flies smoothly into the Hero scene.
 */
export function OpenerDoors({
  onOpenStart,
  onRevealHero,
  onComplete,
  getMoonTargetRect,
}: OpenerDoorsProps) {
  const [phase, setPhase] = useState<'idle' | 'open' | 'fly' | 'gone' | 'removed'>('idle');
  const oMoonRef = useRef<HTMLDivElement | null>(null);
  const [flyTransform, setFlyTransform] = useState<string | undefined>(undefined);

  if (phase === 'removed') return null;

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('open');
    onOpenStart();

    window.setTimeout(() => {
      const targetRect = getMoonTargetRect();
      const oMoonEl = oMoonRef.current;

      if (targetRect && oMoonEl) {
        const srcRect = oMoonEl.getBoundingClientRect();
        const dx = targetRect.left + targetRect.width / 2 - (srcRect.left + srcRect.width / 2);
        const dy = targetRect.top + targetRect.height / 2 - (srcRect.top + srcRect.height / 2);
        const scale = targetRect.width / srcRect.width;
        setFlyTransform(`translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`);
      }

      setPhase('fly');
      onRevealHero();
    }, 700);

    window.setTimeout(() => {
      setPhase('gone');
      onComplete();
    }, 1400);

    window.setTimeout(() => {
      setPhase('removed');
    }, 1950);
  };

  const cls = [
    'doors',
    phase !== 'idle' ? 'open' : '',
    phase === 'fly' || phase === 'gone' ? 'fly' : '',
    phase === 'gone' ? 'gone' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={cls}
      role="button"
      tabIndex={0}
      aria-label="Tap the moon to begin the wedding invitation"
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
      style={phase === 'gone' ? { opacity: 0, transition: 'opacity 0.55s ease' } : undefined}
    >
      <div className="door-seal">
        <img
          src={LOGO_URL}
          alt="Kajal & Mihir Royal Crest"
          className="mk-crest-opener"
          width={96}
          height={109}
          decoding="async"
          fetchPriority="high"
        />
        <span className="sh">Wedding Invitation</span>
        <span className="in">Kajal weds Mihir</span>
        <span className="sh tag">#TheMKStory</span>
      </div>

      <div
        ref={oMoonRef}
        className={`o-moon${phase === 'fly' || phase === 'gone' ? ' flying' : ''}`}
        style={flyTransform ? { transform: flyTransform } : undefined}
      >
        <div className="o-glow">
          <MoonArtwork idPrefix="op" />
        </div>
        <div className="o-shadow" aria-hidden="true" />
        <div className="o-ring" aria-hidden="true" />
        <div className="o-ring r2" aria-hidden="true" />
      </div>

      <span className="tap">Tap the moon to begin</span>
    </div>
  );
}
