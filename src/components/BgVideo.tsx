"use client";
import { useEffect, useRef } from "react";

/**
 * Vídeo de fundo do site inteiro (fixo, atrás de todas as seções, 50% de opacidade).
 * Sem áudio e sem controles; pausa com a aba oculta e fica parado na capa
 * para quem pede "reduzir movimento" no sistema.
 */
export default function BgVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => (document.hidden ? v.pause() : v.play().catch(() => {}));
    play();
    document.addEventListener("visibilitychange", play);
    return () => document.removeEventListener("visibilitychange", play);
  }, []);

  return (
    <video
      ref={ref}
      className="bg-video"
      src="/video/fundo-moleculas.mp4"
      poster="/video/fundo-moleculas-poster.jpg"
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
