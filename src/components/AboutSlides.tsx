"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

type Photo = { src: string; alt: string; focus?: string };

/** Fotos da seção "Sobre mim" trocando em fade (pausa com "reduzir movimento"); pontinhos para escolher. */
export default function AboutSlides({ photos, ms = 5000 }: { photos: Photo[]; ms?: number }) {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
  }, []);

  useEffect(() => {
    if (still || photos.length < 2) return;
    const t = setTimeout(() => setI((n) => (n + 1) % photos.length), ms);
    return () => clearTimeout(t);
  }, [i, still, photos.length, ms]);

  return (
    <>
      {photos.map((p, n) => (
        <Image
          key={p.src}
          src={p.src}
          alt={p.alt}
          fill
          sizes="(max-width: 900px) 80vw, 480px"
          className={`about-slide${n === i ? " is-on" : ""}`}
          aria-hidden={n !== i}
          style={{ objectFit: "cover", objectPosition: p.focus ?? "50% 50%" }}
        />
      ))}
      {photos.length > 1 && (
        <div className="about-dots" role="group" aria-label="Fotos da Dra.">
          {photos.map((p, n) => (
            <button
              key={p.src}
              type="button"
              aria-label={`Mostrar foto ${n + 1}`}
              aria-pressed={n === i}
              onClick={() => setI(n)}
            />
          ))}
        </div>
      )}
    </>
  );
}
