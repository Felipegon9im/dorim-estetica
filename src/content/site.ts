/**
 * TODO O CONTEÚDO DO SITE FICA AQUI.
 * Os componentes leem deste arquivo — troque textos, contatos e imagens só aqui.
 * Itens marcados com "PREENCHER" ou "PROVISÓRIO" aguardam dados reais da Dra. Doriam.
 */

export const site = {
  name: "Dra. Doriam Silva",
  role: "Enfermeira Esteta",
  city: "Florianópolis",
  state: "SC",
  url: "https://www.dradoriamsilva.com.br", // PROVISÓRIO: domínio final (usado no SEO e no sitemap)
  description:
    "Dra. Doriam Silva, enfermeira esteta em Florianópolis. Procedimentos faciais e corporais com avaliação individual. Agende pelo WhatsApp.",
  /**
   * PREENCHER: número do WhatsApp — 55 + DDD + número, só dígitos (ex.: "5548999999999").
   * Enquanto estiver vazio, os botões abrem o WhatsApp com a mensagem pronta
   * para a pessoa escolher o contato (nenhum número é inventado).
   */
  whatsapp: "",
  instagram: "dr.doriam_silva_",
  email: "dra.doriam26@gmail.com",
  /** PREENCHER: número de inscrição no COREN (ex.: "COREN-SC 123456"). Aparece na abertura, no "Sobre mim" e no rodapé. */
  coren: "COREN-SC (número)",
  address: {
    street: "R. Dr. Carlos Corrêa, 141",
    complement: "Sala 802",
    district: "Agronômica",
    zip: "", // PREENCHER: CEP (opcional, usado só nos dados para o Google)
  },
};

/** Endereço em uma linha e link do Google Maps (usados na chamada final e no rodapé). */
export const addressLine = `${site.address.street} · ${site.address.complement} · ${site.address.district}`;
const fullAddress = `${site.address.street}, ${site.address.district}, ${site.city} - ${site.state}`;
const q = encodeURIComponent(fullAddress);
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${q}`;
/** Mapa incorporado no rodapé (não precisa de chave de API). */
export const mapsEmbed = `https://www.google.com/maps?q=${q}&z=16&output=embed`;

/** Botões "Como chegar" (ícones oficiais via Simple Icons). */
export const routes = [
  { id: "googlemaps", label: "Google Maps", href: `https://www.google.com/maps/dir/?api=1&destination=${q}` },
  { id: "waze", label: "Waze", href: `https://waze.com/ul?q=${q}&navigate=yes` },
  {
    id: "uber",
    label: "Uber",
    href: `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${q}&dropoff[nickname]=${encodeURIComponent(site.name)}`,
  },
] as const;

export const defaultMsg = "Olá, Dra. Doriam! Gostaria de agendar uma avaliação.";

/**
 * Pré-atendimento do botão flutuante do WhatsApp.
 * A pessoa escolhe procedimento, dia e período; o site monta a mensagem e abre o WhatsApp.
 * Nada é salvo no site e nenhum horário é reservado automaticamente: a Dra. confirma pelo WhatsApp.
 * PROVISÓRIO: confirmar com a Dra. os dias da semana e os períodos de atendimento.
 */
export const booking = {
  greeting: "Olá! Posso iniciar seu agendamento?",
  weekdays: [1, 2, 3, 4, 5], // 0 = domingo … 6 = sábado
  periods: ["Manhã", "Tarde"],
  daysAhead: 14, // quantos dias à frente aparecem na agenda
};

/** Links com "/" na frente funcionam na página inicial e nas páginas de cada procedimento. */
export const nav = [
  { href: "/#procedimentos", label: "Procedimentos" },
  { href: "/#sobre", label: "Sobre mim" },
  { href: "/#avaliacao", label: "Avaliação" },
  { href: "/#contato", label: "Contato" },
];

export const hero = {
  kicker: "Estética avançada em Florianópolis",
  title: "Cuidado estético feito para você.",
  text: "Procedimentos faciais e corporais com avaliação individual e atenção às suas características naturais.",
  cta: "Agendar pelo WhatsApp",
  /** Mude para false quando todas as fotos dos procedimentos forem reais — remove a etiqueta "Imagens ilustrativas". */
  imagesArePlaceholder: true,
};

/** Três diferenciais da seção de apresentação — só informações já confirmadas no projeto (sem repetir o "Sobre mim"). */
export const highlights = [
  { label: "Abordagem", text: "Plano individual, com atenção às suas características naturais" },
  { label: "Atendimento", text: "Avaliação individual antes de qualquer procedimento" },
  { label: "Consultório", text: "Agronômica, Florianópolis" },
];

/**
 * image/alt/focus alimentam a galeria de cada página de procedimento.
 * PROVISÓRIO: fotos ilustrativas do Unsplash (licença gratuita) — não são pacientes da Dra. Doriam.
 * Para usar fotos reais (com autorização de imagem por escrito), salve em /public/img/procedimentos/
 * e troque por "/img/procedimentos/botox.jpg". focus ajusta o enquadramento (ex.: "50% 30%").
 */
