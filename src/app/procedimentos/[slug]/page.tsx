import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, procedures, procedureDetail, steps, closing, hero, type Procedure } from "@/content/site";
import { waLink } from "@/lib/wa";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Reveal from "@/components/Reveal";
import ProcVideo from "@/components/ProcVideo";
import { WhatsIcon, Arrow, ArrowLeft } from "@/components/Icons";

/** Uma página estática por procedimento (/procedimentos/<slug>), gerada no build. */
export const dynamicParams = false;
export function generateStaticParams() {
  return procedures.items.map((p) => ({ slug: p.slug }));
}

const find = (slug: string) => procedures.items.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  const title = `${p.name} em ${site.city} | ${site.name}, ${site.role}`;
  const description = `${p.name} em ${site.city} (${site.address.district}) com ${site.name}. ${p.desc} Agende sua avaliação pelo WhatsApp.`;
  return {
    title,
    description,
    alternates: { canonical: `/procedimentos/${p.slug}` },
    openGraph: {
      title, description, type: "website", locale: "pt_BR", siteName: site.name,
      url: `/procedimentos/${p.slug}`,
      images: [{ url: p.poster ?? `${p.image}?w=1200&q=80`, alt: p.alt }],
    },
  };
}

/* ---------- blocos de conteúdo ---------- */

/** Em desenvolvimento, campos vazios aparecem como "Pendente"; no site publicado são omitidos. */
const showPending = process.env.NODE_ENV !== "production";
type Field = { title: string; text?: string; list?: string[] };
const filled = (f: Field) => Boolean(f.text || f.list?.length);

function Block({ f }: { f: Field }) {
  if (!filled(f)) {
    return showPending ? (
      <div className="pd-block pd-pending">
        <h3 className="pd-h3">{f.title}</h3>
        <p className="pd-pending-tag">Pendente · aguardando texto aprovado pela Dra. Doriam</p>
      </div>
    ) : null;
  }
  return (
    <div className="pd-block rv">
      <h3 className="pd-h3">{f.title}</h3>
      {f.text && <p>{f.text}</p>}
      {f.list?.length ? <ul className="pd-list">{f.list.map((li) => <li key={li}>{li}</li>)}</ul> : null}
    </div>
  );
}

/** Miniatura: foto própria (local, em /img) tem prioridade; senão, a capa do vídeo; senão, a foto ilustrativa. */
const relThumb = (o: Procedure) => (o.image.startsWith("/") ? o.image : o.poster ?? o.image);

/** Procedimentos relacionados: mesma categoria primeiro, depois os demais (máx. 3). */
function related(p: Procedure) {
  const rest = procedures.items.filter((o) => o.slug !== p.slug);
  return [...rest.filter((o) => o.cat === p.cat), ...rest.filter((o) => o.cat !== p.cat)].slice(0, 3);
}

