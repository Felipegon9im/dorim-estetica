import Link from "next/link";
import { site, nav, procedures, defaultMsg, addressLine, mapsLink } from "@/content/site";
import { waLink, instaLink } from "@/lib/wa";
import { Insta, WhatsIcon, PinIcon } from "./Icons";

/** Rodapé: marca, navegação, procedimentos, contato e informações legais. */
export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-grid wrap">
        <div className="foot-brand">
          <Link className="brand" href="/#inicio" aria-label={`${site.name} — voltar ao início`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mark.png" alt="" width={44} height={44} />
            <span className="brand-txt">
              <span className="brand-name">{site.name}</span>
              <span className="brand-role">{site.role}</span>
            </span>
          </Link>
          <p className="foot-about">Estética avançada em {site.city}, com avaliação individual.</p>
        </div>

        <nav className="foot-col" aria-label="Navegação do rodapé">
          <p className="foot-title">Navegação</p>
          <ul>
            <li><Link href="/#inicio">Início</Link></li>
            {nav.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>

        <nav className="foot-col" aria-label="Procedimentos">
          <p className="foot-title">Procedimentos</p>
          <ul>
            {procedures.items.map((p) => (
              <li key={p.slug}><Link href={`/procedimentos/${p.slug}`}>{p.name}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="foot-col">
          <p className="foot-title">Contato</p>
          <ul>
            <li>
              <a href={waLink(defaultMsg)} target="_blank" rel="noopener"><WhatsIcon /> WhatsApp</a>
            </li>
            <li>
              <a href={instaLink} target="_blank" rel="noopener"><Insta /> @{site.instagram}</a>
            </li>
            <li>
              <a href={mapsLink} target="_blank" rel="noopener">
                <PinIcon />
                <span>{addressLine}<br />{site.city}, {site.state}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="foot-legal wrap">
        <p>© {new Date().getFullYear()} {site.name} · {site.role}</p>
        <p>Todo procedimento é indicado após avaliação individual. Imagens ilustrativas.</p>
      </div>
    </footer>
  );
}
