"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site, hero, procedures } from "@/content/site";
import { waLink } from "@/lib/wa";
import { WhatsIcon, Arrow } from "./Icons";

const slides = procedures.items;
const pad = (n: number) => String(n).padStart(2, "0");
/**
 * Galeria do topo (logo abaixo do menu), em Tailwind CSS.
 * Estrutura baseada no template "Carousel / Slider" do Flowbite (MIT): slides em fade,
 * setas e indicadores agrupados no canto — adaptada às cores e fontes da marca.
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
        className="relative h-[min(78svh,820px)] min-h-[520px] w-full touch-pan-y overflow-hidden bg-champagne select-none"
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
            className={`absolute inset-0 transition-[opacity,visibility] duration-[1400ms] ease-brand ${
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

        {/* Véus para leitura do texto: base escura + luz lateral discreta */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-ink/90 via-ink/35 via-45% to-ink/0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-ink/55 via-ink/15 via-50% to-ink/0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-linear-to-b from-ink/25 to-ink/0" />

        {hero.imagesArePlaceholder && (
          <span className="absolute top-5 right-5 z-20 font-body text-[10px] font-medium tracking-[0.2em] text-offwhite/75 uppercase">
            Imagens ilustrativas
          </span>
        )}

        {/* Legenda + controles */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-9 px-[var(--gutter)] pb-16 md:flex-row md:items-end md:justify-between md:pb-14">
            <div className="max-w-2xl text-offwhite" aria-live={running ? "off" : "polite"}>
              <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[10.5px] font-medium tracking-[0.26em] text-champagne uppercase md:text-[11px]">
                <span>{site.name}</span>
                <span aria-hidden="true" className="h-px w-5 bg-champagne/60" />
                <span>Estética avançada em {site.city}</span>
              </p>
              <p className="mb-2 font-body text-[11px] font-medium tracking-[0.24em] text-offwhite/70 uppercase">{s.cat}</p>
              <p key={s.name} className="animate-rise font-display text-[40px] leading-[1.04] text-offwhite text-balance md:text-7xl">
                {s.name}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                <a
                  href={waLink(s.msg)}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-[52px] items-center gap-3 rounded-[2px] bg-champagne px-6 font-body text-xs font-medium tracking-[0.16em] text-ink uppercase no-underline shadow-[0_14px_30px_-16px_rgba(0,0,0,.6)] transition-[background-color,transform] duration-500 ease-brand hover:-translate-y-0.5 hover:bg-offwhite"
                >
                  <WhatsIcon className="size-[18px]" />
                  {procedures.cta}
                </a>
                <Link
                  href={`/procedimentos/${s.slug}`}
                  className="group inline-flex min-h-11 items-center gap-3 font-body text-xs font-medium tracking-[0.16em] text-offwhite uppercase no-underline"
                >
                  <span className="border-b border-offwhite/40 pb-1 transition-colors group-hover:border-champagne group-hover:text-champagne">Conhecer o procedimento</span>
                  <Arrow className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Controles: setas + contador + indicadores em barra (base Flowbite) */}
            <div className="flex items-center gap-4 md:gap-5">
              <button
                type="button"
                onClick={() => go(i - 1)}
                aria-label="Procedimento anterior"
                className="hidden size-11 cursor-pointer items-center justify-center rounded-full border border-offwhite/35 bg-transparent text-offwhite transition-colors duration-300 hover:border-champagne hover:bg-offwhite/10 focus-visible:ring-2 focus-visible:ring-offwhite md:inline-flex"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>

              <span className="font-body text-[11px] font-medium tracking-[0.2em] text-offwhite/70 tabular-nums" aria-hidden="true">
                <b className="font-semibold text-offwhite">{pad(i + 1)}</b>
              </span>
              <div className="flex items-center gap-1.5">
                {slides.map((sl, n) => (
                  <button
                    key={sl.name}
                    type="button"
                    aria-label={`Mostrar ${sl.name}`}
                    aria-current={n === i}
                    onClick={() => go(n)}
                    className="group flex h-10 w-8 cursor-pointer items-center border-0 bg-transparent p-0 md:w-11"
                  >
                    <span className={`relative block w-full overflow-hidden rounded-full bg-offwhite/25 transition-[height,background-color] duration-500 group-hover:bg-offwhite/55 ${n === i ? "h-[3px]" : "h-px"}`}>
                      <span
                        key={n === i ? `${i}-${running}` : n}
                        className={`absolute inset-0 origin-left bg-champagne ${
                          n === i ? (running ? "animate-fill" : "scale-x-100") : n < i ? "scale-x-100 bg-offwhite/70" : "scale-x-0"
                        }`}
                        style={n === i && running ? { animationDuration: `${hero.slideMs}ms` } : undefined}
                      />
                    </span>
                  </button>
                ))}
              </div>
              <span className="font-body text-[11px] font-medium tracking-[0.2em] text-offwhite/60 tabular-nums" aria-hidden="true">{pad(slides.length)}</span>

              <button
                type="button"
                onClick={() => go(i + 1)}
                aria-label="Próximo procedimento"
                className="hidden size-11 cursor-pointer items-center justify-center rounded-full border border-offwhite/35 bg-transparent text-offwhite transition-colors duration-300 hover:border-champagne hover:bg-offwhite/10 focus-visible:ring-2 focus-visible:ring-offwhite md:inline-flex"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
