/**
 * TODO O CONTEÚDO DO SITE FICA AQUI.
 * Os componentes leem deste arquivo — troque textos, contatos e imagens só aqui.
 * Itens marcados com "PREENCHER" ou "PROVISÓRIO" aguardam dados reais da Dra. Doriam.
 */

export const site = {
  name: "Dra. Doriam Silva",
  role: "Enfermeira Esteta",
  coren: "COREN-SC 566.392", // confirmado pela cliente (correção 7, 2026-12-13)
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
  /** A galeria do topo usa as fotos dos procedimentos (procedures.items[].image), trocando a cada 4 s. */
  slideMs: 3000,
  /** Mude para false quando todas as fotos forem reais — remove a etiqueta "Imagens ilustrativas". */
  imagesArePlaceholder: true,
};

/** Três diferenciais da seção de apresentação — só informações já confirmadas no projeto. */
export const highlights = [
  { label: "Formação", text: "Enfermeira com pós-graduação em Estética Avançada" },
  { label: "Atendimento", text: "Avaliação individual antes de qualquer procedimento" },
  { label: "Consultório", text: "Agronômica, Florianópolis" },
];

/**
 * image/alt/focus alimentam o carrossel do topo.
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
  how?: string;           // Como funciona? (textos: parágrafos separados por "\n\n")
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
  /** Opcional: fotos extras mostradas na galeria da página do procedimento, depois da foto principal. */
  extraImages?: { src: string; alt: string; focus?: string }[];
  /** Opcional: foto horizontal só para o carrossel do topo (no lugar de image). */
  heroImage?: string;
  heroFocus?: string;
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
      // Foto enviada pela cliente (original em /assets/1correcao.jpeg), com qualidade melhorada no Google Flow
      // (versão 2K em /assets/flow/jato-plasma-melhorada-2k.jpg).
      image: "/img/procedimentos/jato-plasma.jpg",
      alt: "Ponta do aparelho de jato de plasma aplicada na pálpebra, com mãos de luvas",
      focus: "40% 45%",
      // Versão horizontal 16:9 para o carrossel do topo (Google Flow; 2K em /assets/flow/jato-plasma-horizontal-2k.jpg).
      heroImage: "/img/procedimentos/jato-plasma-hero.jpg",
      heroFocus: "65% 30%",
      // Vídeo de fundo do card (original em /assets/jatoPlasma.mp4; áudio removido).
      video: "/video/jato-plasma.mp4",
      poster: "/video/jato-plasma-poster.jpg",
      // Variações geradas no Google Flow a partir da foto da cliente (2K em /assets/flow/).
      extraImages: [
        { src: "/img/procedimentos/jato-plasma-2.jpg", alt: "Profissional de luvas aplicando o jato de plasma na pálpebra superior, com os olhos da paciente fechados", focus: "50% 40%" },
        { src: "/img/procedimentos/jato-plasma-3.jpg", alt: "Aplicação do jato de plasma no canto externo do olho, com a paciente deitada e de olhos fechados", focus: "55% 40%" },
      ],
    },
    {
      slug: "harmonizacao-de-gluteos",
      name: "Harmonização de glúteos",
      cat: "Corporal",
      // Frase de abertura enviada pela Dra. (2026-12-13).
      desc: "Contorno, projeção e proporção em um plano de tratamento pensado para a sua anatomia.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre harmonização de glúteos.",
      content: {
        // Texto enviado pela Dra. (2026-12-13).
        how: "A harmonização de glúteos começa com uma avaliação individualizada. Na primeira consulta, conversamos sobre o que você deseja valorizar e avalio o formato, a projeção e as assimetrias da região, considerando como o contorno dos glúteos se integra à cintura, aos quadris e ao restante da silhueta.",
        goal: "Planejamento individual voltado ao contorno e às proporções dos glúteos.",
        aspects: ["Contorno dos glúteos", "Proporções dos glúteos"],
      },
      // Antes e depois enviado pela cliente, em alta definição e já sem o logo dourado na calcinha
      // (/assets/2correcaohighd.jpg), com fundo escuro para a moldura 4:5.
      image: "/img/procedimentos/gluteos-antes-depois-hd.jpg",
      // Carrossel do topo: o mesmo antes e depois à direita de um fundo escuro 16:9, deixando a esquerda livre para a legenda.
      heroImage: "/img/procedimentos/gluteos-antes-depois-banner.jpg",
      heroFocus: "90% 50%",
      alt: "Antes e depois de harmonização de glúteos, vista posterior",
      focus: "50% 75%",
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
        // Texto enviado pela Dra. (2026-12-13). Parágrafos separados por linha em branco (\n\n).
        how:
          "O tratamento começa com uma avaliação individualizada do contorno corporal. Nessa consulta, conversamos sobre as regiões que você deseja tratar e seus objetivos. Avalio as características da pele e do tecido adiposo e considero seu histórico de saúde para definir quais técnicas são adequadas ao seu caso.\n\n" +
          "Com base nessa avaliação, elaboro um plano de tratamento que pode incluir aplicação de enzimas, ultrassom e drenagem linfática, conforme a indicação de cada técnica. Antes de iniciar, explico como será cada etapa, a estimativa de sessões, os cuidados e os resultados que podemos esperar.\n\n" +
          "Ao longo do tratamento, acompanho a evolução das áreas tratadas e ajusto o plano conforme sua resposta.",
        aspects: ["Áreas de gordura localizada que incomodam você"],
      },
      // Foto específica do procedimento enviada pela cliente (original em /assets/4correcao.jpeg); também usada no carrossel do topo.
      image: "/img/procedimentos/gordura-localizada.jpg",
      alt: "Mãos com luvas aplicando injeção no abdômen marcado com grade e pontos brancos",
      focus: "62% 50%",
      heroFocus: "60% 45%",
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
      // Foto real do procedimento enviada pela cliente (original em /assets/3correcao.jpeg),
      // sem o logo dourado na calcinha (versão limpa em /assets/3correcao-sem-logo.jpg).
      image: "/img/procedimentos/subcisao.jpg",
      alt: "Mãos com luvas marcando a depressão da pele no glúteo e aplicando a subcisão com seringa",
      focus: "50% 65%",
      // Carrossel do topo: a mesma foto à direita, sobre um fundo desfocado dela mesma.
      heroImage: "/img/procedimentos/subcisao-banner.jpg",
      heroFocus: "92% 50%",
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
      // Foto do procedimento enviada pela cliente (original em /assets/5correcao.jpeg, 588×390),
      // restaurada em alta no Google Flow (2K em /assets/flow/microvasos-restaurada-2k.jpg).
      image: "/img/procedimentos/microvasos-hd.jpg",
      alt: "Mãos com luvas azuis aplicando seringa sobre vasinhos superficiais na perna",
      focus: "55% 50%",
      // Versão horizontal 16:9 da mesma cena para o carrossel do topo (Google Flow; 2K em /assets/flow/microvasos-horizontal-2k.jpg).
      heroImage: "/img/procedimentos/microvasos-hero.jpg",
      heroFocus: "65% 45%",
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
    { label: "Atendimento", text: "Consultório na Agronômica, Florianópolis" },
  ],
  // Texto enviado pela cliente (correção 7).
  text: "Sou enfermeira com pós-graduação em Estética Avançada. Meu atendimento começa com uma avaliação individualizada para compreender seus objetivos e planejar um cuidado que valorize suas características naturais.",
  text2: "Minha formação complementar inclui harmonização glútea, subcisão para celulite, toxina botulínica (Botox), jato de plasma, PEIM para secagem de microvasos e tratamento de gordura localizada.",
  /** Foto profissional da Dra. (original em /assets/Dra.png; esta versão tem uma faixa extra no topo para o arco não cortar a cabeça). photoFocus ajusta o enquadramento. */
  photo: "/img/dra-doriam-frame.jpg",
  photoAlt: "Dra. Doriam Silva, de blazer branco, preparando uma aplicação em seu consultório",
  photoFocus: "50% 0%",
  /** Fotos que se alternam com a principal (fade a cada 5 s). */
  extraPhotos: [
    {
      // Enviada pela Dra. (print original em /assets/6correcao.jpeg).
      src: "/img/dra-doriam-balanco.jpg",
      alt: "Dra. Doriam Silva sorrindo, sentada num balanço decorado com flores cor-de-rosa",
      focus: "50% 62%",
    },
  ],
};

export const closing = {
  kicker: "Florianópolis, SC",
  title: "Vamos conversar?",
  text: "Fale comigo para tirar dúvidas e combinar sua avaliação.",
  /** Fachada do Soma Tower, prédio do consultório (original em /assets/somatower.jpg). */
  image: "/img/soma-tower.jpg",
  imageFocus: "52% 35%",
};
