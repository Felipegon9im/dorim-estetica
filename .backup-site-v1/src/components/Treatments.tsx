"use client";
import { useState } from "react";
import { treatments, type Category } from "@/content/site";
import { waLink } from "@/lib/wa";

const CATS: ("Todos" | Category)[] = ["Todos", "Facial", "Corporal", "Capilar", "Tecnologias"];

export default function Treatments() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("Todos");
  const list = treatments.filter((t) => cat === "Todos" || t.cat === cat);
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Categorias">
        {CATS.map((c) => <button key={c} role="tab" type="button" className="chip" aria-selected={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="t-grid" role="tabpanel">
        {list.map((t, i) => (
          <article key={`${cat}-${t.name}`} className="t" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
            <span className="cat">{t.cat}</span>
            <h3>{t.name}</h3>
            <p>{t.desc}</p>
            <a href={waLink(`Olá! Gostaria de saber mais sobre ${t.name}.`)} target="_blank" rel="noopener">Quero saber mais <span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </>
  );
}
