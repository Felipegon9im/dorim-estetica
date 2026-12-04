"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { hero, procedures } from "@/content/site";
import { waLink } from "@/lib/wa";

const slides = procedures.items;
const pad = (n: number) => String(n).padStart(2, "0");
/**
 * Galeria do topo (logo abaixo do menu), em Tailwind CSS.
 * Estrutura baseada no template "Carousel / Slider" do Flowbite (MIT): slides em fade,
 * setas laterais e indicadores — adaptada às cores e fontes da marca.
 * Troca automática a cada hero.slideMs; pausa com mouse em cima, foco do teclado, aba oculta,
 * e "reduzir movimento" do sistema. Aceita deslizar o dedo no celular e as setas do teclado.
 */
export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const startX = useRef<number | null>(null);

  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), []);
  const running = !hold && !reduced && !hidden;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setReduced(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => { mq.removeEventListener("change", upd); document.removeEventListener("visibilitychange", vis); };
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(i + 1), hero.slideMs);
    return () => clearTimeout(t);
  }, [i, running, go]);

  const s = slides[i];

  return (
    <section
      id="inicio"
      className="relative bg-offwhite pt-[var(--hdr)]"
      aria-roledescription="carrossel"
      aria-label="Procedimentos realizados"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(i - 1);
        if (e.key === "ArrowRight") go(i + 1);
      }}
    >
      <div
        className="relative h-[min(74svh,780px)] min-h-[440px] w-full touch-pan-y overflow-hidden bg-champagne select-none"
        style={{ "--slide-ms": `${hero.slideMs + 1500}ms` } as React.CSSProperties}
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
          startX.current = null;
        }}
      >
        {/* Slides */}
        {slides.map((sl, n) => (
          <div
            key={sl.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${n + 1} de ${slides.length}: ${sl.name}`}
            aria-hidden={n !== i}
            className={`absolute inset-0 transition-[opacity,visibility] duration-1000 ease-brand ${
              n === i ? "visible z-10 opacity-100" : "invisible z-0 opacity-0"
            }`}
          >
            <Image
              src={sl.image}
              alt={sl.alt}
              fill
              priority={n === 0}
              sizes="100vw"
              draggable={false}
              className={`object-cover sepia-[.12] saturate-[.92] ${n === i ? "animate-kenburns" : "scale-[1.02]"}`}
              style={{ objectPosition: sl.focus ?? "50% 50%" }}
            />
          </div>
        ))}

        {/* Véu para leitura do texto */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-ink/85 via-ink/30 to-ink/0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-ink/45 to-ink/0 md:via-ink/0" />

        {hero.imagesArePlaceholder && (
          <span className="absolute top-5 right-5 z-20 font-body text-[10px] font-medium tracking-[0.2em] text-offwhite/80 uppercase">
            Imagens ilustrativas
          </span>
        )}

        {/* Legenda + controles */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-[var(--gutter)] pb-16 md:flex-row md:items-end md:justify-between md:pb-12">
            <div className="max-w-xl text-offwhite" aria-live={running ? "off" : "polite"}>
              <p className="mb-3 flex items-center gap-3 font-body text-[11px] font-medium tracking-[0.24em] text-champagne uppercase">
                <span><b className="font-semibold text-offwhite">{pad(i + 1)}</b> / {pad(slides.length)}</span>
                <span aria-hidden="true" className="h-px w-6 bg-champagne/70" />
                <span>{s.cat}</span>
              </p>
              <p key={s.name} className="animate-rise font-display text-4xl leading-[1.08] text-offwhite md:text-6xl">
                {s.name}
              </p>
              <a
                href={waLink(s.msg)}
                target="_blank"
                rel="noopener"
                className="group mt-6 inline-flex min-h-11 items-center gap-3 border-b border-champagne/60 pb-1 font-body text-xs font-medium tracking-[0.16em] text-champagne uppercase no-underline transition-colors hover:border-offwhite hover:text-offwhite"
              >
                {procedures.cta}
                <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            {/* Indicadores (estilo Flowbite, em barras) */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {slides.map((sl, n) => (
                  <button
                    key={sl.name}
                    type="button"
                    aria-label={`Mostrar ${sl.name}`}
                    aria-current={n === i}
                    onClick={() => go(n)}
                    className="group flex h-8 w-7 cursor-pointer items-center border-0 bg-transparent p-0 md:w-10"
                  >
                    <span className="relative block h-0.5 w-full overflow-hidden bg-offwhite/30 transition-colors group-hover:bg-offwhite/60">
                      <span
                        key={n === i ? `${i}-${running}` : n}
                        className={`absolute inset-0 origin-left bg-offwhite ${
                          n === i ? (running ? "animate-fill" : "scale-x-100") : n < i ? "scale-x-100" : "scale-x-0"
                        }`}
                        style={n === i && running ? { animationDuration: `${hero.slideMs}ms` } : undefined}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Setas (template Flowbite) */}
        <button
          type="button"
          onClick={() => go(i - 1)}
          aria-label="Procedimento anterior"
          className="group absolute start-0 top-0 z-30 hidden h-[calc(100%-140px)] cursor-pointer items-center justify-center border-0 bg-transparent px-4 md:flex lg:px-6"
        >
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-offwhite/20 text-offwhite backdrop-blur-sm transition-all duration-300 group-hover:bg-offwhite/40 group-focus-visible:ring-2 group-focus-visible:ring-offwhite">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </button>
        <button
          type="button"
          onClick={() => go(i + 1)}
          aria-label="Próximo procedimento"
          className="group absolute end-0 top-0 z-30 hidden h-[calc(100%-140px)] cursor-pointer items-center justify-center border-0 bg-transparent px-4 md:flex lg:px-6"
        >
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-offwhite/20 text-offwhite backdrop-blur-sm transition-all duration-300 group-hover:bg-offwhite/40 group-focus-visible:ring-2 group-focus-visible:ring-offwhite">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </button>
      </div>
    </section>
  );
}
