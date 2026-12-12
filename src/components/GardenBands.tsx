import type { CSSProperties } from 'react';
import { asset, BAND_A_FIREFLIES, BAND_B_FIREFLIES, type FireflyConfig } from '../data/inviteData';
import { HILLS_SVG, TOWN_SVG } from '../data/sceneSvgs';
import { SmartImage } from './Skeletons';

function FireflyLayer({ items }: { items: FireflyConfig[] }) {
  return (
    <div className="fireflies">
      {items.map((ff, idx) => {
        const style: CSSProperties = {
          left: ff.left,
          top: ff.top,
          animationDelay: ff.delay,
          ['--t' as string]: ff.t,
          ['--dx' as string]: ff.dx,
          ['--dy' as string]: ff.dy,
        };
        return <span key={idx} style={style} />;
      })}
    </div>
  );
}

/**
 * Illustrated garden band A: hills, banana tree with birds, rose tree,
 * peacock, and glowing fireflies.
 */
export function GardenBandA() {
  return (
    <div className="band bandA" aria-hidden="true">
      <div
        className="ly hills"
        data-art="hills"
        data-y="-4"
        data-m="6"
        dangerouslySetInnerHTML={{ __html: HILLS_SVG }}
      />
      <div className="ly bb" data-art="bananaBirds" data-y="-6" data-m="14">
        <div className="sway">
          <SmartImage src={asset('art/banana-birds.webp')} alt="" variant="ghost" priority="low" />
        </div>
      </div>
      <div className="ly rt" data-art="roseTree" data-y="-7" data-m="18">
        <div className="sway">
          <SmartImage src={asset('art/rose-tree.webp')} alt="" variant="ghost" priority="low" />
        </div>
      </div>
      <div className="ly pk" data-art="peacock" data-y="-8" data-x="10" data-m="28">
        <SmartImage src={asset('art/peacock.webp')} alt="" variant="ghost" priority="low" />
      </div>
      <FireflyLayer items={BAND_A_FIREFLIES} />
    </div>
  );
}

/**
 * Illustrated garden band B: Udaipur lit skyline, small tree, lattice urn,
 * pink lilies, tall fern, and glowing fireflies.
 */
export function GardenBandB() {
  return (
    <div className="band bandB" aria-hidden="true">
      <div
        className="ly town"
        data-art="town"
        data-y="-3"
        data-m="6"
        dangerouslySetInnerHTML={{ __html: TOWN_SVG }}
      />
      <div className="ly st" data-art="smallTree" data-y="-6" data-m="12">
        <div className="sway">
          <SmartImage src={asset('art/small-tree.webp')} alt="" variant="ghost" priority="low" />
        </div>
      </div>
      <div className="ly urn" data-art="urnFlowers" data-y="-7" data-m="16">
        <SmartImage src={asset('art/urn-flowers.webp')} alt="" variant="ghost" priority="low" />
      </div>
      <div className="ly rf" data-art="redFlowers" data-y="-10" data-m="26">
        <div className="sway">
          <SmartImage src={asset('art/red-flowers.webp')} alt="" variant="ghost" priority="low" />
        </div>
      </div>
      <div className="ly fe" data-art="fern" data-y="-12" data-m="30">
        <div className="sway">
          <SmartImage src={asset('art/fern.webp')} alt="" variant="ghost" priority="low" />
        </div>
      </div>
      <FireflyLayer items={BAND_B_FIREFLIES} />
    </div>
  );
}
