"use client";
import { useRef, useState, type ReactNode } from "react";

export type Tab = { id: string; label: string; content: ReactNode };

/**
 * Abas do conteúdo do procedimento: tudo fica no HTML (bom para o Google),
 * mas só uma aba aparece por vez — menos rolagem. Setas do teclado trocam de aba.
 */
export default function ProcTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (n: number) => {
    const k = (n + tabs.length) % tabs.length;
    setActive(k);
    refs.current[k]?.focus();
  };

  return (
    <div className="pt">
      <div className="pt-list" role="tablist" aria-label="Sobre o procedimento">
        {tabs.map((t, k) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[k] = el; }}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            className="pt-tab"
            aria-selected={k === active}
            aria-controls={`panel-${t.id}`}
            tabIndex={k === active ? 0 : -1}
            onClick={() => setActive(k)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); go(k + 1); }
              if (e.key === "ArrowLeft") { e.preventDefault(); go(k - 1); }
              if (e.key === "Home") { e.preventDefault(); go(0); }
              if (e.key === "End") { e.preventDefault(); go(tabs.length - 1); }
            }}
          >
            <span className="pt-n" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, k) => (
        <div key={t.id} id={`panel-${t.id}`} role="tabpanel" aria-labelledby={`tab-${t.id}`} className="pt-panel" hidden={k !== active} tabIndex={0}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
