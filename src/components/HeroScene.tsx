import { useEffect, useState } from 'react';
import { asset } from '../data/inviteData';
import { HILLS_SVG, PALACE_SVG, TORAN_SVG, TOWN_SVG } from '../data/sceneSvgs';
import { SmartImage } from './Skeletons';
import { ScrollChevron } from './SvgSymbols';

interface HeroSceneProps {
  playing: boolean;
}

/**
 * 270vh sticky parallax Hero scene:
 * layered Udaipur hills, town skyline, backlit palace, left/right chhatris,
 * botanical foregrounds, swinging marigold toran (single on mobile to save 33.5KB DOM),
 * and two-stage animated copy.
 */
export function HeroScene({ playing }: HeroSceneProps) {
  const [wideToran, setWideToran] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 720px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 720px)');
    const onChange = () => setWideToran(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section
      className={`hero scene${playing ? ' play' : ''}`}
      id="hero"
      aria-label="Kajal weds Mihir"
    >
      <div className="stage">
        <div className="mist" aria-hidden="true" />

        <div
          className="ly hills"
          data-art="hills"
          data-y="-3"
          data-s=".04"
          data-m="6"
          dangerouslySetInnerHTML={{ __html: HILLS_SVG }}
        />

        <div
          className="ly town"
          data-art="town"
          data-y="-2"
          data-s=".08"
          data-m="10"
          dangerouslySetInnerHTML={{ __html: TOWN_SVG }}
        />

        <div
          className="ly palace"
          data-art="palace"
          data-y="0"
          data-s=".1"
          data-m="16"
          dangerouslySetInnerHTML={{ __html: PALACE_SVG }}
        />

        <div className="ground" aria-hidden="true" />

        <div className="ly chL" data-art="chhatri" data-x="-26" data-s=".18" data-m="26">
          <SmartImage src={asset('art/chhatri.webp')} alt="" aspectRatio="766 / 997" priority="high" variant="ghost" />
        </div>

        <div className="ly chR" data-art="chhatri" data-x="26" data-s=".18" data-m="26">
          <SmartImage src={asset('art/chhatri.webp')} alt="" aspectRatio="766 / 997" priority="high" variant="ghost" />
        </div>

        <div className="ly fgL" data-art="bananaLotus" data-x="-34" data-s=".3" data-m="40">
          <div className="sway">
            <SmartImage src={asset('art/banana-lotus.webp')} alt="" aspectRatio="269 / 476" priority="high" variant="ghost" />
          </div>
        </div>

        <div className="ly fgR" data-art="birdOfParadise" data-x="34" data-s=".3" data-m="40">
          <SmartImage src={asset('art/bird-of-paradise.webp')} alt="" aspectRatio="244 / 378" priority="high" variant="ghost" />
        </div>

        <div className="ly toran" data-y="-30" data-fade=".4,.7" data-m="20">
          <div data-art="toran" dangerouslySetInnerHTML={{ __html: TORAN_SVG }} />
          {wideToran && <div data-art="toran" dangerouslySetInnerHTML={{ __html: TORAN_SVG }} />}
        </div>

        <div className="txt hero-txt" data-y="-24" data-fade=".14,.38" data-m="8">
          <p className="invocation">Together with their families</p>
          <h1 className="names">
            <span className="w w1">Kajal</span>
            <span className="amp">weds</span>
            <span className="w w2">Mihir</span>
          </h1>
          <p className="hashtag">#TheMKStory</p>
          <div className="cue">
            <span>Scroll</span>
            <ScrollChevron />
          </div>
        </div>

        <div className="txt hero-txt2" data-y="-16" data-m="8" style={{ opacity: 0 }}>
          <svg className="flourish" aria-hidden="true">
            <use href="#div" />
          </svg>
          <p className="lead tagline">
            Are getting married under the full moon, and the celebration is incomplete without you
          </p>
        </div>
      </div>
    </section>
  );
}