/**
 * Conteúdo das páginas individuais. SÓ PREENCHA COM TEXTO APROVADO PELA DRA. DORIAM.
 * Campo vazio = pendente: em desenvolvimento (npm run dev) aparece uma caixa tracejada
 * "Pendente"; no site publicado o campo simplesmente não aparece.
 */
export type ProcContent = {
  /** Entenda o procedimento */
  what?: string;          // O que é?
  how?: string;           // Como funciona?
  goal?: string;          // Qual é o objetivo?
  aspects?: string[];     // Quais aspectos estéticos busca abordar?
  /** Importância e benefícios (sem garantir resultados) */
  purpose?: string;       // Finalidade do procedimento
  benefits?: string[];    // Possíveis benefícios
  motivations?: string[]; // Necessidades estéticas que podem motivar a procura
  /** Cuidados e orientações */
  preparation?: string[];       // Preparação
  aftercare?: string[];         // Cuidados posteriores
  contraindications?: string[]; // Possíveis contraindicações e restrições
  recommendations?: string[];   // Recomendações profissionais
};

export type Procedure = {
  /** Endereço da página do procedimento: /procedimentos/<slug> */
  slug: string;
  name: string; cat: string; desc: string; msg: string;
  /** Conteúdo da página /procedimentos/<slug>. Ver ProcContent abaixo. */
  content: ProcContent;
  image: string; alt: string; focus?: string;
  /** Opcional: vídeo de fundo do card na seção Procedimentos (sem áudio, em loop, sem controles). */
  video?: string;
  /** Capa mostrada enquanto o vídeo carrega. */
  poster?: string;
  /** Enquadramento do vídeo no card (object-position). Padrão: "50% 22%". */
  videoFocus?: string;
};

export const procedures = {
  kicker: "Cuidados faciais e corporais",
  title: "Procedimentos",
  cta: "Pedir informações",
  items: [
    {
      slug: "botox",
      name: "Botox",
      cat: "Facial",
      desc: "Toxina botulínica para suavizar linhas de expressão, com avaliação dos movimentos do rosto.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre Botox.",
      content: {
        // Aprovado: frase da descrição. Demais campos: PENDENTE (aguardando a Dra.).
        what: "Aplicação de toxina botulínica para suavizar linhas de expressão, com avaliação dos movimentos do rosto.",
        aspects: ["Linhas de expressão do rosto"],
      },
      image: "https://images.unsplash.com/photo-1746708810803-722593e53772",
      alt: "Aplicação de toxina botulínica na testa",
      focus: "50% 35%",
      // Vídeo de fundo do card na seção Procedimentos (original em /assets/botox.mp4; áudio removido).
      video: "/video/botox.mp4",
      poster: "/video/botox-poster.jpg",
    },
    {
      slug: "jato-de-plasma",
      name: "Jato de plasma",
      cat: "Pele",
      desc: "Avaliação da pele e da área de interesse para definir se o procedimento é indicado para você.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre jato de plasma.",
      content: {
        // PENDENTE: a descrição aprovada só fala da avaliação da pele. Aguardando textos da Dra.
        aspects: ["Pele, na área de interesse definida na avaliação"],
      },
      image: "https://images.unsplash.com/photo-1761819920857-7edc5e808fd3",
      alt: "Tratamento estético com aparelho na pele do rosto",
      focus: "60% 40%",
      // Vídeo de fundo do card (original em /assets/jatoPlasma.mp4; áudio removido).
      video: "/video/jato-plasma.mp4",
      poster: "/video/jato-plasma-poster.jpg",
    },
    {
      slug: "harmonizacao-de-gluteos",
      name: "Harmonização de glúteos",
      cat: "Corporal",
      desc: "Planejamento individual voltado ao contorno e às proporções dos glúteos.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre harmonização de glúteos.",
      content: {
        goal: "Planejamento individual voltado ao contorno e às proporções dos glúteos.",
        aspects: ["Contorno dos glúteos", "Proporções dos glúteos"],
      },
      // Foto enviada pela cliente (original em /assets/gluteonovaimagem.jfif).
      image: "/img/procedimentos/gluteos.jpg",
      alt: "Profissional de luvas realizando aplicação com seringa na região dos glúteos",
      focus: "50% 45%",
      // Vídeo gerado a partir da foto /assets/gluteonovaimagem.jfif (aproximação lenta, loop de 8 s).
      video: "/video/gluteos-aplicacao.mp4",
      poster: "/video/gluteos-aplicacao-poster.jpg",
      videoFocus: "50% 40%",
    },
    {
      slug: "gordura-localizada",
      name: "Tratamento de gordura localizada",
      cat: "Corporal",
      desc: "Avaliação das áreas que incomodam você e orientação sobre as opções de tratamento.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre tratamento de gordura localizada.",
      content: {
        aspects: ["Áreas de gordura localizada que incomodam você"],
      },
      image: "https://images.unsplash.com/photo-1761819922058-d15028ed9817",
      alt: "Tratamento corporal com aparelho na região do abdômen",
      focus: "40% 50%",
      // Vídeo de fundo do card (original em /assets/gorduralocalizada.mp4; áudio removido).
      video: "/video/gordura-localizada.mp4",
      poster: "/video/gordura-localizada-poster.jpg",
      videoFocus: "50% 50%",
    },
    {
      slug: "subcisao-de-celulite",
      name: "Subcisão de celulite",
      cat: "Corporal",
      desc: "Avaliação das depressões da pele para identificar quais podem ter indicação de subcisão.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre subcisão de celulite.",
      content: {
        aspects: ["Depressões da pele associadas à celulite"],
      },
      image: "https://images.unsplash.com/photo-1790244561081-b3f7dddc32e8",
      alt: "Cuidado corporal nas pernas com rolo de massagem de madeira",
      focus: "50% 50%",
      // Vídeo gerado a partir da foto /assets/celulite.jfif (aproximação lenta na lupa, em loop de 8 s).
      video: "/video/celulite.mp4",
      poster: "/video/celulite-poster.jpg",
      videoFocus: "50% 55%",
    },
    {
      slug: "secagem-de-microvasos",
      name: "Secagem de microvasos",
      cat: "Corporal",
      desc: "Avaliação dos vasinhos superficiais para orientar a indicação do procedimento.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre secagem de microvasos.",
      content: {
        aspects: ["Vasinhos superficiais da pele"],
      },
      image: "https://images.unsplash.com/photo-1773840356557-f8617677f2d9",
      alt: "Pernas femininas em fundo neutro",
      focus: "50% 40%",
      // Vídeo gerado a partir da foto /assets/microvasinho.jfif (aproximação lenta na lupa, em loop de 8 s).
      video: "/video/microvasos.mp4",
      poster: "/video/microvasos-poster.jpg",
      videoFocus: "55% 50%",
    },
  ] as Procedure[],
};

