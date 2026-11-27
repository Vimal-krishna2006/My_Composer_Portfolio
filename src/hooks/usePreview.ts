import { useEffect, useRef, useState } from "react";

/** Plays a real audio file when `src` is given; otherwise simulates progress. */
export function usePreview(src?: string) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(src ? 0 : 19);
  const el = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!src) return;
    const a = new Audio(src);
    a.ontimeupdate = () => setProgress(a.duration ? (a.currentTime / a.duration) * 100 : 0);
    a.onended = () => {
      setPlaying(false);
      setProgress(0);
    };
    el.current = a;
    return () => {
      a.pause();
      el.current = null;
    };
  }, [src]);

  useEffect(() => {
    const a = el.current;
    if (a) {
      if (playing) a.play().catch(() => setPlaying(false));
      else a.pause();
      return;
    }
    if (!playing) return;
    const t = window.setInterval(() => setProgress((v) => (v >= 98 ? 6 : v + 0.35)), 100);
    return () => window.clearInterval(t);
  }, [playing]);

  return { playing, progress, toggle: () => setPlaying((p) => !p) };
}
