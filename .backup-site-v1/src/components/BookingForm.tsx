"use client";
import { useRef, useState } from "react";
import { treatments, type Category } from "@/content/site";
import { waLink } from "@/lib/wa";

const cats: Category[] = ["Facial", "Corporal", "Capilar", "Tecnologias"];
const fmt = (v: string) => { const d = v.replace(/\D/g, "").slice(0, 11); return d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d; };

export default function BookingForm() {
  const [nome, setNome] = useState(""); const [tel, setTel] = useState("");
  const [per, setPer] = useState("Manhã"); const [trat, setTrat] = useState("Quero uma avaliação"); const [msg, setMsg] = useState("");
  const [err, setErr] = useState<{ nome?: string; tel?: string }>({});
  const [link, setLink] = useState("");
  const nRef = useRef<HTMLInputElement>(null), tRef = useRef<HTMLInputElement>(null), okRef = useRef<HTMLAnchorElement>(null);
  const vNome = (v = nome) => (v.trim().length < 3 ? "Informe seu nome." : undefined);
  const vTel = (v = tel) => (v.replace(/\D/g, "").length < 10 ? "Informe um WhatsApp com DDD." : undefined);

  return (
    <form className="form rv" noValidate onSubmit={(e) => {
      e.preventDefault();
      const e1 = vNome(), e2 = vTel(); setErr({ nome: e1, tel: e2 });
      if (e1) return nRef.current?.focus(); if (e2) return tRef.current?.focus();
      const text = `Olá! Meu nome é ${nome.trim()}. Gostaria de agendar uma avaliação.\nInteresse: ${trat}\nMelhor período: ${per}\nWhatsApp: ${tel}` + (msg.trim() ? `\nMensagem: ${msg.trim()}` : "");
      setLink(waLink(text)); setTimeout(() => okRef.current?.focus(), 50);
    }}>
      <label>Nome completo
        <input ref={nRef} value={nome} autoComplete="name" onChange={(e) => setNome(e.target.value)} onBlur={() => setErr((x) => ({ ...x, nome: vNome() }))} aria-invalid={!!err.nome} aria-describedby="eNome" />
        <span className="err" id="eNome">{err.nome}</span>
      </label>
      <div className="row2">
        <label>WhatsApp
          <input ref={tRef} type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" value={tel} onChange={(e) => setTel(fmt(e.target.value))} onBlur={() => setErr((x) => ({ ...x, tel: vTel() }))} aria-invalid={!!err.tel} aria-describedby="eTel" />
          <span className="err" id="eTel">{err.tel}</span>
        </label>
        <label>Melhor período
          <select value={per} onChange={(e) => setPer(e.target.value)}>{["Manhã", "Tarde", "Noite", "Sábado"].map((p) => <option key={p}>{p}</option>)}</select>
        </label>
      </div>
      <label>Tratamento de interesse
        <select value={trat} onChange={(e) => setTrat(e.target.value)}>
          <option>Quero uma avaliação</option>
          {cats.map((c) => <optgroup key={c} label={c}>{treatments.filter((t) => t.cat === c).map((t) => <option key={t.name}>{t.name}</option>)}</optgroup>)}
        </select>
        <span className="hint">Não sabe? Deixe “Quero uma avaliação”.</span>
      </label>
      <label>Mensagem (opcional)
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Conte um pouco do que você deseja" />
      </label>
      <button className="btn gold" type="submit">Preparar mensagem no WhatsApp</button>
      {link && <div className="ok" aria-live="polite">Tudo pronto! Toque abaixo para abrir o WhatsApp com sua mensagem.<br /><a ref={okRef} className="btn gold" href={link} target="_blank" rel="noopener">Abrir WhatsApp</a></div>}
    </form>
  );
}
