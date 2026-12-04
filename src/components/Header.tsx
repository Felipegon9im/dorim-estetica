"use client";
import { useEffect, useState } from "react";
import { site, nav, defaultMsg } from "@/content/site";
import { waLink } from "@/lib/wa";
import { WhatsIcon } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`hdr${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="hdr-bar wrap">
        <a className="brand" href="/#inicio" aria-label={`${site.name}, ${site.role} — início`} onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/mark.png" alt="" width={44} height={44} />
          <span className="brand-txt">
            <span className="brand-name">{site.name}</span>
            <span className="brand-role">{site.role}</span>
          </span>
        </a>

        <nav className="hdr-nav" id="menu" aria-label="Principal">
          {nav.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a className="btn btn-gold hdr-menu-cta" href={waLink(defaultMsg)} target="_blank" rel="noopener">
            <WhatsIcon /> Agendar pelo WhatsApp
          </a>
        </nav>

        <a className="btn btn-gold btn-sm hdr-cta" href={waLink(defaultMsg)} target="_blank" rel="noopener">
          Agendar
        </a>

        <button
          className="hdr-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}
