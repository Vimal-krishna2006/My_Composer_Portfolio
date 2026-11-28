
import { useCallback, useEffect, useRef, useState } from "react";

export function usePreview(src?: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPlaying(false);
    setProgress(0);
    setError(null);

    if (!src) return;

    const audio = new Audio(src);
    audio.preload = "metadata";
    audioRef.current = audio;

    const updateProgress = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);

    const handleEnded = () => {
      setPlaying(false);
      setProgress(0);
      audio.currentTime = 0;
    };

    const handleError = () => {
      setPlaying(false);
      setError("Unable to load audio preview.");
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", updateProgress);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();

      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", updateProgress);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);

      if (audioRef.current === audio) {
        audioRef.current = null;
      }
    };
  }, [src]);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      setError(null);
      await audio.play();
    } catch {
      if (audioRef.current === audio) {
        setPlaying(false);
        setError("Playback failed. Check the audio file.");
      }
    }
  }, []);

  const seek = useCallback((value: number) => {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime =
      (Math.max(0, Math.min(100, value)) / 100) * audio.duration;

    setProgress(value);
  }, []);

  return {
    playing,
    progress,
    error,
    toggle,
    seek,
  };
}
