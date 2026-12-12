import type { CSSProperties } from 'react';
import type { EventIconType } from '../data/inviteData';

/**
 * Hidden SVG symbol definitions (`#div` lotus divider and `#mandala` 8-petal emblem)
 * referenced across sections via `<use href="#div" />` and `<use href="#mandala" />`.
 */
export function SvgSprites() {
  return (
    <svg style={{ display: 'none' }} aria-hidden="true">
      <defs>
        <symbol id="div" viewBox="0 0 170 26">
          <path
            d="M4 15 H49 M58 15 H68 M102 15 H112 M121 15 H166"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <circle cx="53.5" cy="15" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="116.5" cy="15" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.15" />
          <path
            d="M85 4 C89 9 89 14 85 17 C81 14 81 9 85 4 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M84.2 17 C77.5 16 71.5 12 69.5 8 C75.5 8.5 80.8 12.2 84.2 17 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M85.8 17 C92.5 16 98.5 12 100.5 8 C94.5 8.5 89.2 12.2 85.8 17 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M66 19.2 Q85 22.8 104 19.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M74 22 H96"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </symbol>

        <symbol id="mandala" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="40" cy="40" r="12.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="40" cy="40" r="7.5" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="40" cy="40" r="3.4" fill="currentColor" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 40 40)`}>
              <path
                d="M40 5 C46 14 47 22 40 27.5 C33 22 34 14 40 5 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <circle cx="40" cy="18.5" r="1.2" fill="currentColor" />
            </g>
          ))}
        </symbol>
      </defs>
    </svg>
  );
}

/**
 * Full moon disc with warm radial halo and subtle lunar craters,
 * shared between the opener gate and the fixed travelling moon.
 */
export function MoonArtwork({ idPrefix = 'mn' }: { idPrefix?: string }) {
  const haloId = `${idPrefix}Halo`;
  const discId = `${idPrefix}Disc`;
  const softId = `${idPrefix}Soft`;

  return (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <radialGradient id={haloId}>
          <stop offset=".28" stopColor="#fff2cf" stopOpacity=".5" />
          <stop offset=".5" stopColor="#ffe7b0" stopOpacity=".14" />
          <stop offset="1" stopColor="#ffe7b0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={discId} cx=".4" cy=".36" r=".7">
          <stop offset="0" stopColor="#fffdf5" />
          <stop offset=".62" stopColor="#f7ebcb" />
          <stop offset="1" stopColor="#e4cc94" />
        </radialGradient>
        <filter id={softId}>
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <circle cx="150" cy="150" r="148" fill={`url(#${haloId})`} />
      <circle cx="150" cy="150" r="64" fill={`url(#${discId})`} />
      <g fill="#b9a678" fillOpacity=".28" filter={`url(#${softId})`}>
        <path d="M118 120c10-10 30-8 36 4s-6 22-20 22-24-14-16-26z" />
        <path d="M160 152c8-6 22-4 26 6s-4 18-14 18-20-14-12-24z" />
        <path d="M128 170c6-4 16-2 18 4s-4 12-10 12-12-10-8-16z" />
        <path d="M168 112c5-3 13-2 14 3s-3 9-8 9-9-8-6-12z" />
      </g>
      <g fill="none" stroke="#c8b382" strokeOpacity=".35">
        <circle cx="140" cy="186" r="5" />
        <circle cx="186" cy="132" r="3.5" />
        <circle cx="112" cy="150" r="3" />
      </g>
    </svg>
  );
}