/**
 * Textos comuns às páginas de procedimento (avaliação e chamada final).
 * Derivados do texto "Sobre mim" já aprovado — REVISAR com a Dra. Doriam.
 */
export const procedureDetail = {
  evaluation: [
    "Cada pessoa tem características, histórico de saúde e objetivos diferentes. Por isso, nenhum procedimento é realizado sem uma avaliação individual.",
    "Na avaliação, conversamos sobre seus objetivos, seu histórico de saúde e os cuidados envolvidos. É a partir dela que se define se existe indicação e qual plano faz sentido para você.",
  ],
  careFallback: "As orientações de preparo, os cuidados posteriores e as possíveis contraindicações são explicados individualmente na avaliação, de acordo com o seu caso.",
  resultsNote: "Nenhum resultado é prometido ou garantido. A indicação depende da avaliação individual.",
  ctaTitle: "Seu cuidado começa com uma boa avaliação.",
  ctaText: "Entre em contato para esclarecer suas dúvidas e saber mais sobre a avaliação individualizada.",
};

/** Seção "Como funciona a avaliação". */
export const steps = {
  kicker: "Do primeiro contato ao plano",
  title: "Como funciona a avaliação",
  items: [
    { n: "01", title: "Primeiro contato", text: "Você envia uma mensagem pelo WhatsApp, tira as dúvidas iniciais e combinamos o melhor horário para a avaliação." },
    { n: "02", title: "Avaliação individual", text: "No consultório, conversamos sobre seus objetivos, seu histórico de saúde e os cuidados envolvidos." },
    { n: "03", title: "Planejamento personalizado", text: "Quando há indicação, definimos um plano individual para você, respeitando suas características naturais." },
  ],
  note: "Nenhum procedimento é indicado sem avaliação.",
};

export const about = {
  kicker: "Sobre mim",
  /** Só informações já confirmadas pela cliente (não acrescentar títulos sem confirmação). */
  facts: [
    { label: "Formação", text: "Enfermagem · Pós-graduação em Estética Avançada" },
    { label: "Registro profissional", text: site.coren },
  ],
  text: "Sou enfermeira, com pós-graduação em Estética Avançada. Meu trabalho começa sempre por uma avaliação individual, para que cada indicação respeite o seu objetivo e as suas características naturais.",
  /** Retrato pequeno usado na abertura (recorte de /assets/Dra.png). */
  avatar: "/img/dra-doriam-avatar.jpg",
  /** Foto profissional da Dra. (original em /assets/Dra.png; esta versão tem uma faixa extra no topo para o arco não cortar a cabeça). photoFocus ajusta o enquadramento. */
  photo: "/img/dra-doriam-frame.jpg",
  photoAlt: "Dra. Doriam Silva, de blazer branco, preparando uma aplicação em seu consultório",
  photoFocus: "50% 0%",
};

export const closing = {
  kicker: "Florianópolis, SC",
  title: "Vamos conversar?",
  text: "Fale comigo para tirar dúvidas e combinar sua avaliação.",
  /** Fachada do Soma Tower, prédio do consultório (original em /assets/somatower.jpg). */
  image: "/img/soma-tower.jpg",
  imageFocus: "52% 35%",
};