export default async function ProcedurePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const c = p.content;

  const understand: Field[] = [
    { title: "O que é?", text: c.what },
    { title: "Como funciona?", text: c.how },
    { title: "Qual é o objetivo?", text: c.goal },
    { title: "Quais aspectos estéticos busca abordar?", list: c.aspects },
  ];
  const benefits: Field[] = [
    { title: "Finalidade do procedimento", text: c.purpose },
    { title: "Possíveis benefícios", list: c.benefits },
    { title: "O que pode motivar a procura", list: c.motivations },
  ];
  const care: Field[] = [
    { title: "Preparação", list: c.preparation },
    { title: "Cuidados posteriores", list: c.aftercare },
    { title: "Possíveis contraindicações e restrições", list: c.contraindications },
    { title: "Recomendações profissionais", list: c.recommendations },
  ];
  const show = (fs: Field[]) => showPending || fs.some(filled);
  const careFilled = care.some(filled);
  let n = 0;
  const num = () => String(++n).padStart(2, "0");
  const rel = related(p);

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />

      <main id="conteudo" className="pd">
        {/* 1 — HERO */}
        <section className="pd-hero" aria-labelledby="pd-title">
          <Image src={p.image} alt={p.alt} fill priority sizes="100vw" className="pd-hero-img" style={{ objectFit: "cover", objectPosition: p.focus ?? "50% 50%" }} />
          {p.video && <ProcVideo src={p.video} poster={p.poster} focus={p.videoFocus} />}
          {!p.video && <span className="proc-veil" aria-hidden="true" />}
          <div className="pd-hero-inner wrap">
            <nav className="pd-crumbs" aria-label="Você está em">
              <ol>
                <li><Link href="/">Início</Link></li>
                <li><Link href="/#procedimentos">Procedimentos</Link></li>
                <li aria-current="page">{p.name}</li>
              </ol>
            </nav>
            <p className="kicker kicker-light">{p.cat}</p>
            <h1 id="pd-title" className="pd-title">{p.name}</h1>
            <p className="pd-lead">{p.desc}</p>
            <div className="pd-hero-actions">
              <a className="btn btn-champagne btn-lg" href={waLink(p.msg)} target="_blank" rel="noopener">
                <WhatsIcon /> {procedures.cta}
              </a>
              <Link className="pd-back" href="/#procedimentos"><ArrowLeft /> Todos os procedimentos</Link>
            </div>
          </div>
          {hero.imagesArePlaceholder && <span className="pd-tag">Imagem ilustrativa</span>}
        </section>

        {/* 2 — ENTENDA O PROCEDIMENTO */}
        {show(understand) && (
          <section className="band pd-sec-wrap" aria-labelledby="sec-entenda">
            <div className="pd-split wrap">
              <header className="pd-side">
                <span className="pd-n" aria-hidden="true">{num()}</span>
                <h2 id="sec-entenda" className="pd-h2 rv">Entenda o procedimento</h2>
              </header>
              <div className="pd-blocks">{understand.map((f) => <Block key={f.title} f={f} />)}</div>
            </div>
          </section>
        )}

        {/* 3 — IMPORTÂNCIA E BENEFÍCIOS */}
        {show(benefits) && (
          <section className="band band-beige pd-sec-wrap" aria-labelledby="sec-beneficios">
            <div className="pd-split wrap">
              <header className="pd-side">
                <span className="pd-n" aria-hidden="true">{num()}</span>
                <h2 id="sec-beneficios" className="pd-h2 rv">Importância e benefícios</h2>
              </header>
              <div className="pd-blocks">
                {benefits.map((f) => <Block key={f.title} f={f} />)}
                <p className="pd-note">{procedureDetail.resultsNote}</p>
              </div>
            </div>
          </section>
        )}

        {/* 4 — AVALIAÇÃO INDIVIDUALIZADA */}
        <section className="band pd-sec-wrap pd-eval" aria-labelledby="sec-avaliacao">
          <div className="pd-split wrap">
            <header className="pd-side">
              <span className="pd-n" aria-hidden="true">{num()}</span>
              <h2 id="sec-avaliacao" className="pd-h2 rv">Avaliação individualizada</h2>
            </header>
            <div className="pd-blocks">
              <div className="pd-eval-text rv">
                {procedureDetail.evaluation.map((t) => <p key={t}>{t}</p>)}
                <p className="pd-eval-strong">A indicação deste procedimento depende sempre dessa avaliação.</p>
              </div>
              <ol className="pd-steps">
                {steps.items.map((st) => (
                  <li key={st.n} className="rv">
                    <span className="pd-steps-n">{st.n}</span>
                    <h3 className="pd-h3">{st.title}</h3>
                    <p>{st.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 5 — CUIDADOS E ORIENTAÇÕES */}
        <section className="band band-beige pd-sec-wrap" aria-labelledby="sec-cuidados">
          <div className="pd-split wrap">
            <header className="pd-side">
              <span className="pd-n" aria-hidden="true">{num()}</span>
              <h2 id="sec-cuidados" className="pd-h2 rv">Cuidados e orientações</h2>
            </header>
            <div className="pd-blocks">
              {(showPending || careFilled) && <div className="pd-care">{care.map((f) => <Block key={f.title} f={f} />)}</div>}
              {!careFilled && <p className="pd-note">{procedureDetail.careFallback}</p>}
            </div>
          </div>
        </section>

        {/* 6 — CTA FINAL */}
        <section className="closing pd-cta" aria-labelledby="pd-cta-title">
          <Image src={closing.image} alt="" fill sizes="100vw" className="closing-bg" style={{ objectFit: "cover" }} />
          <div className="closing-inner wrap">
            <p className="kicker kicker-light rv">{p.name}</p>
            <h2 id="pd-cta-title" className="pd-cta-title rv">{procedureDetail.ctaTitle}</h2>
            <p className="closing-text rv">{procedureDetail.ctaText}</p>
            <a className="btn btn-champagne btn-lg rv" href={waLink(p.msg)} target="_blank" rel="noopener">
              <WhatsIcon /> {procedureDetail.ctaButton}
            </a>
          </div>
        </section>

        {/* Procedimentos relacionados */}
        <section className="band pd-related" aria-labelledby="rel-title">
          <div className="wrap">
            <header className="sec-head sec-head-split">
              <div>
                <p className="kicker">Continue conhecendo</p>
                <h2 id="rel-title">Procedimentos relacionados</h2>
              </div>
              <Link className="link-arrow" href="/#procedimentos"><ArrowLeft /> Voltar aos procedimentos</Link>
            </header>
            <ul className="rel-grid">
              {rel.map((o) => (
                <li key={o.slug} className="rv">
                  <Link className="rel" href={`/procedimentos/${o.slug}`}>
                    <span className="rel-media">
                      <Image src={relThumb(o)} alt={o.alt} fill sizes="(max-width: 760px) 100vw, 400px" style={{ objectFit: "cover", objectPosition: o.videoFocus ?? o.focus ?? "50% 50%" }} />
                    </span>
                    <span className="rel-cat">{o.cat}</span>
                    <h3 className="rel-name">{o.name}</h3>
                    <span className="rel-more">Conhecer procedimento <Arrow /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBar />
      <Reveal />
    </>
  );
}
