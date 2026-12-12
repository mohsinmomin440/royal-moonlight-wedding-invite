import { asset } from '../data/inviteData';
import { SmartImage } from './Skeletons';

export function GaneshSection() {
  return (
    <section className="ganesh rv" aria-label="Blessings">
      <div className="g-art" data-art="ganesh">
        <SmartImage
          src={asset('art/ganesh.webp')}
          alt="Lord Ganesha on a decorated altar"
          aspectRatio="520 / 379"
          priority="high"
        />
      </div>
      <div className="panel">
        <p className="mantra">|| Shree Ganeshay Namah ||</p>
        <svg className="divider" aria-hidden="true">
          <use href="#div" />
        </svg>
        <p className="lead">With the blessing of</p>
        <p className="blessing-elder">Sarla Sitaram Agarwal</p>
      </div>
    </section>
  );
}
