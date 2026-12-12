import { asset } from '../data/inviteData';
import { SmartImage } from './Skeletons';

export function VenueSection() {
  return (
    <section className="venue-sec rv" aria-label="Venue">
      <div className="car px" data-art="car" data-x="-46">
        <SmartImage src={asset('art/car.webp')} alt="" aspectRatio="420 / 285" variant="ghost" priority="low" />
      </div>

      <div className="venue panel">
        <p className="eyebrow">Venue</p>
        <div className="place">To be announced</div>
        <p>15th &amp; 16th February 2027</p>
        <p className="note">
          Venue details and directions will be shared with you soon.
        </p>
      </div>
    </section>
  );
}

export function ComplimentsSection() {
  return (
    <section className="compliments-sec rv" aria-label="With best compliments from">
      <div className="sprig" data-art="orangeFlowers">
        <SmartImage src={asset('art/orange-flowers.webp')} alt="" aspectRatio="140 / 221" variant="ghost" priority="low" />
      </div>

      <div className="panel">
        <p className="eyebrow">With Best Compliments From</p>
        <p className="compliments">
          {
            'Sarla Sitaram Agarwal\nKavita & Rajeev Agarwal\nParul & Manish Rachh\nThe Agarwal & Rachh Parivar'
          }
        </p>
      </div>
    </section>
  );
}
