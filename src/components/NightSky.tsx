import type { RefObject } from 'react';
import { STARFIELD_SVG } from '../data/sceneSvgs';
import { MoonArtwork } from './SvgSymbols';

interface NightSkyProps {
  duskRef: RefObject<HTMLDivElement | null>;
  starfieldRef: RefObject<HTMLDivElement | null>;
  moonRef: RefObject<HTMLDivElement | null>;
  moonVisible: boolean;
}

/**
 * Fixed night sky background: indigo gradient, variable dusk/dawn glow,
 * parallax twinkling starfield SVG, and the fixed travelling full moon.
 */
export function NightSky({ duskRef, starfieldRef, moonRef, moonVisible }: NightSkyProps) {
  return (
    <>
      <div className="sky-fixed" id="sky" aria-hidden="true" />
      <div className="sky-fixed" id="dusk" ref={duskRef} aria-hidden="true" />
      <div
        className="sky-fixed"
        id="starfield"
        ref={starfieldRef}
        data-art="stars"
        aria-hidden="true"
        style={{ transform: 'translate3d(0px, 0px, 0px) scale(1.1)' }}
        dangerouslySetInnerHTML={{ __html: STARFIELD_SVG }}
      />
      <div
        id="moon"
        ref={moonRef}
        data-art="moon"
        aria-hidden="true"
        className={moonVisible ? 'on' : undefined}
      >
        <MoonArtwork idPrefix="mn" />
      </div>
    </>
  );
}