export function WedsArrow({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      viewBox="0 0 70 14"
      aria-hidden="true"
      style={mirrored ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M0 7 H58 M62 7 L66 3 L70 7 L66 11 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function ScrollChevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6 9 L12 15 L18 9" />
    </svg>
  );
}

export function StoryMoonPhase({ phase }: { phase: 'crescent' | 'gibbous' | 'full' }) {
  return (
    <svg className="ph" viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22.0" cy="22.0" r="21.0" fill="#ffe7b0" fillOpacity=".12" />
      <circle cx="22.0" cy="22.0" r="18.0" fill="#f7ebcb" />
      {phase === 'crescent' && (
        <path
          d="M22.0 4.0 A18.0 18.0 0 0 0 22.0 40.0 A10.08 18.0 0 0 1 22.0 4.0 Z"
          fill="#141038"
          fillOpacity=".86"
        />
      )}
      {phase === 'gibbous' && (
        <path
          d="M22.0 4.0 A18.0 18.0 0 0 0 22.0 40.0 A1.80 18.0 0 0 0 22.0 4.0 Z"
          fill="#141038"
          fillOpacity=".86"
        />
      )}
      <circle cx="22.0" cy="22.0" r="18.0" fill="none" stroke="#e2b866" strokeOpacity=".6" />
    </svg>
  );
}

export function TicketMoonPhase({
  arcX,
  sweep,
}: {
  arcX: number | null;
  sweep: 0 | 1;
}) {
  return (
    <svg className="ph" viewBox="0 0 30 30" aria-hidden="true">
      <circle cx="15" cy="15" r="14" fill="#ffe7b0" fillOpacity=".12" />
      <circle cx="15" cy="15" r="11" fill="#f7ebcb" />
      {arcX !== null && (
        <path
          d={`M15 4 A11 11 0 0 0 15 26 A${arcX.toFixed(2)} 11 0 0 ${sweep} 15 4 Z`}
          fill="#141038"
          fillOpacity=".86"
        />
      )}
      <circle cx="15" cy="15" r="11" fill="none" stroke="#e2b866" strokeOpacity=".6" />
    </svg>
  );
}

const delay = (sec: string): CSSProperties => ({ ['--d' as string]: sec });

export function EventIconSvg({ type }: { type: EventIconType }) {
  switch (type) {
    case 'rings':
      return (
        <svg className="ico draw" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="26" cy="40" r="13" pathLength={1} style={delay('0.05s')} />
          <circle cx="40" cy="40" r="13" pathLength={1} style={delay('0.29s')} />
          <path d="M40 27 L35 21 L40 14 L45 21 Z" pathLength={1} style={delay('0.53s')} />
          <path d="M35 21 H45" pathLength={1} style={delay('0.77s')} />
          <path d="M50 12 L54 8 M52 17 H57 M47 9 V4" pathLength={1} style={delay('1.01s')} />
        </svg>
      );
    case 'mehendi':
      return (
        <svg className="ico draw" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M44 8 L56 20 L26 46 L18 46 L18 38 Z" pathLength={1} style={delay('0.05s')} />
          <path d="M40 14 L50 24" pathLength={1} style={delay('0.20s')} />
          <path d="M18 46 L12 52" pathLength={1} style={delay('0.35s')} />
          <path d="M12 52 C6 58 14 63 20 58 C25 54 31 57 30 61" pathLength={1} style={delay('0.50s')} />
          <circle cx="36" cy="57" r="1.5" pathLength={1} style={delay('0.65s')} />
          <circle cx="42" cy="54" r="1.5" pathLength={1} style={delay('0.80s')} />
          <path d="M8 20 C14 16 18 20 16 26 C12 26 8 24 8 20Z" pathLength={1} style={delay('0.95s')} />
          <path d="M14 30 C18 30 20 34 18 38" pathLength={1} style={delay('1.10s')} />
        </svg>
      );
    case 'haldi':
      return (
        <svg className="ico draw" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M8 34 H56 C54 48 44 54 32 54 C20 54 10 48 8 34 Z" pathLength={1} style={delay('0.05s')} />
          <path d="M24 54 L22 59 H42 L40 54" pathLength={1} style={delay('0.18s')} />
          <path d="M16 34 C20 27 44 27 48 34" pathLength={1} style={delay('0.32s')} />
          <circle cx="24" cy="22" r="5" pathLength={1} style={delay('0.45s')} />
          <circle cx="24" cy="22" r="2" pathLength={1} style={delay('0.58s')} />
          <circle cx="36" cy="18" r="6" pathLength={1} style={delay('0.72s')} />
          <circle cx="36" cy="18" r="2.4" pathLength={1} style={delay('0.85s')} />
          <circle cx="47" cy="25" r="4" pathLength={1} style={delay('0.98s')} />
          <path d="M14 42 C20 46 26 46 32 44" pathLength={1} style={delay('1.12s')} />
        </svg>
      );
    case 'sangeet':
      return (
        <svg className="ico draw" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 28 V44 C14 52 46 52 46 44 V28" pathLength={1} style={delay('0.05s')} />
          <ellipse cx="30" cy="28" rx="16" ry="5" pathLength={1} style={delay('0.18s')} />
          <path d="M14 32 L22 48 L30 33 L38 48 L46 32" pathLength={1} style={delay('0.32s')} />
          <path d="M53 8 V24" pathLength={1} style={delay('0.45s')} />
          <circle cx="50" cy="24" r="3" pathLength={1} style={delay('0.58s')} />
          <path d="M53 8 L59 11" pathLength={1} style={delay('0.72s')} />
          <path d="M8 8 V17" pathLength={1} style={delay('0.85s')} />
          <circle cx="6" cy="17" r="2.4" pathLength={1} style={delay('0.98s')} />
          <path d="M8 8 L13 10" pathLength={1} style={delay('1.12s')} />
        </svg>
      );
    case 'wedding':
      return (
        <svg className="ico draw" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 58 V26 M50 58 V26" pathLength={1} style={delay('0.05s')} />
          <path d="M10 26 H54" pathLength={1} style={delay('0.22s')} />
          <path d="M12 26 C12 14 26 10 32 4 C38 10 52 14 52 26" pathLength={1} style={delay('0.39s')} />
          <path d="M14 31 Q23 39 32 31 Q41 39 50 31" pathLength={1} style={delay('0.56s')} />
          <path d="M24 58 H40 L37 52 H27 Z" pathLength={1} style={delay('0.74s')} />
          <path d="M32 51 C26 45 30 40 32 34 C34 40 38 45 32 51Z" pathLength={1} style={delay('0.91s')} />
          <circle cx="32" cy="3" r="1.6" pathLength={1} style={delay('1.08s')} />
        </svg>
      );
    case 'reception':
      return (
        <svg className="ico draw" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M14 42 Q32 60 50 42 Z" pathLength={1} style={delay('0.05s')} />
          <path d="M28 51 L26 58 H38 L36 51" pathLength={1} style={delay('0.29s')} />
          <path d="M32 40 C26 32 30 24 32 16 C34 24 38 32 32 40Z" pathLength={1} style={delay('0.53s')} />
          <path d="M14 18 L10 14 M50 18 L54 14 M32 8 V3 M20 10 L18 6 M44 10 L46 6" pathLength={1} style={delay('0.77s')} />
          <path d="M8 30 L12 30 M10 28 V32 M52 30 H56 M54 28 V32" pathLength={1} style={delay('1.01s')} />
        </svg>
      );
  }
}
