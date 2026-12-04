import { site, about, faq, defaultMsg } from "@/content/site";
import { waLink } from "@/lib/wa";
import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import PlanQuiz from "@/components/PlanQuiz";
import Treatments from "@/components/Treatments";
import Testimonials from "@/components/Testimonials";
import BookingForm from "@/components/BookingForm";
import MobileBar from "@/components/MobileBar";
import Reveal from "@/components/Reveal";
import { Search, List, Heart, Chat, Clip, Check, Insta } from "@/components/Icons";

export default function Home() {
  const a = site.address;
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <HeroCarousel />

        <section className="band plano" id="plano">
          <div className="wrap">
            <p className="kicker rv">Monte seu plano em 30 segundos</p>
            <h2 className="rv">Qual é o seu objetivo?</h2>
            <p className="lead rv">Escolha o que deseja e a área. Mostramos os tratamentos que costumam ser indicados — a indicação final sempre acontece na avaliação.</p>
            <PlanQuiz />
          </div>
        </section>

        <section className="band why">
          <div className="wrap">
            <div className="rv">
              <p className="kicker">Por que começar pela avaliação</p>
              <h2>Cada rosto, cada corpo, uma história diferente</h2>
              <p className="lead">Protocolos prontos ignoram a sua rotina, a sua pele e o que você realmente quer ver no espelho. Aqui o tratamento nasce de uma conversa e de um diagnóstico cuidadoso.</p>
            </div>
            <div className="why-list">
              <div className="why-item rv"><Search /><div><h3>Diagnóstico detalhado</h3><p>Análise da pele, do histórico e das suas expectativas antes de qualquer indicação.</p></div></div>
              <div className="why-item rv"><List /><div><h3>Plano claro, sem surpresas</h3><p>Você entende o que será feito, quantas sessões, os cuidados e o investimento.</p></div></div>
              <div className="why-item rv"><Heart /><div><h3>Naturalidade em primeiro lugar</h3><p>O objetivo é realçar quem você é, com segurança e respeito à sua essência.</p></div></div>
            </div>
          </div>
        </section>

        <section className="band trat" id="tratamentos">
          <div className="wrap">
            <p className="kicker rv">Conheça os serviços</p>
            <h2 className="rv">Tratamentos</h2>
            <Treatments />
            <p className="sample">Lista de exemplo — confirmar com a Dra. Doriam os procedimentos que ela realiza.</p>
          </div>
        </section>

        <section className="band sobre" id="sobre">
          <div className="wrap">
            <div className="portrait rv">
              {about.photo
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={about.photo} alt={`Foto de ${site.name}`} />
                : <video src="/img/intro.mp4" poster="/img/poster.jpg" muted playsInline autoPlay loop aria-hidden="true" />}
            </div>
            <div className="rv">
              <p className="kicker">Quem cuida de você</p>
              <h2>{site.name}</h2>
              {about.paragraphs.map((p) => <p key={p} className="lead">{p}</p>)}
              <div className="creds">{about.credentials.map((c) => <div key={c.label}><b>{c.label}</b>{c.value}</div>)}</div>
              {!about.photo && <p className="sample">Foto e biografia provisórias.</p>}
              <a className="btn line" href={waLink("Olá, Dra. Doriam! Gostaria de conversar sobre um tratamento.")} target="_blank" rel="noopener">Conversar com a Dra.</a>
            </div>
          </div>
        </section>

        <section className="band" id="como">
          <div className="wrap">
            <p className="kicker rv">Sua jornada</p>
            <h2 className="rv">Como funciona</h2>
            <div className="steps">
              <div className="step rv"><Chat /><h3>Contato</h3><p>Você chama no WhatsApp e escolhe o melhor horário para a avaliação.</p></div>
              <div className="step rv"><Search /><h3>Avaliação</h3><p>Conversa detalhada e análise para entender suas queixas e expectativas.</p></div>
              <div className="step rv"><Clip /><h3>Plano</h3><p>Indicação dos tratamentos, sessões e cuidados, explicada com clareza.</p></div>
              <div className="step rv"><Check /><h3>Acompanhamento</h3><p>Retornos programados para acompanhar e ajustar a evolução.</p></div>
            </div>
          </div>
        </section>

        <section className="band dep" id="depoimentos">
          <div className="wrap">
            <p className="kicker rv">Quem já viveu a experiência</p>
            <h2 className="rv">O que dizem as pacientes</h2>
            <Testimonials />
          </div>
        </section>

        <section className="band faq" id="duvidas">
          <div className="wrap">
            <div className="rv"><p className="kicker">Dúvidas frequentes</p><h2>Antes de agendar</h2><p className="lead">Não encontrou sua dúvida? Chame no WhatsApp, respondemos com carinho.</p></div>
            <div className="rv">
              {faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
              <p className="sample">Respostas provisórias — revisar com a Dra. Doriam.</p>
            </div>
          </div>
        </section>

        <section className="band ag" id="agendar">
          <div className="wrap">
            <div className="rv">
              <p className="kicker">Agende sua consulta personalizada</p>
              <h2>Dê o primeiro passo com uma avaliação</h2>
              <p className="lead">Preencha os dados e sua mensagem já segue pronta para o WhatsApp. A equipe confirma o melhor horário com você.</p>
              <ul className="contacts">
                <li><Chat /><div><b>WhatsApp</b><span>{site.whatsappLabel}</span></div></li>
                <li><Insta /><div><b>Instagram</b><span>@{site.instagram}</span></div></li>
              </ul>
            </div>
            <BookingForm />
          </div>
        </section>

        <section className="band info" id="contato">
          <div className="wrap">
            <div>
              <p className="kicker">Horário de atendimento</p>
              <ul className="hours">{site.hours.map((h) => <li key={h.day}><span>{h.day}</span><span>{h.time}</span></li>)}</ul>
            </div>
            <div>
              <p className="kicker">Endereço</p>
              <p style={{ margin: 0 }}>{a.street}<br />{a.district} — {a.city}/{a.state}<br />CEP {a.zip}</p>
              {a.mapsQuery && <a className="btn line" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(a.mapsQuery)}`} target="_blank" rel="noopener">Como chegar</a>}
            </div>
            <div className="map">
              {a.mapsQuery
                ? <iframe title="Mapa da clínica" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(a.mapsQuery)}&output=embed`} />
                : <span>Mapa do Google aparece aqui<br />(preencha address.mapsQuery)</span>}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <a className="brand" href="#inicio">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mark.png" alt="" width={48} height={48} />
            <span><b>{site.name}</b><small>{site.role}</small></span>
          </a>
          <div className="social">
            <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener" aria-label="Instagram"><Insta /></a>
            <a href={waLink(defaultMsg)} target="_blank" rel="noopener" aria-label="WhatsApp"><Chat /></a>
          </div>
          <p className="legal">© {new Date().getFullYear()} {site.name} · Enfermeira · Estética Avançada · COREN: {site.coren}. Imagens ilustrativas. Os resultados podem variar de pessoa para pessoa; todo procedimento é indicado após avaliação individual.</p>
        </div>
      </footer>
      <MobileBar />
      <Reveal />
    </>
  );
}
