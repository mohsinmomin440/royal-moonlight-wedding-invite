import { asset, STORY_CHAPTERS, STORY_PHOTO } from '../data/inviteData';
import { SmartImage } from './Skeletons';
import { StoryMoonPhase } from './SvgSymbols';

interface StorySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function StorySection({ onOpenLightbox }: StorySectionProps) {
  return (
    <section className="story rv" aria-label="Our story">
      <div className="pavilion">
        <div className="pv-glow" aria-hidden="true" />
        <figure
          className="frame-arch"
          id="storyPhoto"
          data-photo="story"
          onClick={() => onOpenLightbox(0)}
        >
          <SmartImage
            src={STORY_PHOTO.src}
            alt={STORY_PHOTO.alt}
            style={{ objectPosition: STORY_PHOTO.objectPosition }}
            skeletonRounded="0px"
            priority="low"
          />
        </figure>
        <div className="pv-art" data-art="storyFrame">
          <SmartImage src={asset('art/chhatri.webp')} alt="" aspectRatio="766 / 997" variant="ghost" priority="low" />
        </div>
      </div>

      <div className="panel chapters">
        <h2 style={{ justifySelf: 'center', marginBottom: '18px' }}>Our Story</h2>
        {STORY_CHAPTERS.map((ch) => (
          <div className="chapter" key={ch.id}>
            <StoryMoonPhase phase={ch.moonPhase} />
            <div>
              <h3>{ch.heading}</h3>
              <p>{ch.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
