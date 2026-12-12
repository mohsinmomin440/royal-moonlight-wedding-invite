import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ImgHTMLAttributes,
  type ReactNode,
} from 'react';

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  aspectRatio?: string;
  skeletonRounded?: string;
  priority?: 'high' | 'low' | 'auto';
  variant?: 'card' | 'ghost';
}

/**
 * Progressive image wrapper with an aspect-locked royal midnight-gold shimmer skeleton
 * that eliminates layout shift and fades in smoothly once decoded.
 */
export function SmartImage({
  wrapperClassName = '',
  aspectRatio,
  skeletonRounded = '12px',
  priority = 'auto',
  variant = 'card',
  className = '',
  style,
  onLoad,
  onError,
  ...imgProps
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [imgProps.src]);

  const wrapperStyle: CSSProperties = aspectRatio ? { aspectRatio } : {};

  return (
    <span
      className={`smart-img-wrap ${loaded ? 'is-loaded' : 'is-loading'} ${wrapperClassName}`}
      style={wrapperStyle}
    >
      {!loaded && variant === 'card' && (
        <span
          className="skel-shimmer"
          aria-hidden="true"
          style={{ borderRadius: skeletonRounded }}
        />
      )}
      <img
        ref={imgRef}
        decoding="async"
        loading={priority === 'high' ? 'eager' : imgProps.loading ?? 'lazy'}
        fetchPriority={priority}
        className={`smart-img ${loaded ? 'loaded' : ''} ${className}`}
        style={style}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
        {...imgProps}
      />
    </span>
  );
}

interface LazySectionProps {
  fallback: ReactNode;
  children: ReactNode;
  rootMargin?: string;
}

/**
 * Defers heavy below-the-fold React.lazy chunks until within `rootMargin` of the viewport,
 * showing a zero-CLS royal skeleton placeholder before hydration and during chunk fetch.
 */
export function LazySection({
  fallback,
  children,
  rootMargin = '700px 0px',
}: LazySectionProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || shouldMount) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount, rootMargin]);

  if (!shouldMount) {
    return (
      <div ref={hostRef} className="w-full" aria-busy="true">
        {fallback}
      </div>
    );
  }

  return <Suspense fallback={fallback}>{children}</Suspense>;
}

export function BandSkeleton({ className }: { className: string }) {
  return (
    <div className={`band ${className} skel-band`} aria-hidden="true">
      <div className="skel-shimmer skel-band-glow" />
    </div>
  );
}

export function PatraSkeleton() {
  return (
    <section className="family" aria-hidden="true">
      <div className="page skel-card-ivory">
        <div className="skel-line skel-circle" style={{ width: 66, height: 66 }} />
        <div className="skel-line" style={{ width: 170, height: 14 }} />
        <div className="skel-line" style={{ width: '78%', height: 18 }} />
        <div className="skel-line" style={{ width: '56%', height: 18 }} />
        <div className="skel-line" style={{ width: 150, height: 42, marginTop: 10 }} />
        <div className="skel-line" style={{ width: 180, height: 14 }} />
        <div className="skel-line" style={{ width: 150, height: 42, marginTop: 10 }} />
        <div className="skel-line" style={{ width: 180, height: 14 }} />
      </div>
    </section>
  );
}

export function StorySkeleton() {
  return (
    <section className="story" aria-hidden="true">
      <div className="pavilion skel-panel-box">
        <div className="skel-shimmer" style={{ borderRadius: 24 }} />
      </div>
      <div className="panel chapters">
        <div className="skel-line" style={{ width: 150, height: 22, justifySelf: 'center', marginBottom: 18 }} />
        {[0, 1, 2].map((i) => (
          <div className="chapter" key={i}>
            <div className="skel-line skel-circle" style={{ width: 44, height: 44 }} />
            <div style={{ display: 'grid', gap: 8 }}>
              <div className="skel-line" style={{ width: 130, height: 12 }} />
              <div className="skel-line" style={{ width: '92%', height: 16 }} />
              <div className="skel-line" style={{ width: '72%', height: 16 }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GallerySkeleton() {
  return (
    <section className="gallery" aria-hidden="true">
      <div className="hb" />
      <div className="panel">
        <div className="skel-line" style={{ width: 160, height: 22 }} />
        <div className="skel-line" style={{ width: 220, height: 16 }} />
      </div>
      <div className="reel">
        <figure>
          <div className="frame-arch">
            <div className="skel-shimmer" />
          </div>
        </figure>
        <figure>
          <div className="frame-arch">
            <div className="skel-shimmer" />
          </div>
        </figure>
        <figure>
          <div className="frame-arch">
            <div className="skel-shimmer" />
          </div>
        </figure>
      </div>
    </section>
  );
}

export function CelebrationsSkeleton() {
  return (
    <section className="celebrations" aria-hidden="true">
      <div style={{ width: 250, height: 369 }} className="lady skel-panel-box">
        <div className="skel-shimmer" style={{ borderRadius: 24 }} />
      </div>
      <div className="panel">
        <div className="skel-line" style={{ width: 200, height: 22 }} />
        <div className="skel-line" style={{ width: 250, height: 16 }} />
      </div>
      <div className="fns">
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <div className="ev" key={k}>
            <div className="tk skel-card-ivory" style={{ minHeight: 236 }}>
              <div className="stub" style={{ background: 'rgba(42, 29, 82, 0.85)' }}>
                <div className="skel-line skel-circle" style={{ width: 30, height: 30 }} />
                <div className="skel-line" style={{ width: 36, height: 28 }} />
                <div className="skel-line" style={{ width: 52, height: 10 }} />
              </div>
              <div className="body" style={{ gap: 10 }}>
                <div className="skel-line" style={{ width: 42, height: 42 }} />
                <div className="skel-line" style={{ width: 160, height: 28 }} />
                <div className="skel-line" style={{ width: '80%', height: 14 }} />
                <div className="skel-line" style={{ width: 120, height: 24, borderRadius: 999 }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function VenueSkeleton() {
  return (
    <section className="venue-sec" aria-hidden="true">
      <div className="car" style={{ aspectRatio: '420 / 285' }} />
      <div className="venue panel">
        <div className="skel-line" style={{ width: 80, height: 12 }} />
        <div className="skel-line" style={{ width: 260, height: 20 }} />
        <div className="skel-line" style={{ width: 230, height: 16 }} />
        <div className="skel-line" style={{ width: 160, height: 34, borderRadius: 999 }} />
      </div>
    </section>
  );
}

export function ComplimentsSkeleton() {
  return (
    <section className="compliments-sec" aria-hidden="true">
      <div className="sprig" style={{ aspectRatio: '140 / 221' }} />
      <div className="panel">
        <div className="skel-line" style={{ width: 210, height: 12 }} />
        <div className="skel-line" style={{ width: 220, height: 16 }} />
        <div className="skel-line" style={{ width: 210, height: 16 }} />
        <div className="skel-line" style={{ width: 190, height: 16 }} />
      </div>
    </section>
  );
}

export function ClosingSkeleton() {
  return (
    <section className="closing" aria-hidden="true">
      <div className="scene">
        <div className="stage">
          <div className="skel-shimmer" style={{ opacity: 0.25 }} />
        </div>
      </div>
      <div className="closing-info">
        <div className="panel">
          <div className="skel-line" style={{ width: 280, height: 16 }} />
          <div className="skel-line" style={{ width: 230, height: 12 }} />
        </div>
      </div>
    </section>
  );
}
