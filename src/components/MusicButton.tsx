import type { RefObject } from 'react';
import { MUSIC_URL } from '../data/inviteData';

interface MusicButtonProps {
  playing: boolean;
  onToggle: () => void;
  audioRef: RefObject<HTMLAudioElement | null>;
}

export function MusicButton({ playing, onToggle, audioRef }: MusicButtonProps) {
  return (
    <>
      <audio ref={audioRef} src={MUSIC_URL} loop preload="none" />
      <button
        className="music"
        id="music"
        type="button"
        aria-pressed={playing}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        onClick={onToggle}
      >
        ♪
      </button>
    </>
  );
}
