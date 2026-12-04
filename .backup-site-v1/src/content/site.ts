/**
 * TODO O CONTEÚDO DO SITE FICA AQUI.
 * Troque textos, fotos, contatos e tratamentos neste arquivo — os componentes leem daqui.
 * Itens marcados com "PROVISÓRIO" precisam dos dados reais da Dra. Doriam.
 */

export const site = {
  name: "Dra. Doriam Silva",
  role: "Enfermeira · Estética Avançada",
  url: "https://www.dradoriamsilva.com.br", // PROVISÓRIO: domínio final
  description:
    "Dra. Doriam Silva, enfermeira esteta. Tratamentos faciais, corporais e capilares com avaliação individual e resultados naturais. Agende pelo WhatsApp.",
  whatsapp: "5500000000000", // PROVISÓRIO: 55 + DDD + número, só dígitos
  whatsappLabel: "(00) 00000-0000", // PROVISÓRIO
  instagram: "dra.doriam_silva_enf.esteta",
  coren: "A preencher", // PROVISÓRIO
  address: {
    street: "Rua a preencher, nº 000", // PROVISÓRIO
    district: "Bairro",
    city: "Cidade",
    state: "UF",
    zip: "00000-000",
    mapsQuery: "", // PROVISÓRIO: ex. "Rua X, 123, Cidade - UF" — ativa o mapa
  },
  hours: [
    { day: "Segunda a sexta", time: "9h às 19h" }, // PROVISÓRIO
    { day: "Sábado", time: "9h às 13h" },
    { day: "Domingo", time: "Fechado" },
  ],
};

export const defaultMsg = "Olá! Gostaria de agendar uma avaliação com a Dra. Doriam Silva.";

/**
 * Carrossel do topo. Fotos de banco (Unsplash, licença gratuita) — ILUSTRATIVAS, não são pacientes.
 * Para usar fotos reais (com autorização de imagem assinada), coloque em /public/img/hero/ e use
 * image: "/img/hero/slide-1.jpg". focus ajusta o enquadramento (object-position).
 */
export const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881",
    alt: "Mulher relaxando durante tratamento facial com máscara",
    focus: "60% 40%",
    kicker: "Enfermeira esteta · Estética avançada",
    title: "Sua beleza natural,", em: "realçada", titleEnd: "com elegância",
    text: "Protocolos faciais, corporais e capilares pensados para você, a partir de uma avaliação individual.",
    cta: { label: "Agendar avaliação", msg: defaultMsg },
    cta2: { label: "Descobrir meu tratamento", href: "#plano" },
  },
  {
    image: "https://images.unsplash.com/photo-1552693673-1bf958298935",
    alt: "Paciente recebendo cuidado facial em ambiente de clínica",
    focus: "55% 35%",
    kicker: "Harmonização facial",
    title: "Equilíbrio e proporção,", em: "sem exageros", titleEnd: "",
    text: "Planejamento do rosto como um todo para realçar seus traços com naturalidade.",
    cta: { label: "Quero harmonizar", msg: "Olá! Tenho interesse em harmonização facial." },
    cta2: { label: "Ver tratamentos", href: "#tratamentos" },
  },
  {
    image: "https://images.unsplash.com/photo-1713085085470-fba013d67e65",
    alt: "Profissional aplicando tratamento de renovação na pele do rosto",
    focus: "55% 40%",
    kicker: "Bioestimuladores e renovação da pele",
    title: "Firmeza e viço que vêm", em: "de dentro", titleEnd: "",
    text: "Estímulo ao colágeno natural e protocolos para uma pele mais firme, uniforme e luminosa.",
    cta: { label: "Quero saber mais", msg: "Olá! Gostaria de saber mais sobre bioestimuladores e renovação da pele." },
    cta2: { label: "Como funciona", href: "#como" },
  },
  {
    image: "https://images.unsplash.com/photo-1643684391140-c5056cfd3436",
    alt: "Mulher de olhos fechados recebendo massagem facial",
    focus: "55% 45%",
    kicker: "Avaliação individual",
    title: "Um plano feito", em: "só para você", titleEnd: "",
    text: "Antes de qualquer procedimento, uma conversa cuidadosa para entender o que você deseja.",
    cta: { label: "Agendar minha avaliação", msg: "Olá! Quero agendar minha avaliação." },
    cta2: { label: "Monte seu plano", href: "#plano" },
  },
];

export type ObjectiveId = "harmonizar" | "prevenir" | "rejuvenescer" | "contornar" | "tratar";
export type Area = "Rosto" | "Corpo" | "Cabelo";
export type Category = "Facial" | "Corporal" | "Capilar" | "Tecnologias";

export const objectives: { id: ObjectiveId; name: string; desc: string }[] = [
  { id: "harmonizar", name: "Harmonizar", desc: "Equilíbrio e proporção" },
  { id: "prevenir", name: "Prevenir", desc: "Cuidar antes dos sinais" },
  { id: "rejuvenescer", name: "Rejuvenescer", desc: "Firmeza e viço" },
  { id: "contornar", name: "Contornar", desc: "Medidas e celulite" },
  { id: "tratar", name: "Tratar", desc: "Manchas, acne, queda" },
];

export const areas: Area[] = ["Rosto", "Corpo", "Cabelo"];

