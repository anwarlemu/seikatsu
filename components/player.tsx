"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

type PlayerProps = {
  src: string;
  name: string;
  cover: StaticImageData;
};

export function Player({ src, name, cover }: PlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const subscribe = useCallback((notify: () => void) => {
    const audio = audioRef.current;
    audio?.addEventListener("playing", notify);
    audio?.addEventListener("pause", notify);
    return () => {
      audio?.removeEventListener("playing", notify);
      audio?.removeEventListener("pause", notify);
    };
  }, []);

  const playing = useSyncExternalStore(
    subscribe,
    () => {
      const audio = audioRef.current;
      return audio !== null && !audio.paused && audio.readyState > 2;
    },
    () => false,
  );

  useEffect(() => {
    if (navigator.userActivation?.hasBeenActive) {
      audioRef.current?.play().catch(() => undefined);
    }
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => undefined);
    } else {
      audio.pause();
    }
  }

  return (
    <>
      <div className="hero">
        <button
          type="button"
          className="wheel"
          aria-label={name}
          aria-pressed={playing}
          onClick={toggle}
        >
          <Image
            className="wheel-cover"
            src={cover}
            alt=""
            sizes="280px"
            preload
          />
        </button>
      </div>
      <audio ref={audioRef} aria-label={name} controls loop preload="auto">
        <source src={src} type="audio/mpeg" media="(min-width: 601px)" />
      </audio>
    </>
  );
}
