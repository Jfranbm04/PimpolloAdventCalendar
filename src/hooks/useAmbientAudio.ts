import { useCallback, useEffect, useRef, useState } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import { resolveMediaUrl } from '../utils/media';

export function useAmbientAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = new Audio(resolveMediaUrl(APP_CONFIG.ambientAudioSrc));
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = 'none';

    const onError = () => {
      setHasError(true);
      setIsPlaying(false);
    };
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('error', onError);
    audio.addEventListener('ended', onEnded);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('error', onError);
      audio.removeEventListener('ended', onEnded);
      audioRef.current = null;
    };
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setHasError(false);
      await audio.play();
      setIsPlaying(true);
    } catch {
      setHasError(true);
      setIsPlaying(false);
    }
  }, [isPlaying]);

  const pauseForMedia = useCallback(() => {
    const audio = audioRef.current;
    if (audio && isPlaying) {
      audio.pause();
      setIsPlaying(false);
    }
  }, [isPlaying]);

  return {
    isPlaying,
    hasError,
    togglePlay,
    pauseForMedia,
  };
}
