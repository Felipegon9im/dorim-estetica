import Image from "next/image";
import { site, hero, procedures, about, closing, defaultMsg, nav, addressLine, mapsLink } from "@/content/site";
import { waLink, instaLink } from "@/lib/wa";
import Header from "@/components/Header";
import MobileBar from "@/components/MobileBar";
import Reveal from "@/components/Reveal";
import RouteLinks from "@/components/RouteLinks";
import HeroCarousel from "@/components/HeroCarousel";
import ProcVideo from "@/components/ProcVideo";
import { WhatsIcon, Insta, Arrow } from "@/components/Icons";

const d = (i: number) => ({ "--d": `${i * 90}ms` }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />

      <main id="conteudo">
        {/* ───────── GALERIA (logo abaixo do menu) ───────── */}
        <HeroCarousel />

        {/* ───────── APRESENTAÇÃO ───────── */}
        <section className="hero" aria-labelledby="hero-title">
          <span className="hero-seal" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mark.png" alt="" width={72} height={72} />
          </span>
          <div className="hero-grid wrap">
            <div className="hero-copy">
              <p className="kicker rv" style={d(0)}>{hero.kicker}</p>
              <h1 id="hero-title" className="hero-title rv" style={d(1)}>
                Cuidado estético <em>feito para você.</em>
              </h1>
            </div>
            <div className="hero-side">
              <p className="hero-text rv" style={d(2)}>{hero.text}</p>
              <div className="hero-actions rv" style={d(3)}>
                <a className="btn btn-gold" href={waLink(defaultMsg)} target="_blank" rel="noopener">
                  <WhatsIcon /> {hero.cta}
                </a>
                <a className="link-arrow" href="#procedimentos">
                  Ver procedimentos <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── PROCEDIMENTOS ───────── */}
        <section className="band band-beige" id="procedimentos" aria-labelledby="proc-title">
          <div className="wrap">
            <header className="sec-head">
              <p className="kicker rv">{procedures.kicker}</p>
              <h2 id="proc-title" className="rv" style={d(1)}>{procedures.title}</h2>
            </header>

            <ol className="proc-grid">
              {procedures.items.map((p, i) => (
                <li key={p.name} className={`proc rv${p.video ? " proc-has-video" : ""}`} style={d(i % 3)}>
                  {p.video && <ProcVideo src={p.video} poster={p.poster} focus={p.videoFocus} />}
                  <div className="proc-top">
                    <span className="proc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span className="proc-cat">{p.cat}</span>
                  </div>
                  <h3 className="proc-name">{p.name}</h3>
                  <p className="proc-desc">{p.desc}</p>
                  <a
                    className="proc-cta"
                    href={waLink(p.msg)}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${procedures.cta} sobre ${p.name} pelo WhatsApp`}
                  >
                    {procedures.cta} <Arrow />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── SOBRE MIM ───────── */}
        <section className="band about" id="sobre" aria-labelledby="about-title">
          <div className="about-grid wrap">
            <figure className="about-media rv">
              <div className="about-frame">
                {about.photo ? (
                  <Image src={about.photo} alt={about.photoAlt} fill sizes="(max-width: 900px) 80vw, 460px" style={{ objectFit: "cover", objectPosition: about.photoFocus }} />
                ) : (
                  <div className="about-placeholder">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/img/mark.png" alt="" width={160} height={160} />
                    <span>Espaço reservado para a foto profissional</span>
                  </div>
                )}
              </div>
            </figure>

            <div className="about-copy">
              <p className="kicker rv">{about.kicker}</p>
              <h2 id="about-title" className="rv" style={d(1)}>{site.name}</h2>
              <p className="about-role rv" style={d(1)}>{site.role}</p>
              <p className="about-text rv" style={d(2)}>{about.text}</p>
              <div className="about-actions rv" style={d(3)}>
                <a className="btn btn-line" href={instaLink} target="_blank" rel="noopener">
                  <Insta /> {about.cta}
                </a>
                <a className="about-handle" href={instaLink} target="_blank" rel="noopener">@{site.instagram}</a>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── CHAMADA FINAL ───────── */}
        <section className="closing" id="contato" aria-labelledby="closing-title">
          <Image src={closing.image} alt="" fill sizes="100vw" className="closing-bg" style={{ objectFit: "cover" }} />
          <div className="closing-inner wrap">
            <p className="kicker kicker-light rv">{closing.kicker}</p>
            <h2 id="closing-title" className="rv" style={d(1)}>{closing.title}</h2>
            <p className="closing-text rv" style={d(2)}>{closing.text}</p>
            <a className="btn btn-champagne rv" style={d(3)} href={waLink(defaultMsg)} target="_blank" rel="noopener">
              <WhatsIcon /> {closing.cta}
            </a>
            <address className="closing-address rv" style={d(4)}>
              <span>{addressLine}</span>
              <span>{site.city}, {site.state}</span>
              <p className="routes-title">Como chegar</p>
              <RouteLinks />
            </address>
          </div>
        </section>
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer className="foot">
        <div className="foot-inner wrap">
          <a className="brand" href="#inicio" aria-label={`${site.name} — voltar ao início`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mark.png" alt="" width={44} height={44} />
            <span className="brand-txt">
              <span className="brand-name">{site.name}</span>
              <span className="brand-role">{site.role}</span>
            </span>
          </a>
          <nav className="foot-nav" aria-label="Rodapé">
            {nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <a className="foot-insta" href={instaLink} target="_blank" rel="noopener">
            <Insta /> @{site.instagram}
          </a>
        </div>
        <div className="foot-legal wrap">
          <p>© {new Date().getFullYear()} {site.name} · {site.role}</p>
          <p><a href={mapsLink} target="_blank" rel="noopener">{addressLine} — {site.city}, {site.state}</a></p>
          <p>Todo procedimento é indicado após avaliação individual. Imagens ilustrativas.</p>
        </div>
      </footer>

      <MobileBar />
      <Reveal />
    </>
  );
}
