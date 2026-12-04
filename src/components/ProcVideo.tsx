"use client";
import { useEffect, useRef } from "react";

/**
 * Vídeo de fundo de um card de procedimento: sem áudio, sem controles, em loop.
 * Só toca quando o card está visível na tela (economiza bateria e dados);
 * para quem pede "reduzir movimento" no sistema, fica parado na capa.
 */
export default function ProcVideo({ src, poster, focus }: { src: string; poster?: string; focus?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <video
        ref={ref}
        className="proc-video"
        style={focus ? { objectPosition: focus } : undefined}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      />
      {/* véu escuro para o texto do card continuar legível */}
      <span className="proc-veil" aria-hidden="true" />
    </>
  );
}
