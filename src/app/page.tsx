import Image from "next/image";
import Link from "next/link";
import { site, hero, highlights, procedures, steps, about, closing, mapsEmbed } from "@/content/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Reveal from "@/components/Reveal";
import RouteLinks from "@/components/RouteLinks";
import SectionVideo from "@/components/SectionVideo";
import { PlusIcon, ChatIcon, ClipboardIcon, PlanIcon, PinIcon } from "@/components/Icons";

const d = (i: number) => ({ "--d": `${i * 90}ms` }) as React.CSSProperties;
const stepIcons = [ChatIcon, ClipboardIcon, PlanIcon];

export default function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />

      <main id="conteudo">
        {/* ───────── APRESENTAÇÃO ───────── */}
        <section className="hero" aria-labelledby="hero-title">
          <SectionVideo className="hero-bg" src="/video/cuidado-bg.mp4" poster="/video/cuidado-bg-poster.jpg" />
          <div className="hero-grid wrap">
            <div className="hero-copy">
              <p className="kicker rv" style={d(0)}>{hero.kicker}</p>
              <h1 id="hero-title" className="hero-title rv" style={d(1)}>
                Cuidado estético <em>feito para você.</em>
              </h1>
              <p className="hero-text rv" style={d(2)}>{hero.text}</p>
              {/* quem atende, já na abertura (com o registro profissional) */}
              <a className="hero-by rv" style={d(3)} href="#sobre">
                <Image src={about.avatar} alt="" width={56} height={56} className="hero-by-img" />
                <span>
                  <b>{site.name}</b>
                  <small>{site.role} · {site.coren}</small>
                </span>
              </a>
            </div>
            <figure className="hero-media rv" style={d(2)}>
              <Image
                src="/img/cuidado-estetico-ponte.png"
                alt="Silhueta de mulher envolta em tecido, com o rosto voltado para cima, diante do desenho da Ponte Hercílio Luz"
                fill
                sizes="(max-width: 900px) 78vw, 440px"
                style={{ objectFit: "contain" }}
              />
            </figure>
          </div>

          <ul className="hero-highlights wrap" aria-label="Diferenciais">
            {highlights.map((h, k) => (
              <li key={h.label} className="rv" style={d(k)}>
                <span className="hl-num" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>
                <span className="hl-label">{h.label}</span>
                <p className="hl-text">{h.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── PROCEDIMENTOS ───────── */}
        <section className="band band-beige seal-host" id="procedimentos" aria-labelledby="proc-title">
          {/* selo DS na emenda entre a abertura e os procedimentos */}
          <span className="hero-seal" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mark.png" alt="" width={72} height={72} />
          </span>
          <div className="wrap">
            <header className="sec-head sec-head-split">
              <div>
                <p className="kicker rv">{procedures.kicker}</p>
                <h2 id="proc-title" className="rv" style={d(1)}>{procedures.title}</h2>
              </div>
              <p className="sec-lead rv" style={d(2)}>
                Conheça cada procedimento. A indicação é sempre definida na avaliação individual.
              </p>
            </header>

            <ol className="proc-grid">
              {procedures.items.map((p, i) => (
                <li key={p.slug} className="proc rv" style={d(i % 3)}>
                  {/* card limpo: fotos, vídeos e detalhes ficam na página do procedimento */}
                  <div className="proc-meta">
                    <span className="proc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span className="proc-cat">{p.cat}</span>
                  </div>
                  <h3 className="proc-name">
                    <Link className="proc-link" href={`/procedimentos/${p.slug}`}>{p.name}</Link>
                  </h3>
                  <p className="proc-desc">{p.desc}</p>
                  <span className="proc-plus" aria-hidden="true"><PlusIcon /></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── SOBRE MIM ───────── */}
        <section className="band about" id="sobre" aria-labelledby="about-title">
          <SectionVideo className="about-bg" src="/video/cuidado-bg.mp4" poster="/video/cuidado-bg-poster.jpg" />
          <div className="about-grid wrap">
            <figure className="about-media rv">
              <div className="about-frame">
                {about.photo ? (
                  <Image src={about.photo} alt={about.photoAlt} fill sizes="(max-width: 900px) 80vw, 480px" style={{ objectFit: "cover", objectPosition: about.photoFocus }} />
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
              <dl className="about-facts rv" style={d(3)}>
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ───────── COMO FUNCIONA A AVALIAÇÃO ───────── */}
        <section className="band band-beige steps" id="avaliacao" aria-labelledby="steps-title">
          <div className="wrap">
            <header className="sec-head sec-head-split">
              <div>
                <p className="kicker rv">{steps.kicker}</p>
                <h2 id="steps-title" className="rv" style={d(1)}>{steps.title}</h2>
              </div>
              <p className="sec-lead rv" style={d(2)}>{steps.note}</p>
            </header>

            <ol className="steps-grid">
              {steps.items.map((st, k) => {
                const Icon = stepIcons[k] ?? PlanIcon;
                return (
                  <li key={st.n} className="step rv" style={d(k)}>
                    <div className="step-head">
                      <span className="step-n">{st.n}</span>
                      <Icon className="step-icon" />
                    </div>
                    <h3 className="step-title">{st.title}</h3>
                    <p className="step-text">{st.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ───────── CHAMADA FINAL ───────── */}
        <section className="closing" id="contato" aria-labelledby="closing-title">
          <Image src={closing.image} alt="" fill sizes="100vw" className="closing-bg" style={{ objectFit: "cover", objectPosition: closing.imageFocus }} />
          <div className="closing-inner wrap">
            <p className="kicker kicker-light rv">{closing.kicker}</p>
            <h2 id="closing-title" className="rv" style={d(1)}>{closing.title}</h2>
            <p className="closing-text rv" style={d(2)}>{closing.text}</p>

            <div className="closing-card rv" style={d(3)}>
              <address className="closing-info">
                <div className="closing-addr">
                  <PinIcon className="closing-pin" />
                  <div>
                    <p className="closing-label">Endereço</p>
                    <p className="addr-main">{site.address.street}</p>
                    <p>{site.address.complement} · {site.address.district}</p>
                    <p>{site.city}, {site.state}</p>
                  </div>
                </div>
                <div className="closing-routes">
                  <p className="closing-label">Como chegar</p>
                  <RouteLinks />
                </div>
              </address>
              <div className="closing-map">
                <iframe
                  src={mapsEmbed}
                  title={`Mapa: ${site.address.street}, ${site.city}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBar />
      <Reveal />
    </>
  );
}
