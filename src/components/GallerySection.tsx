import { asset, PHOTOS } from '../data/inviteData';
import { SmartImage } from './Skeletons';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section className="gallery rv" aria-label="Photo gallery">
      <div className="hb px" data-art="hummingbird" data-x="-26" data-y="4">
        <SmartImage src={asset('art/hummingbird.webp')} alt="" aspectRatio="190 / 126" variant="ghost" priority="low" />
      </div>

      <div className="panel">
        <h2>Our Moments</h2>
        <p className="lead">A few of our favourite memories</p>
      </div>

      <div className="reel" id="reel">
        {PHOTOS.map((photo, idx) => (
          <figure key={photo.id}>
            <div
              className="frame-arch"
              data-photo={photo.id}
              onClick={() => onOpenLightbox(idx)}
            >
              <SmartImage
                src={photo.src}
                alt={photo.alt}
                style={{ objectPosition: photo.objectPosition }}
                skeletonRounded="14px"
                priority="low"
              />
            </div>
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
