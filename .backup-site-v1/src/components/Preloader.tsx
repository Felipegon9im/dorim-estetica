"use client";
import { useEffect, useState } from "react";

/** Pré-loader com a logo: aro dourado + brilho. Aparece 1x por sessão. Dispara o evento "preloader:done". */
export default function Preloader() {
  const [state, setState] = useState<"show" | "out" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("dd_pre") === "1"; } catch {}
    const done = () => {
      setState((s) => (s === "show" ? "out" : s));
      try { sessionStorage.setItem("dd_pre", "1"); } catch {}
      (window as any).__preDone = true;
      window.dispatchEvent(new Event("preloader:done"));
      setTimeout(() => setState("gone"), 800);
    };
    if (seen) { (window as any).__preDone = true; setState("gone"); window.dispatchEvent(new Event("preloader:done")); return; }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const min = reduce ? 400 : 2300;
    const t0 = performance.now();
    const onLoad = () => setTimeout(done, Math.max(0, min - (performance.now() - t0)));
    if (document.readyState === "complete") onLoad(); else window.addEventListener("load", onLoad, { once: true });
    const cap = setTimeout(done, 5000);
    return () => { clearTimeout(cap); window.removeEventListener("load", onLoad); };
  }, []);

  if (state === "gone") return null;
  return (
    <div className={`pre${state === "out" ? " out" : ""}`} role="status" aria-label="Carregando">
      <div className="pre-in">
        <svg viewBox="0 0 110 110" aria-hidden="true">
          <defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a6326" /><stop offset=".5" stopColor="#e2c07f" /><stop offset="1" stopColor="#a87b36" /></linearGradient></defs>
          <circle className="trk" cx="55" cy="55" r="50" /><circle className="prg" cx="55" cy="55" r="50" />
        </svg>
        <div className="pre-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.png" alt="Dra. Doriam Silva — Enfermeira, Estética Avançada" width={435} height={480} />
          <span className="sh" />
        </div>
      </div>
      <button className="pre-skip" type="button" onClick={() => { setState("out"); (window as any).__preDone = true; window.dispatchEvent(new Event("preloader:done")); try { sessionStorage.setItem("dd_pre", "1"); } catch {} setTimeout(() => setState("gone"), 800); }}>Pular</button>
    </div>
  );
}
