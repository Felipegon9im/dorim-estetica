"use client";
import { useState } from "react";
import { objectives, areas, treatments, defaultMsg, type ObjectiveId, type Area } from "@/content/site";
import { waLink } from "@/lib/wa";
import { objectiveIcon } from "./Icons";

export default function PlanQuiz() {
  const [obj, setObj] = useState<ObjectiveId | null>(null);
  const [area, setArea] = useState<Area>("Rosto");
  const o = objectives.find((x) => x.id === obj);
  const list = obj ? treatments.filter((t) => t.area === area && t.obj.includes(obj)).slice(0, 4) : [];
  const msg = o ? `Olá! Fiz o "Monte seu plano" no site.\nObjetivo: ${o.name}\nÁrea: ${area}` + (list.length ? `\nTenho interesse em: ${list.map((t) => t.name).join(", ")}` : "") + `\nGostaria de agendar uma avaliação.` : defaultMsg;

  return (
    <div className="quiz">
      <div className="qcard rv">
        <p className="qstep">1. Seu objetivo</p>
        <div className="qgrid">
          {objectives.map((x) => (
            <button key={x.id} type="button" className="opt" aria-pressed={obj === x.id} onClick={() => setObj(x.id)}>
              <svg viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">{objectiveIcon[x.id]}</svg>
              <b>{x.name}</b><small>{x.desc}</small>
            </button>
          ))}
        </div>
        <p className="qstep">2. Onde você quer cuidar</p>
        <div className="chips">
          {areas.map((a) => <button key={a} type="button" className="chip" aria-pressed={area === a} onClick={() => setArea(a)}>{a}</button>)}
        </div>
      </div>
      <aside className="result rv" aria-live="polite">
        {!o ? (
          <>
            <h3>Seu plano aparece aqui</h3>
            <p className="muted">Escolha um objetivo ao lado para ver as sugestões.</p>
            <div className="empty-r">Dica: não existe resposta errada — na avaliação a Dra. ajusta tudo ao seu caso.</div>
          </>
        ) : (
          <>
            <h3>{o.name} · {area}</h3>
            <p className="muted">Tratamentos que costumam ser indicados:</p>
            {list.length ? (
              <ul className="rlist">
                {list.map((t, i) => <li key={`${obj}-${area}-${t.name}`} style={{ animationDelay: `${i * 70}ms` }}><i /><div><b>{t.name}</b><span>{t.desc}</span></div></li>)}
              </ul>
            ) : <div className="empty-r">Para esse objetivo nessa área, o melhor caminho é conversar na avaliação — a Dra. indica o protocolo ideal.</div>}
          </>
        )}
        <a className="btn gold" href={waLink(msg)} target="_blank" rel="noopener">{o ? "Enviar meu plano no WhatsApp" : "Agendar avaliação"}</a>
      </aside>
    </div>
  );
}