/** Lista de EXEMPLO — confirmar com a Dra. Doriam o que ela realiza. */
export const treatments: { name: string; cat: Category; area: Area; obj: ObjectiveId[]; desc: string }[] = [
  { name: "Toxina botulínica", cat: "Facial", area: "Rosto", obj: ["prevenir", "rejuvenescer"], desc: "Suaviza linhas de expressão da testa, entre as sobrancelhas e ao redor dos olhos." },
  { name: "Preenchimento com ácido hialurônico", cat: "Facial", area: "Rosto", obj: ["harmonizar", "rejuvenescer"], desc: "Repõe volume e define contornos como lábios, malar e mandíbula." },
  { name: "Harmonização facial", cat: "Facial", area: "Rosto", obj: ["harmonizar"], desc: "Planejamento global do rosto, combinando técnicas para mais equilíbrio." },
  { name: "Bioestimulador de colágeno", cat: "Facial", area: "Rosto", obj: ["prevenir", "rejuvenescer"], desc: "Estimula o colágeno natural, melhorando firmeza e qualidade da pele." },
  { name: "Skinbooster", cat: "Facial", area: "Rosto", obj: ["prevenir", "rejuvenescer"], desc: "Hidratação profunda que devolve viço e luminosidade." },
  { name: "Fios de PDO", cat: "Facial", area: "Rosto", obj: ["rejuvenescer", "harmonizar"], desc: "Sustentação e estímulo de colágeno contra a flacidez." },
  { name: "Peeling químico", cat: "Facial", area: "Rosto", obj: ["tratar", "rejuvenescer"], desc: "Renovação da pele para manchas, textura irregular e marcas de acne." },
  { name: "Microagulhamento", cat: "Facial", area: "Rosto", obj: ["tratar", "rejuvenescer"], desc: "Regeneração da pele para cicatrizes, poros e linhas finas." },
  { name: "Limpeza de pele profunda", cat: "Facial", area: "Rosto", obj: ["prevenir", "tratar"], desc: "Remove impurezas e prepara a pele para outros tratamentos." },
  { name: "Enzimas lipolíticas", cat: "Corporal", area: "Corpo", obj: ["contornar"], desc: "Auxiliam na redução de gordura localizada em áreas específicas." },
  { name: "Tratamento de celulite", cat: "Corporal", area: "Corpo", obj: ["contornar", "tratar"], desc: "Protocolo combinado para melhorar o aspecto da pele." },
  { name: "Flacidez corporal", cat: "Corporal", area: "Corpo", obj: ["contornar", "rejuvenescer"], desc: "Bioestimuladores e tecnologias para mais firmeza." },
  { name: "Tratamento de estrias", cat: "Corporal", area: "Corpo", obj: ["tratar"], desc: "Melhora textura e coloração de estrias recentes e antigas." },
  { name: "Bioestimulador corporal", cat: "Corporal", area: "Corpo", obj: ["prevenir", "rejuvenescer"], desc: "Firmeza para glúteos, abdômen, braços e coxas." },
  { name: "Terapia capilar", cat: "Capilar", area: "Cabelo", obj: ["tratar", "prevenir"], desc: "Avaliação do couro cabeludo e protocolos para queda e enfraquecimento." },
  { name: "Intradermoterapia capilar", cat: "Capilar", area: "Cabelo", obj: ["tratar", "prevenir"], desc: "Ativos aplicados no couro cabeludo para fortalecer os fios." },
  { name: "Ultrassom microfocado", cat: "Tecnologias", area: "Rosto", obj: ["rejuvenescer", "harmonizar"], desc: "Efeito lifting sem cortes, com estímulo de colágeno em camadas profundas." },
  { name: "Radiofrequência", cat: "Tecnologias", area: "Corpo", obj: ["rejuvenescer", "contornar"], desc: "Aquecimento controlado que melhora a firmeza da pele." },
  { name: "Laser / luz pulsada", cat: "Tecnologias", area: "Rosto", obj: ["tratar", "rejuvenescer"], desc: "Indicado para manchas, vasinhos no rosto e rejuvenescimento." },
];

/** Somente depoimentos REAIS e autorizados. Enquanto vazio, a seção mostra espaços reservados. */
export const testimonials: { text: string; name: string; treatment: string }[] = [];

/** Respostas PROVISÓRIAS — revisar com a Dra. Doriam. */
export const faq = [
  { q: "Preciso fazer avaliação antes do procedimento?", a: "Sim. A avaliação é o que define se o tratamento é indicado para você, quais técnicas usar e quantas sessões serão necessárias." },
  { q: "Os resultados ficam naturais?", a: "Esse é o foco do atendimento: realçar suas características com equilíbrio, sem exageros. Os resultados variam de pessoa para pessoa." },
  { q: "Os procedimentos doem?", a: "A sensação varia conforme o procedimento e a sensibilidade de cada pessoa. Sempre que indicado, são usadas técnicas para deixar o atendimento mais confortável." },
  { q: "Quanto tempo duram os resultados?", a: "Depende do tratamento, do organismo e dos cuidados em casa. Na avaliação você recebe a previsão para o seu caso." },
  { q: "Quais são as formas de pagamento?", a: "A preencher conforme as condições da clínica (Pix, cartão, parcelamento)." },
];

export const about = {
  photo: "", // PROVISÓRIO: "/img/dra-doriam.jpg" — enquanto vazio mostra a animação da logo
  paragraphs: [
    "Enfermeira com atuação em estética avançada, une conhecimento técnico, cuidado e sensibilidade para entregar resultados harmoniosos e seguros.",
    "Aqui você não é mais um horário na agenda: cada etapa é explicada com transparência, do diagnóstico ao acompanhamento.",
  ],
  credentials: [
    { label: "Formação", value: "A preencher" },
    { label: "COREN", value: "A preencher" },
    { label: "Especialização", value: "A preencher" },
    { label: "Experiência", value: "A preencher" },
  ],
};
