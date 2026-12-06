"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Media =
  | { type: "video"; src: string; poster?: string; focus?: string; label: string }
  | { type: "image"; src: string; alt: string; focus?: string; label: string; illustrative?: boolean };

/**
 * Galeria da página do procedimento: vídeo e fotos num quadro só, com miniaturas para trocar.
 * O vídeo é mudo, em loop e só toca enquanto está na tela; com "reduzir movimento", fica na capa.
 */
export default function ProcGallery({ items, name }: { items: Media[]; name: string }) {
  const [i, setI] = useState(0);
  const vid = useRef<HTMLVideoElement>(null);
  const cur = items[i];

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [i]);

  return (
    <div className="pg">
      <div className="pg-main">
        {cur.type === "video" ? (
          <video
            key={cur.src}
            ref={vid}
            className="pg-video"
            src={cur.src}
            poster={cur.poster}
            style={cur.focus ? { objectPosition: cur.focus } : undefined}
            muted loop playsInline preload="metadata" disablePictureInPicture
            aria-label={`Vídeo: ${name}`}
          />
        ) : (
          <Image key={cur.src} src={cur.src} alt={cur.alt} fill priority sizes="(max-width: 900px) 92vw, 560px" style={{ objectFit: "cover", objectPosition: cur.focus ?? "50% 50%" }} />
        )}
        {cur.type === "image" && cur.illustrative && <span className="pg-tag">Imagem ilustrativa</span>}
      </div>

      {items.length > 1 && (
        <div className="pg-thumbs" role="group" aria-label="Mídia do procedimento">
          {items.map((m, k) => (
            <button key={m.src} type="button" className="pg-thumb" aria-pressed={k === i} onClick={() => setI(k)} aria-label={`Mostrar ${m.label.toLowerCase()}`}>
              <span className="pg-thumb-img">
                <Image src={m.type === "video" ? (m.poster ?? m.src) : m.src} alt="" fill sizes="96px" style={{ objectFit: "cover", objectPosition: m.focus ?? "50% 50%" }} />
                {m.type === "video" && (
                  <span className="pg-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M9 7l8 5-8 5z" /></svg>
                  </span>
                )}
              </span>
              <span className="pg-thumb-label">{m.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
