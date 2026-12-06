import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, procedures, procedureDetail, steps, hero, type Procedure } from "@/content/site";
import { waLink } from "@/lib/wa";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Reveal from "@/components/Reveal";
import ProcGallery, { type Media } from "@/components/ProcGallery";
import ProcTabs, { type Tab } from "@/components/ProcTabs";
import { WhatsIcon } from "@/components/Icons";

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
    <div className="pd-block">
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
  const rel = related(p);

  // vídeo primeiro, depois a foto (marcada como ilustrativa quando vem de banco de imagens)
  const media: Media[] = [
    ...(p.video ? [{ type: "video" as const, src: p.video, poster: p.poster, focus: p.videoFocus, label: "Vídeo" }] : []),
    { type: "image" as const, src: p.image, alt: p.alt, focus: p.focus, label: "Foto", illustrative: hero.imagesArePlaceholder && !p.image.startsWith("/") },
  ];

  const tabs: Tab[] = [
    ...(show(understand) ? [{
      id: "entenda", label: "Entenda",
      content: <div className="pd-grid">{understand.map((f) => <Block key={f.title} f={f} />)}</div>,
    }] : []),
    ...(show(benefits) ? [{
      id: "beneficios", label: "Benefícios estéticos",
      content: (
        <>
          <div className="pd-grid">{benefits.map((f) => <Block key={f.title} f={f} />)}</div>
          <p className="pd-note">{procedureDetail.resultsNote}</p>
        </>
      ),
    }] : []),
    {
      id: "cuidados", label: "Cuidados",
      content: (
        <>
          {(showPending || careFilled) && <div className="pd-grid">{care.map((f) => <Block key={f.title} f={f} />)}</div>}
          {!careFilled && <p className="pd-note">{procedureDetail.careFallback}</p>}
        </>
      ),
    },
    {
      id: "avaliacao", label: "Avaliação",
      content: (
        <div className="pd-eval">
          <div className="pd-eval-text">
            {procedureDetail.evaluation.map((t) => <p key={t}>{t}</p>)}
            <p className="pd-eval-strong">A indicação deste procedimento depende sempre dessa avaliação.</p>
          </div>
          <ol className="pd-steps">
            {steps.items.map((st) => (
              <li key={st.n}>
                <span className="pd-steps-n">{st.n}</span>
                <h3 className="pd-h3">{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
  ];

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />

      <main id="conteudo" className="pd">
        {/* 1 — APRESENTAÇÃO: texto + galeria (vídeo e fotos) + um único botão de agendar */}
        <section className="pd-hero" aria-labelledby="pd-title">
          <div className="pd-hero-grid wrap">
            <div className="pd-hero-copy">
              <nav className="pd-crumbs" aria-label="Você está em">
                <ol>
                  <li><Link href="/">Início</Link></li>
                  <li><Link href="/#procedimentos">Procedimentos</Link></li>
                  <li aria-current="page">{p.name}</li>
                </ol>
              </nav>
              <p className="kicker">{p.cat}</p>
              <h1 id="pd-title" className="pd-title">{p.name}</h1>
              <p className="pd-lead">{p.desc}</p>
              <a className="btn btn-gold" href={waLink(p.msg)} target="_blank" rel="noopener">
                <WhatsIcon /> {procedureDetail.ctaButton}
              </a>
            </div>
            <ProcGallery items={media} name={p.name} />
          </div>
        </section>

        {/* 2 — DETALHES EM ABAS (menos rolagem) */}
        <section className="band band-beige pd-details" aria-label={`Detalhes sobre ${p.name}`}>
          <div className="wrap">
            <ProcTabs tabs={tabs} />
          </div>
        </section>

        {/* 3 — OUTROS PROCEDIMENTOS (o card inteiro é o link) */}
        <section className="pd-related" aria-labelledby="rel-title">
          <div className="wrap">
            <h2 id="rel-title" className="pd-rel-title">Outros procedimentos</h2>
            <ul className="rel-grid">
              {rel.map((o) => (
                <li key={o.slug}>
                  <Link className="rel" href={`/procedimentos/${o.slug}`}>
                    <span className="rel-media">
                      <Image src={relThumb(o)} alt="" fill sizes="88px" style={{ objectFit: "cover", objectPosition: o.videoFocus ?? o.focus ?? "50% 50%" }} />
                    </span>
                    <span className="rel-txt">
                      <span className="rel-cat">{o.cat}</span>
                      <span className="rel-name">{o.name}</span>
                    </span>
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
