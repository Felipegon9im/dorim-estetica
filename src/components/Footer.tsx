import Link from "next/link";
import { site, nav, procedures, defaultMsg, addressLine, mapsLink, mapsEmbed, routes } from "@/content/site";
import { waLink, instaLink } from "@/lib/wa";
import { Insta, PinIcon, NavIcon, ArrowUp, ExternalIcon } from "./Icons";
import WaLogo from "./WaLogo";

/** Rodapé: mapa com o endereço, marca e redes, navegação, procedimentos, contato e informações legais. */
export default function Footer() {
  const directions = routes.find((r) => r.id === "googlemaps")!.href;
  return (
    <footer className="foot">
      {/* Mapa (Google Maps incorporado, carregado só quando chega perto da tela) */}
      <div className="foot-map wrap">
        <address className="foot-map-card">
          <span className="foot-ico" aria-hidden="true"><PinIcon /></span>
          <p className="foot-title">Onde estamos</p>
          <p className="foot-map-addr">{site.address.street}</p>
          <p className="foot-map-sub">{site.address.complement} · {site.address.district}<br />{site.city}, {site.state}</p>
          <div className="foot-map-actions">
            <a className="foot-pill foot-pill-solid" href={directions} target="_blank" rel="noopener">
              <NavIcon /> Como chegar
            </a>
            <a className="foot-pill" href={mapsLink} target="_blank" rel="noopener">
              <ExternalIcon /> Abrir no Maps
            </a>
          </div>
        </address>
        <div className="foot-map-frame">
          <iframe
            title={`Mapa: ${site.name}, ${addressLine}, ${site.city}`}
            src={mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>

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
          <div className="foot-social">
            <a className="foot-social-btn foot-social-wa" href={waLink(defaultMsg)} target="_blank" rel="noopener" aria-label="WhatsApp">
              <WaLogo size={44} />
            </a>
            <a className="foot-social-btn" href={instaLink} target="_blank" rel="noopener" aria-label={`Instagram @${site.instagram}`}>
              <Insta />
            </a>
          </div>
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

        <div className="foot-col foot-contact">
          <p className="foot-title">Contato</p>
          <ul>
            <li>
              <a href={waLink(defaultMsg)} target="_blank" rel="noopener">
                <span className="foot-ico foot-ico-img" aria-hidden="true"><WaLogo size={22} /></span>
                <span><b>WhatsApp</b><small>Agendar avaliação</small></span>
              </a>
            </li>
            <li>
              <a href={instaLink} target="_blank" rel="noopener">
                <span className="foot-ico" aria-hidden="true"><Insta /></span>
                <span><b>Instagram</b><small>@{site.instagram}</small></span>
              </a>
            </li>
            <li>
              <a href={mapsLink} target="_blank" rel="noopener">
                <span className="foot-ico" aria-hidden="true"><PinIcon /></span>
                <span><b>{site.address.district}</b><small>{site.city}, {site.state}</small></span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="foot-legal wrap">
        <p>© {new Date().getFullYear()} {site.name} · {site.role}</p>
        <p>Todo procedimento é indicado após avaliação individual. Imagens ilustrativas.</p>
        <a className="foot-top" href="#inicio" aria-label="Voltar ao topo"><ArrowUp /></a>
      </div>
    </footer>
  );
}
