import { useEffect, useRef, useState } from "react";
import bgm from "../music/Bell玲惠 - 畢竟你是太陽.mp3";

export function useBgMusic(src = bgm) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const tryPlay = () => {
      const audio = audioRef.current;
      if (!audio || playing) return;
      audio.addEventListener("error", () => {
        console.error("audio error:", audio.error, "src:", audio.src);
      });
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    };
    window.addEventListener("pointerdown", tryPlay, { once: true });
    window.addEventListener("keydown", tryPlay, { once: true });
    return () => {
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("keydown", tryPlay);
    };
  }, [playing]);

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
