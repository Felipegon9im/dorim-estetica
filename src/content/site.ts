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

export const nav = [
  { href: "#procedimentos", label: "Procedimentos" },
  { href: "#sobre", label: "Sobre mim" },
  { href: "#contato", label: "Contato" },
];

export const hero = {
  kicker: "Estética avançada em Florianópolis",
  title: "Cuidado estético feito para você.",
  text: "Procedimentos faciais e corporais com avaliação individual e atenção às suas características naturais.",
  cta: "Agendar pelo WhatsApp",
  /** A galeria do topo usa as fotos dos procedimentos (procedures.items[].image), trocando a cada 4 s. */
  slideMs: 4000,
  /** Mude para false quando todas as fotos forem reais — remove a etiqueta "Imagens ilustrativas". */
  imagesArePlaceholder: true,
};

/**
 * image/alt/focus alimentam o carrossel do topo.
 * PROVISÓRIO: fotos ilustrativas do Unsplash (licença gratuita) — não são pacientes da Dra. Doriam.
 * Para usar fotos reais (com autorização de imagem por escrito), salve em /public/img/procedimentos/
 * e troque por "/img/procedimentos/botox.jpg". focus ajusta o enquadramento (ex.: "50% 30%").
 */
export type Procedure = {
  name: string; cat: string; desc: string; msg: string;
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
      name: "Botox",
      cat: "Facial",
      desc: "Toxina botulínica para suavizar linhas de expressão, com avaliação dos movimentos do rosto.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre Botox.",
      image: "https://images.unsplash.com/photo-1746708810803-722593e53772",
      alt: "Aplicação de toxina botulínica na testa",
      focus: "50% 35%",
      // Vídeo de fundo do card na seção Procedimentos (original em /assets/botox.mp4; áudio removido).
      video: "/video/botox.mp4",
      poster: "/video/botox-poster.jpg",
    },
    {
      name: "Jato de plasma",
      cat: "Pele",
      desc: "Avaliação da pele e da área de interesse para definir se o procedimento é indicado para você.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre jato de plasma.",
      image: "https://images.unsplash.com/photo-1761819920857-7edc5e808fd3",
      alt: "Tratamento estético com aparelho na pele do rosto",
      focus: "60% 40%",
      // Vídeo de fundo do card (original em /assets/jatoPlasma.mp4; áudio removido).
      video: "/video/jato-plasma.mp4",
      poster: "/video/jato-plasma-poster.jpg",
    },
    {
      name: "Harmonização de glúteos",
      cat: "Corporal",
      desc: "Planejamento individual voltado ao contorno e às proporções dos glúteos.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre harmonização de glúteos.",
      image: "https://images.unsplash.com/photo-1768839726634-b251cbe93703",
      alt: "Silhueta feminina de costas, com as mãos na cintura",
      focus: "50% 60%",
      // Vídeo de fundo do card (original em /assets/gluteos.mp4; áudio removido).
      video: "/video/gluteos.mp4",
      poster: "/video/gluteos-poster.jpg",
      videoFocus: "50% 62%",
    },
    {
      name: "Tratamento de gordura localizada",
      cat: "Corporal",
      desc: "Avaliação das áreas que incomodam você e orientação sobre as opções de tratamento.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre tratamento de gordura localizada.",
      image: "https://images.unsplash.com/photo-1761819922058-d15028ed9817",
      alt: "Tratamento corporal com aparelho na região do abdômen",
      focus: "40% 50%",
      // Vídeo de fundo do card (original em /assets/gorduralocalizada.mp4; áudio removido).
      video: "/video/gordura-localizada.mp4",
      poster: "/video/gordura-localizada-poster.jpg",
      videoFocus: "50% 50%",
    },
    {
      name: "Subcisão de celulite",
      cat: "Corporal",
      desc: "Avaliação das depressões da pele para identificar quais podem ter indicação de subcisão.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre subcisão de celulite.",
      image: "https://images.unsplash.com/photo-1790244561081-b3f7dddc32e8",
      alt: "Cuidado corporal nas pernas com rolo de massagem de madeira",
      focus: "50% 50%",
      // Vídeo gerado a partir da foto /assets/celulite.jfif (aproximação lenta na lupa, em loop de 8 s).
      video: "/video/celulite.mp4",
      poster: "/video/celulite-poster.jpg",
      videoFocus: "50% 55%",
    },
    {
      name: "Secagem de microvasos",
      cat: "Corporal",
      desc: "Avaliação dos vasinhos superficiais para orientar a indicação do procedimento.",
      msg: "Olá, Dra. Doriam! Gostaria de informações sobre secagem de microvasos.",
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

export const about = {
  kicker: "Sobre mim",
  text: "Sou enfermeira, com pós-graduação em Estética Avançada. Na avaliação, conversamos sobre seus objetivos, seu histórico de saúde e os cuidados envolvidos para definir um plano individual.",
  cta: "Acompanhe no Instagram",
  /** Foto profissional da Dra. (original em /assets/Dra.png). photoFocus ajusta o enquadramento. */
  photo: "/img/dra-doriam.png",
  photoAlt: "Dra. Doriam Silva, de blazer branco, preparando uma aplicação em seu consultório",
  photoFocus: "40% 30%",
};

export const closing = {
  kicker: "Florianópolis, SC",
  title: "Vamos conversar?",
  text: "Fale comigo para tirar dúvidas e combinar sua avaliação.",
  cta: "Agendar pelo WhatsApp",
  /** PROVISÓRIO: textura ilustrativa (Unsplash, licença gratuita). */
  image: "https://images.unsplash.com/photo-1772442364499-52f96e8fc4d4",
};
