"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperT } from "swiper";
import { Autoplay, EffectFade, Keyboard, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { heroSlides } from "@/content/site";
import { waLink } from "@/lib/wa";
import { Left, Right, Pause, Play } from "./Icons";

const DUR = 6500;

export default function HeroCarousel() {
  const sw = useRef<SwiperT | null>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [run, setRun] = useState(0); // reinicia a barra de progresso

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    const go = () => setReady(true);
    if ((window as any).__preDone) go();
    window.addEventListener("preloader:done", go);
    return () => window.removeEventListener("preloader:done", go);
  }, []);

  useEffect(() => {
    const s = sw.current; if (!s?.autoplay) return;
    if (ready && !paused) { s.autoplay.start(); setRun((r) => r + 1); } else s.autoplay.stop();
  }, [ready, paused]);

  const n = heroSlides.length;
  return (
    <section className="hero" id="inicio" aria-roledescription="carrossel" aria-label="Destaques">
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard, A11y]}
        effect="fade" fadeEffect={{ crossFade: true }} speed={1100} loop
        autoplay={{ delay: DUR, disableOnInteraction: false, pauseOnMouseEnter: true }}
        keyboard={{ enabled: true }}
        a11y={{ prevSlideMessage: "Slide anterior", nextSlideMessage: "Próximo slide", slideLabelMessage: "{{index}} de {{slidesLength}}" }}
        onSwiper={(s) => { sw.current = s; s.autoplay.stop(); }}
        onSlideChange={(s) => { setIdx(s.realIndex); setRun((r) => r + 1); }}
        onAutoplayPause={() => setRun(-1)}
        onAutoplayResume={() => setRun((r) => Math.abs(r) + 1)}
      >
        {heroSlides.map((s, i) => {
          const Title = i === 0 ? "h1" : "div";
          return (
            <SwiperSlide key={i}>
              <div className="slide">
                <div className="photo">
                  <Image src={s.image} alt={s.alt} fill priority={i === 0} sizes="100vw" quality={80} style={{ objectPosition: s.focus }} />
                </div>
                <div className="veil" />
                <div className="copy"><div>
                  <p className="kicker">{s.kicker}</p>
                  <Title className={i === 0 ? undefined : "h1"} {...(i === 0 ? {} : { role: "heading", "aria-level": 2 })}>
                    {s.title} <em>{s.em}</em>{s.titleEnd ? ` ${s.titleEnd}` : ""}
                  </Title>
                  <p className="lead">{s.text}</p>
                  <div className="cta">
                    <a className="btn gold" href={waLink(s.cta.msg)} target="_blank" rel="noopener">{s.cta.label}</a>
                    <a className="btn line" href={s.cta2.href}>{s.cta2.label}</a>
                  </div>
                </div></div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
      <span className="credit">Imagens ilustrativas</span>
      <div className="hnav"><div className="in">
        <div className="dots" role="group" aria-label="Escolher slide">
          {heroSlides.map((_, i) => (
            <button key={i} type="button" aria-label={`Ir para o slide ${i + 1}`} aria-current={i === idx}
              className={`dot${i === idx ? " on" : ""}${i === idx && ready && !paused && run > 0 ? " run" : ""}`}
              style={{ ["--dur" as any]: `${DUR}ms` }} onClick={() => sw.current?.slideToLoop(i)}>
              <i key={`${i}-${run}`} />
            </button>
          ))}
        </div>
        <span className="counter" aria-live="polite">{idx + 1} / {n}</span>
        <button className="hbtn pp" type="button" aria-label={paused ? "Reproduzir" : "Pausar"} onClick={() => setPaused((p) => !p)}>{paused ? <Play /> : <Pause />}</button>
        <button className="hbtn" type="button" aria-label="Slide anterior" onClick={() => sw.current?.slidePrev()}><Left /></button>
        <button className="hbtn" type="button" aria-label="Próximo slide" onClick={() => sw.current?.slideNext()}><Right /></button>
      </div></div>
    </section>
  );
}
