"use client";
import { useEffect, useState } from "react";
import { defaultMsg } from "@/content/site";
import { waLink } from "@/lib/wa";
import { WhatsIcon } from "./Icons";

/** Botão flutuante discreto do WhatsApp, aparece depois da primeira dobra. */
export default function MobileBar() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > window.innerHeight * 0.7);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <a
      className={`wa-float${on ? " is-on" : ""}`}
      href={waLink(defaultMsg)}
      target="_blank"
      rel="noopener"
      aria-label="Agendar pelo WhatsApp"
      tabIndex={on ? 0 : -1}
    >
      <WhatsIcon />
    </a>
  );
}
