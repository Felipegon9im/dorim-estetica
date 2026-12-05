"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { site, procedures, booking } from "@/content/site";
import { waLink } from "@/lib/wa";
import WaLogo from "./WaLogo";

type Step = "name" | "proc" | "day" | "period" | "note" | "done";
const OTHER = "Ainda não sei, quero uma avaliação";

/** Próximos dias de atendimento (conforme booking.weekdays), a partir de amanhã. */
function nextDays() {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  for (let i = 1; i <= booking.daysAhead; i++) {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    if (booking.weekdays.includes(x.getDay())) out.push(x);
  }
  return out;
}
const wd = (d: Date) => d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
const dm = (d: Date) => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
const full = (d: Date) => d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });

/**
 * Botão flutuante do WhatsApp com pré-atendimento:
 * balão de boas-vindas → nome → procedimento → dia → período → observação → mensagem pronta no WhatsApp.
 */
export default function MobileBar() {
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [proc, setProc] = useState("");
  const [day, setDay] = useState<Date | null>(null);
  const [period, setPeriod] = useState("");
  const [note, setNote] = useState("");
  const days = useMemo(() => (open ? nextDays() : []), [open]);
  const panel = useRef<HTMLDivElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  const end = useRef<HTMLDivElement>(null);

  // balão "Olá! Posso dar início…" aparece uma vez por visita
  useEffect(() => {
    if (sessionStorage.getItem("wa-bubble")) return;
    const t = setTimeout(() => setBubble(true), 3500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end", behavior: "smooth" });
    const el = panel.current?.querySelector<HTMLElement>("[data-focus]");
    el?.focus({ preventScroll: true });
  }, [step, open]);

  function start() {
    setBubble(false);
    sessionStorage.setItem("wa-bubble", "1");
    setOpen(true);
  }
  function close() {
    setOpen(false);
    fab.current?.focus();
  }
  function restart() {
    setStep("name"); setName(""); setProc(""); setDay(null); setPeriod(""); setNote("");
  }

  // "maria clara" → "Maria Clara"
  const nice = name.trim().toLowerCase().replace(/(^|\s)(\p{L})/gu, (m) => m.toUpperCase());
  const first = nice.split(/\s+/)[0] || "";
  const message = [
    `Olá, Dra. Doriam! Me chamo ${nice}.`,
    proc === OTHER ? "Gostaria de agendar uma avaliação." : `Tenho interesse em ${proc}.`,
    day ? `Preferência: ${full(day)}, período da ${period.toLowerCase()}.` : "",
    note.trim() ? `Observação: ${note.trim()}` : "",
    "Pode me confirmar a disponibilidade?",
  ].filter(Boolean).join("\n");

  return (
    <div className="wa-chat">
      {open && (
        <div ref={panel} className="wa-panel" role="dialog" aria-modal="false" aria-labelledby="wa-title">
          <header className="wa-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mark.png" alt="" width={40} height={40} className="wa-avatar" />
            <div>
              <p id="wa-title" className="wa-name">{site.name}</p>
              <p className="wa-sub">Pré-atendimento · resposta pelo WhatsApp</p>
            </div>
            <button type="button" className="wa-x" onClick={close} aria-label="Fechar pré-atendimento">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </header>

          <div className="wa-body" aria-live="polite">
            <p className="wa-msg">{booking.greeting.replace("?", ".")} Para começar, qual é o seu nome?</p>
            {step !== "name" && <p className="wa-msg wa-me">{nice}</p>}

            {step === "name" && (
              <form className="wa-form" onSubmit={(e) => { e.preventDefault(); if (name.trim().length > 1) setStep("proc"); }}>
                <input data-focus className="wa-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" autoComplete="given-name" maxLength={60} aria-label="Seu nome" />
                <button className="wa-send" type="submit" disabled={name.trim().length < 2} aria-label="Continuar">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </form>
            )}

            {step !== "name" && <p className="wa-msg">Prazer, {first}! Qual procedimento te interessa?</p>}
            {step === "proc" && (
              <div className="wa-chips">
                {[...procedures.items.map((p) => p.name), OTHER].map((n, k) => (
                  <button key={n} type="button" className="wa-chip" data-focus={k === 0 ? "" : undefined} onClick={() => { setProc(n); setStep("day"); }}>{n}</button>
                ))}
              </div>
            )}
            {proc && step !== "proc" && <p className="wa-msg wa-me">{proc}</p>}

            {proc && step !== "proc" && <p className="wa-msg">Qual dia fica melhor para você?</p>}
            {step === "day" && (
              <div className="wa-days">
                {days.map((d, k) => (
                  <button key={d.toISOString()} type="button" className="wa-day" data-focus={k === 0 ? "" : undefined} onClick={() => { setDay(d); setStep("period"); }} aria-label={full(d)}>
                    <span>{wd(d)}</span><b>{dm(d)}</b>
                  </button>
                ))}
              </div>
            )}
            {day && step !== "day" && <p className="wa-msg wa-me">{full(day)}</p>}

            {day && step !== "day" && <p className="wa-msg">E o período?</p>}
            {step === "period" && (
              <div className="wa-chips">
                {booking.periods.map((p, k) => (
                  <button key={p} type="button" className="wa-chip" data-focus={k === 0 ? "" : undefined} onClick={() => { setPeriod(p); setStep("note"); }}>{p}</button>
                ))}
              </div>
            )}
            {period && step !== "period" && <p className="wa-msg wa-me">{period}</p>}

            {period && step !== "period" && <p className="wa-msg">Quer deixar alguma observação? (opcional)</p>}
            {step === "note" && (
              <form className="wa-form wa-form-col" onSubmit={(e) => { e.preventDefault(); setStep("done"); }}>
                <textarea data-focus className="wa-input" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: prefiro depois das 15h" maxLength={240} aria-label="Observação (opcional)" />
                <button className="wa-next" type="submit">{note.trim() ? "Continuar" : "Pular"}</button>
              </form>
            )}
            {step === "done" && note.trim() && <p className="wa-msg wa-me">{note.trim()}</p>}

            {step === "done" && (
              <>
                <p className="wa-msg">Perfeito, {first}! Sua mensagem está pronta. A Dra. confirma a disponibilidade pelo WhatsApp.</p>
                <a data-focus className="wa-go" href={waLink(message)} target="_blank" rel="noopener" onClick={() => setTimeout(close, 300)}>
                  <WaLogo size={22} /> Enviar pelo WhatsApp
                </a>
                <button type="button" className="wa-restart" onClick={restart}>Recomeçar</button>
              </>
            )}
            <div ref={end} />
          </div>
          <p className="wa-foot">Nada fica salvo no site: a mensagem é enviada só pelo seu WhatsApp. Informações de saúde são conversadas na avaliação.</p>
        </div>
      )}

      {bubble && !open && (
        <div className="wa-bubble">
          <button type="button" className="wa-bubble-txt" onClick={start}>{booking.greeting}</button>
          <button type="button" className="wa-bubble-x" aria-label="Fechar mensagem" onClick={() => { setBubble(false); sessionStorage.setItem("wa-bubble", "1"); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      )}

      <button
        ref={fab}
        type="button"
        className="wa-float"
        onClick={() => (open ? close() : start())}
        aria-expanded={open}
        aria-label={open ? "Fechar pré-atendimento" : "Iniciar atendimento pelo WhatsApp"}
      >
        <WaLogo size={58} />
      </button>
    </div>
  );
}
