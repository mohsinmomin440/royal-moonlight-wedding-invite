import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { CelebrationsSection } from './components/CelebrationsSection';
import { ClosingSection } from './components/ClosingSection';
import { FamilySection } from './components/FamilySection';
import { GallerySection } from './components/GallerySection';
import { GaneshSection } from './components/GaneshSection';
import { GardenBandA, GardenBandB } from './components/GardenBands';
import { HeroScene } from './components/HeroScene';
import { MusicButton } from './components/MusicButton';
import { NightSky } from './components/NightSky';
import { OpenerDoors } from './components/OpenerDoors';
import { PetalsCanvas, type PetalsHandle } from './components/PetalsCanvas';
import { SaveTheDateSection } from './components/SaveTheDateSection';
import { StorySection } from './components/StorySection';
import { ComplimentsSection, VenueSection } from './components/VenueAndCompliments';
import { SvgSprites } from './components/SvgSymbols';
import { asset, PHOTOS } from './data/inviteData';
import { useChandniMotion } from './hooks/useChandniMotion';

const Lightbox = lazy(() =>
  import('./components/Lightbox').then((m) => ({ default: m.Lightbox }))
);

const IDLE_PREWARM_IMAGES = [
  asset('art/ganesh.webp'),
  asset('art/banana-birds.webp'),
  asset('art/rose-tree.webp'),
  asset('art/peacock.webp'),
  asset('art/parrot.webp'),
  asset('art/rose-tree-small.webp'),
  asset('art/fern.webp'),
  asset('photos/1.jpg'),
  asset('art/hummingbird.webp'),
  asset('photos/2.jpg'),
  asset('photos/3.jpg'),
  asset('art/small-tree.webp'),
  asset('art/urn-flowers.webp'),
  asset('art/red-flowers.webp'),
  asset('art/lady-chhatri.webp'),
  asset('art/orange-flowers.webp'),
  asset('art/car.webp'),
];

export function App() {
  const [heroPlaying, setHeroPlaying] = useState(false);
  const [moonVisible, setMoonVisible] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const duskRef = useRef<HTMLDivElement | null>(null);
  const starfieldRef = useRef<HTMLDivElement | null>(null);
  const moonRef = useRef<HTMLDivElement | null>(null);
  const petalsRef = useRef<PetalsHandle | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useChandniMotion({ duskRef, starfieldRef, moonRef });

  // Ensure body starts locked while opener gate is up and unlocks when opened
  useEffect(() => {
    document.body.classList.add('locked');
    return () => {
      document.body.classList.remove('locked');
    };
  }, []);

  // Warm below-the-fold images silently on browser idle so mobile scrolling stays instantaneous
  useEffect(() => {
    let cancelled = false;
    const warmBatch = (start: number) => {
      if (cancelled || start >= IDLE_PREWARM_IMAGES.length) return;
      const end = Math.min(start + 3, IDLE_PREWARM_IMAGES.length);
      for (let i = start; i < end; i++) {
        const img = new Image();
        img.decoding = 'async';
        img.src = IDLE_PREWARM_IMAGES[i];
      }
      window.setTimeout(() => warmBatch(end), 320);
    };

    const timer = window.setTimeout(() => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
        .requestIdleCallback;
      if (ric) {
        ric(() => warmBatch(0));
      } else {
        warmBatch(0);
      }
    }, 850);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    setMusicPlaying(true);
    if (audio) {
      audio.play().catch(() => {});
    }
  }, []);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    setMusicPlaying((prev) => {
      const next = !prev;
      if (audio) {
        if (next) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      }
      return next;
    });
  }, []);

  const handleOpenerStart = useCallback(() => {
    startMusic();
  }, [startMusic]);

  const handleOpenerReveal = useCallback(() => {
    setMoonVisible(true);
    setHeroPlaying(true);
  }, []);

  const handleOpenerComplete = useCallback(() => {
    document.body.classList.remove('locked');
    setMoonVisible(true);
    setHeroPlaying(true);
  }, []);

  const getMoonTargetRect = useCallback(() => {
    return moonRef.current ? moonRef.current.getBoundingClientRect() : null;
  }, []);

  const handleRevealBurst = useCallback(() => {
    petalsRef.current?.burst();
  }, []);

  const handlePrevPhoto = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + PHOTOS.length) % PHOTOS.length));
  }, []);

  const handleNextPhoto = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % PHOTOS.length));
  }, []);

  return (
    <>
      <SvgSprites />

      <NightSky
        duskRef={duskRef}
        starfieldRef={starfieldRef}
        moonRef={moonRef}
        moonVisible={moonVisible}
      />

      <OpenerDoors
        onOpenStart={handleOpenerStart}
        onRevealHero={handleOpenerReveal}
        onComplete={handleOpenerComplete}
        getMoonTargetRect={getMoonTargetRect}
      />

      <PetalsCanvas ref={petalsRef} active={heroPlaying} />

      <main className="card">
        <HeroScene playing={heroPlaying} />
        <GaneshSection />
        <SaveTheDateSection onRevealBurst={handleRevealBurst} />
        <GardenBandA />
        <FamilySection />
        <StorySection onOpenLightbox={setLightboxIdx} />
        <GallerySection onOpenLightbox={setLightboxIdx} />
        <GardenBandB />
        <CelebrationsSection />
        <VenueSection />
        <ComplimentsSection />
        <ClosingSection />
      </main>

      <MusicButton
        playing={musicPlaying}
        onToggle={handleToggleMusic}
        audioRef={audioRef}
      />

      {lightboxIdx !== null && (
        <Suspense fallback={null}>
          <Lightbox
            activeIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onPrev={handlePrevPhoto}
            onNext={handleNextPhoto}
          />
        </Suspense>
      )}
    </>
  );
}

export default App;
