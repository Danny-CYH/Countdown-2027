import { useEffect, useRef, useState } from "react";
import bgm from "../music/bgm.wav";

export function useBgMusic(src = bgm) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const tryPlay = () => {
      const audio = audioRef.current;
      if (!audio || playing) return;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    };
    window.addEventListener("pointerdown", tryPlay);
    return () => {
      window.removeEventListener("pointerdown", tryPlay);
    };
  }, [playing]);

  // control the music to be play or pause
  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  }

  return { audioRef, playing, toggle, src };
}
