import { useEffect } from 'react';
import { PHOTOS } from '../data/inviteData';

interface LightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ activeIndex, onClose, onPrev, onNext }: LightboxProps) {
  const isOpen = activeIndex !== null;
  const photo = isOpen ? PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <div
      className={`lightbox${isOpen ? ' show' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button className="lb-close" id="lbClose" type="button" aria-label="Close" onClick={onClose}>
        ✕
      </button>
      <button
        className="lb-prev"
        id="lbPrev"
        type="button"
        aria-label="Previous photo"
        onClick={onPrev}
      >
        ‹
      </button>
      {photo && (
        <img id="lbImg" src={photo.src} alt={photo.alt} />
      )}
      <button
        className="lb-next"
        id="lbNext"
        type="button"
        aria-label="Next photo"
        onClick={onNext}
      >
        ›
      </button>
    </div>
  );
}
