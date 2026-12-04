"use client";
import { useEffect, useState } from "react";
import { site, defaultMsg } from "@/content/site";
import { waLink } from "@/lib/wa";

const links = [
  { href: "#plano", label: "Seu objetivo" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#sobre", label: "A Dra." },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [sc, setSc] = useState(false);
  useEffect(() => {
    const on = () => setSc(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`hdr${sc ? " sc" : ""}`}>
      <div className="bar">
        <a className="brand" href="#inicio" aria-label={`${site.name} — início`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/mark.png" alt="" width={48} height={48} />
          <span><b>{site.name}</b><small>{site.role}</small></span>
        </a>
        <nav aria-label="Principal">{links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
        <a className="btn gold" href={waLink(defaultMsg)} target="_blank" rel="noopener">Agendar avaliação</a>
      </div>
    </header>
  );
}
