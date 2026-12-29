"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video de fondo de la página de inicio (sin sonido, en bucle y en cámara lenta).
 * Se baja recién cuando está por entrar en pantalla, aparece con un fundido
 * cuando ya está andando y, en el celular, usa una versión vertical más liviana.
 * Si la persona pidió menos movimiento, queda la foto quieta (`poster`).
 */
export function BgVideo({ src, mobileSrc, poster, rate = 0.75, className }: { src: string; mobileSrc?: string; poster: string; rate?: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          v.pause();
          return;
        }
        if (!v.src) {
          v.src = mobileSrc && window.matchMedia("(max-width: 640px)").matches ? mobileSrc : src;
          v.load();
        }
        v.playbackRate = rate;
        v.play().catch(() => {});
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    const onPlay = () => {
      v.playbackRate = rate;
      setPlaying(true);
    };
    v.addEventListener("playing", onPlay);
    return () => {
      io.disconnect();
      v.removeEventListener("playing", onPlay);
    };
  }, [src, mobileSrc, rate]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- foto de fondo mientras carga el video */}
      <img src={poster} alt="" aria-hidden="true" className={className} />
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className={className}
        style={{ opacity: playing ? 1 : 0, transition: "opacity 1s ease" }}
      />
    </>
  );
}
