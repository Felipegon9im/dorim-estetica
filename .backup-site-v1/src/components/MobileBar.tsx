"use client";
import { useEffect, useState } from "react";
import { defaultMsg } from "@/content/site";
import { waLink } from "@/lib/wa";
import { WhatsIcon } from "./Icons";

export default function MobileBar() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > 500);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <a className="wa-float" href={waLink(defaultMsg)} target="_blank" rel="noopener" aria-label="Falar no WhatsApp"><WhatsIcon /></a>
      <div className={`mbar${on ? " on" : ""}`}>
        <a className="btn line" href="#plano">Meu objetivo</a>
        <a className="btn gold" href={waLink(defaultMsg)} target="_blank" rel="noopener">Agendar</a>
      </div>
    </>
  );
}
