"use client";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperT } from "swiper";
import { Keyboard, A11y } from "swiper/modules";
import "swiper/css";
import { testimonials } from "@/content/site";
import { Left, Right } from "./Icons";

const placeholders = [
  "Espaço para um depoimento real da paciente, com autorização para publicação.",
  "Pode ser uma avaliação do Google ou do Instagram, transcrita aqui com autorização.",
  "Depoimentos curtos e verdadeiros convertem mais do que textos longos.",
  "Espaço para um quarto depoimento real.",
];

export default function Testimonials() {
  const sw = useRef<SwiperT | null>(null);
  const items = testimonials.length ? testimonials : placeholders.map((text) => ({ text, name: "Nome da paciente", treatment: "Tratamento" }));
  const ph = !testimonials.length;
  const [i, setI] = useState(0);
  return (
    <>
      <Swiper modules={[Keyboard, A11y]} keyboard={{ enabled: true, onlyInViewport: true }} spaceBetween={16} slidesPerView={1.12}
        breakpoints={{ 700: { slidesPerView: 2.1 }, 1024: { slidesPerView: 3 } }}
        onSwiper={(s) => { sw.current = s; }} onSlideChange={(s) => setI(s.activeIndex)}>
        {items.map((t, k) => (
          <SwiperSlide key={k} style={{ height: "auto" }}>
            <article className={`qt${ph ? " ph" : ""}`}><q>{t.text}</q><div className="who"><i />{t.name} · {t.treatment}</div></article>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="ctrl">
        <span aria-live="polite">{i + 1} de {items.length}</span>
        <button type="button" aria-label="Depoimento anterior" onClick={() => sw.current?.slidePrev()}><Left /></button>
        <button type="button" aria-label="Próximo depoimento" onClick={() => sw.current?.slideNext()}><Right /></button>
      </div>
      {ph && <p className="sample">Espaços reservados — entram somente depoimentos reais e autorizados (edite em src/content/site.ts).</p>}
    </>
  );
}
