export type ServiceCategory =
  | "todos"
  | "medico"
  | "bem-estar"
  | "protecao";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName:
    | "Stethoscope"
    | "Smile"
    | "FlaskConical"
    | "HeartPulse"
    | "ScanLine"
    | "Activity"
    | "Brain"
    | "Waves"
    | "Sparkles"
    | "ShieldCheck";
  category: Exclude<ServiceCategory, "todos">;
  categoryLabel: string;
  objectPosition?: string;
}

export interface SpecialtyItem {
  id: string;
  name: string;
  focus: string;
  iconName:
    | "Stethoscope"
    | "HeartPulse"
    | "Bone"
    | "Sparkles"
    | "Eye"
    | "HeartHandshake"
    | "Activity"
    | "Baby"
    | "Brain"
    | "Users"
    | "ShieldAlert"
    | "Wind"
    | "Utensils"
    | "Scissors";
}

export interface UnitItem {
  id: string;
  city: string;
  state: string;
  neighborhood?: string;
  address: string;
  phones: string[];
  whatsappDigits: string;
  mapsUrl: string;
  badge?: string;
  phoneNote?: string;
  mapCoords: {
    x: number;
    y: number;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  city: string;
  service: string;
  rating: number;
  quote: string;
  initials: string;
}

function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://www.grupouniclan.com.br");
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return "https://www.grupouniclan.com.br";
  }
}

export const SITE_CONFIG = {
  brandName: "Grupo Uniclan",
  slogan: "Saúde pra toda família.",
  siteUrl: resolveSiteUrl(),
  defaultWhatsApp:
    process.env.NEXT_PUBLIC_WHATSAPP_CENTRAL || "5518991057355",
  social: {
    instagram: "https://www.instagram.com/grupouniclan/",
    facebook: "https://www.facebook.com/grupouniclan/",
  },
} as const;

export const NAV_LINKS = [
  { label: "Sobre", href: "/sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Especialidades", href: "/especialidades" },
  { label: "Avaliações", href: "/avaliacoes" },
  { label: "Como Funciona", href: "/como-funciona" },
  { label: "Unidades", href: "/unidades" },
  { label: "FAQ", href: "/faq" },
] as const;

export const HERO_METRICS = [
  {
    value: 20,
    prefix: "+",
    suffix: "",
    label: "Especialidades Médicas",
  },
  {
    value: 5,
    prefix: "",
    suffix: " Cidades",
    label: "Presença no Interior Paulista",
  },
  {
    value: 10,
    prefix: "",
    suffix: " Áreas",
    label: "Serviços de Saúde e Bem-estar",
  },
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Atendimento acessível",
    description:
      "Condições facilitadas para você e sua família acompanharem a saúde com tranquilidade e economia.",
  },
  {
    title: "Diversidade de especialidades",
    description:
      "Mais de 20 áreas médicas divulgadas para atender diferentes fases da vida, da infância à terceira idade.",
  },
  {
    title: "Serviços completos",
    description:
      "Consultas, exames, odontologia, reabilitação e assistência integrada em um único ecossistema.",
  },
  {
    title: "Presença regional",
    description:
      "Unidades em cinco cidades estratégicas para levar cuidado próximo e humanizado até você.",
  },
] as const;

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: "todos", label: "Todos os Serviços" },
  { id: "medico", label: "Médico & Diagnóstico" },
  { id: "bem-estar", label: "Reabilitação & Bem-estar" },
  { id: "protecao", label: "Odontologia & Proteção" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "consultas-medicas",
    title: "Consultas Médicas",
    description:
      "Atendimento em diversas especialidades para acompanhar sua saúde.",
    image: "/images/servico-consultas.png",
    imageAlt:
      "Médico atendendo paciente em consultório do Grupo Uniclan com atenção e acolhimento",
    iconName: "Stethoscope",
    category: "medico",
    categoryLabel: "Atendimento Clínico",
    objectPosition: "object-top",
  },
  {
    id: "odontologia",
    title: "Odontologia",
    description:
      "Cuidados e tratamentos para manter sua saúde bucal em dia.",
    image: "/images/servico-odontologia.png",
    imageAlt:
      "Dentista realizando atendimento odontológico humanizado em paciente sorridente",
    iconName: "Smile",
    category: "protecao",
    categoryLabel: "Saúde Bucal",
    objectPosition: "object-top",
  },
  {
    id: "exames-laboratoriais",
    title: "Exames Laboratoriais",
    description:
      "Exames para auxiliar no acompanhamento e na avaliação da saúde.",
    image: "/images/servico-exames-lab.png",
    imageAlt:
      "Profissional de laboratório analisando amostras para exames laboratoriais",
    iconName: "FlaskConical",
    category: "medico",
    categoryLabel: "Diagnóstico",
    objectPosition: "object-top",
  },
  {
    id: "exames-cardiologicos",
    title: "Exames Cardiológicos",
    description:
      "Recursos especializados para investigação, prevenção e acompanhamento cardíaco.",
    image: "/images/servico-exames-cardio.png",
    imageAlt:
      "Médico realizando exame cardiológico com monitoramento de imagem",
    iconName: "HeartPulse",
    category: "medico",
    categoryLabel: "Cardiologia",
    objectPosition: "object-top",
  },
  {
    id: "exames-de-imagem",
    title: "Exames de Imagem",
    description:
      "Avaliação diagnóstica por imagem com precisão para apoiar a conduta médica.",
    image: "/images/servico-exames-imagem.png",
    imageAlt:
      "Equipamento de diagnóstico por imagem durante exame clínico acompanhado por especialista",
    iconName: "ScanLine",
    category: "medico",
    categoryLabel: "Imagem & Diagnóstico",
    objectPosition: "object-center",
  },
  {
    id: "fisioterapia",
    title: "Fisioterapia",
    description:
      "Atendimento voltado à reabilitação, mobilidade e qualidade de vida.",
    image: "/images/servico-fisioterapia.png",
    imageAlt:
      "Fisioterapeuta auxiliando paciente em exercício de reabilitação motora",
    iconName: "Activity",
    category: "bem-estar",
    categoryLabel: "Reabilitação",
    objectPosition: "object-top",
  },
  {
    id: "psicologia",
    title: "Psicologia",
    description:
      "Atenção dedicada à saúde emocional, acolhimento e ao equilíbrio no dia a dia.",
    image: "/images/servico-psicologia.png",
    imageAlt:
      "Psicóloga conversando com paciente em ambiente clínico acolhedor",
    iconName: "Brain",
    category: "bem-estar",
    categoryLabel: "Saúde Emocional",
    objectPosition: "object-top",
  },
  {
    id: "hidroginastica",
    title: "Hidroginástica",
    description:
      "Atividade física e movimento em piscina para uma rotina mais saudável.",
    image: "/images/servico-hidroginastica.png",
    imageAlt:
      "Pessoas praticando hidroginástica em piscina com acompanhamento e bem-estar",
    iconName: "Waves",
    category: "bem-estar",
    categoryLabel: "Qualidade de Vida",
    objectPosition: "object-top",
  },
  {
    id: "procedimentos-esteticos",
    title: "Procedimentos Estéticos",
    description:
      "Serviços voltados à estética, autoestima e ao bem-estar pessoal.",
    image: "/images/servico-estetica.png",
    imageAlt:
      "Profissional realizando procedimento estético facial com cuidado clínico",
    iconName: "Sparkles",
    category: "bem-estar",
    categoryLabel: "Estética & Bem-estar",
    objectPosition: "object-top",
  },
  {
    id: "assistencia-funeral",
    title: "Assistência Funeral",
    description:
      "Benefício de assistência funeral com amparo e tranquilidade conforme as condições do serviço.",
    image: "/images/servico-funeral.png",
    imageAlt:
      "Atendimento respeitoso e acolhedor de assistência familiar e amparo funeral",
    iconName: "ShieldCheck",
    category: "protecao",
    categoryLabel: "Amparo Familiar",
    objectPosition: "object-top",
  },
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: "clinico-geral",
    name: "Clínico Geral",
    focus: "Avaliação integral, prevenção e encaminhamento assertivo",
    iconName: "Stethoscope",
  },
  {
    id: "cardiologista",
    name: "Cardiologista",
    focus: "Prevenção e acompanhamento da saúde do coração",
    iconName: "HeartPulse",
  },
  {
    id: "ortopedista",
    name: "Ortopedista",
    focus: "Cuidado de ossos, articulações, coluna e mobilidade",
    iconName: "Bone",
  },
  {
    id: "dermatologista",
    name: "Dermatologista",
    focus: "Saúde e cuidados clínicos com pele, cabelos e unhas",
    iconName: "Sparkles",
  },
  {
    id: "oftalmologista",
    name: "Oftalmologista",
    focus: "Exames de visão e acompanhamento oftalmológico completo",
    iconName: "Eye",
  },
  {
    id: "ginecologista",
    name: "Ginecologista",
    focus: "Saúde da mulher em todas as etapas da vida",
    iconName: "HeartHandshake",
  },
  {
    id: "endocrinologista",
    name: "Endocrinologista",
    focus: "Equilíbrio hormonal, metabolismo e tireoide",
    iconName: "Activity",
  },
  {
    id: "pediatra",
    name: "Pediatra",
    focus: "Acompanhamento dedicado ao crescimento infantil",
    iconName: "Baby",
  },
  {
    id: "psiquiatra",
    name: "Psiquiatra",
    focus: "Cuidado médico especializado em saúde mental",
    iconName: "Brain",
  },
  {
    id: "geriatra",
    name: "Geriatra",
    focus: "Qualidade de vida e envelhecimento ativo com segurança",
    iconName: "Users",
  },
  {
    id: "infectologista",
    name: "Infectologista",
    focus: "Diagnóstico e acompanhamento de doenças infecciosas",
    iconName: "ShieldAlert",
  },
  {
    id: "alergista",
    name: "Alergista",
    focus: "Investigação e tratamento de quadros alérgicos",
    iconName: "Wind",
  },
  {
    id: "gastroenterologista",
    name: "Gastroenterologista",
    focus: "Cuidado clínico com todo o sistema digestivo",
    iconName: "Utensils",
  },
  {
    id: "cirurgiao-geral",
    name: "Cirurgião Geral",
    focus: "Avaliação cirúrgica e acompanhamento especializado",
    iconName: "Scissors",
  },
];

export const SPECIALTY_HIGHLIGHT_PHOTOS = [
  {
    title: "Cardiologia & Geriatria",
    image: "/images/especialidade-cardio.png",
    alt: "Médico cardiologista realizando ausculta em paciente",
  },
  {
    title: "Pediatria Acolhedora",
    image: "/images/especialidade-pediatria.png",
    alt: "Médica pediatra atendendo criança com sorriso acolhedor",
  },
  {
    title: "Oftalmologia de Precisão",
    image: "/images/especialidade-oftalmo.png",
    alt: "Médico oftalmologista realizando exame de vista em equipamento moderno",
  },
  {
    title: "Ortopedia & Reabilitação",
    image: "/images/especialidade-ortopedia.png",
    alt: "Ortopedista avaliando articulação do joelho de paciente",
  },
] as const;

export const DIFFERENTIALS = [
  {
    title: "Diversidade de serviços",
    description:
      "Consultas, exames, odontologia, tratamentos e muito mais em uma estrutura pensada para resolver sua rotina.",
    iconName: "Layers" as const,
  },
  {
    title: "Mais praticidade",
    description:
      "Diferentes possibilidades de atendimento concentradas em um só grupo, reduzindo deslocamentos e burocracia.",
    iconName: "Clock" as const,
  },
  {
    title: "Presença regional",
    description:
      "Unidades em cinco cidades do interior paulista para estar sempre perto da sua casa ou do seu trabalho.",
    iconName: "MapPin" as const,
  },
  {
    title: "Saúde para a família",
    description:
      "Benefícios e serviços pensados para diferentes necessidades e idades, do cuidado infantil à melhor idade.",
    iconName: "HeartHandshake" as const,
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Entre em contato",
    description:
      "Fale com nossa equipe pelo WhatsApp ou formulário e conheça as condições de adesão disponíveis na sua região.",
    iconName: "MessageCircle" as const,
  },
  {
    step: "02",
    title: "Faça sua adesão",
    description:
      "Receba todas as orientações necessárias de forma clara e transparente para se associar ao Grupo Uniclan.",
    iconName: "FileCheck2" as const,
  },
  {
    step: "03",
    title: "Utilize os benefícios",
    description:
      "Consulte os serviços disponíveis na sua unidade e agende seus atendimentos conforme as condições de utilização.",
    iconName: "CalendarCheck2" as const,
  },
] as const;

export const UNITS: UnitItem[] = [
  {
    id: "assis",
    city: "Assis",
    state: "SP",
    neighborhood: "Centro",
    address: "Av. José Vieira da Cunha e Silva, 414 — Centro",
    phones: ["(18) 3321-1101", "(18) 99105-7355"],
    whatsappDigits:
      process.env.NEXT_PUBLIC_WHATSAPP_ASSIS ||
      process.env.NEXT_PUBLIC_WHATSAPP_CENTRAL ||
      "5518991057355",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Av.+Jos%C3%A9+Vieira+da+Cunha+e+Silva,+414,+Centro,+Assis+-+SP",
    mapCoords: { x: 16, y: 47.1 },
  },
  {
    id: "bauru",
    city: "Bauru",
    state: "SP",
    address: "Rua Araújo Leite, 23-65",
    badge: "Novo endereço",
    phoneNote: "Telefone anteriormente publicado",
    phones: ["(14) 3214-3737", "(14) 3214-3736"],
    whatsappDigits:
      process.env.NEXT_PUBLIC_WHATSAPP_BAURU ||
      process.env.NEXT_PUBLIC_WHATSAPP_CENTRAL ||
      "5518991057355",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Ara%C3%BAjo+Leite,+23-65,+Bauru+-+SP",
    mapCoords: { x: 84, y: 18 },
  },
  {
    id: "chavantes",
    city: "Chavantes",
    state: "SP",
    neighborhood: "Centro",
    address: "Rua Coronel Júlio Silva, 458 — Centro",
    phones: ["(14) 3342-1212"],
    whatsappDigits:
      process.env.NEXT_PUBLIC_WHATSAPP_CHAVANTES ||
      process.env.NEXT_PUBLIC_WHATSAPP_CENTRAL ||
      "5518991057355",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Coronel+J%C3%BAlio+Silva,+458,+Centro,+Chavantes+-+SP",
    mapCoords: { x: 51.6, y: 79.7 },
  },
  {
    id: "ourinhos",
    city: "Ourinhos",
    state: "SP",
    neighborhood: "Vila Moraes",
    address: "Rua Joaquim de Azevedo, 956 — Vila Moraes",
    phones: ["(14) 3302-2680", "(14) 3302-2681"],
    whatsappDigits:
      process.env.NEXT_PUBLIC_WHATSAPP_OURINHOS ||
      process.env.NEXT_PUBLIC_WHATSAPP_CENTRAL ||
      "5518991057355",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Joaquim+de+Azevedo,+956,+Vila+Moraes,+Ourinhos+-+SP",
    mapCoords: { x: 44, y: 75 },
  },
  {
    id: "santa-cruz",
    city: "Santa Cruz do Rio Pardo",
    state: "SP",
    neighborhood: "Centro",
    address: "Rua Marechal Bitencourt, 898 — Centro",
    phones: ["(14) 3372-1394", "(14) 3372-1397"],
    whatsappDigits:
      process.env.NEXT_PUBLIC_WHATSAPP_SANTA_CRUZ ||
      process.env.NEXT_PUBLIC_WHATSAPP_CENTRAL ||
      "5518991057355",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Marechal+Bitencourt,+898,+Centro,+Santa+Cruz+do+Rio+Pardo+-+SP",
    mapCoords: { x: 55.7, y: 67.7 },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "o-que-e",
    question: "O que é o Grupo Uniclan?",
    answer:
      "O Grupo Uniclan oferece diferentes serviços e benefícios relacionados à saúde, com atendimento acolhedor e acessível em unidades de cinco cidades do interior paulista.",
  },
  {
    id: "quais-servicos",
    question: "Quais serviços estão disponíveis?",
    answer:
      "O grupo oferece consultas médicas, odontologia, exames laboratoriais, exames cardiológicos e de imagem, fisioterapia, psicologia, hidroginástica, procedimentos estéticos e assistência funeral. A disponibilidade pode variar conforme a unidade.",
  },
  {
    id: "quantas-especialidades",
    question: "Quantas especialidades existem?",
    answer:
      "O Grupo Uniclan divulga mais de 20 especialidades médicas em seu atendimento. Consulte nossa equipe pelo WhatsApp para conhecer a relação atualizada e a disponibilidade em sua unidade.",
  },
  {
    id: "como-adesao",
    question: "Como faço minha adesão?",
    answer:
      "Entre em contato com nossa equipe pelo WhatsApp ou pelo formulário de interesse aqui no site para conhecer as condições de adesão e iniciar seu atendimento sem burocracia.",
  },
  {
    id: "como-agendar",
    question: "Como agendo uma consulta?",
    answer:
      "O agendamento pode ser realizado diretamente pelos canais de atendimento e telefones da unidade desejada, conforme a disponibilidade de agenda da especialidade.",
  },
  {
    id: "mesmos-servicos",
    question: "Todas as unidades oferecem os mesmos serviços?",
    answer:
      "A disponibilidade de especialidades médicas, exames e benefícios pode variar conforme a estrutura de cada unidade. Nossa equipe orienta você de acordo com a cidade escolhida.",
  },
  {
    id: "unidade-proxima",
    question: "Como localizar a unidade mais próxima?",
    answer:
      "Consulte nossa seção de Nossas Unidades acima para visualizar o mapa regional com as cinco cidades (Assis, Bauru, Chavantes, Ourinhos e Santa Cruz do Rio Pardo), endereços completos, telefones clicáveis e links diretos para o Google Maps.",
  },
];

export const INTEREST_OPTIONS = [
  "Adesão ao Grupo Uniclan (Familiar / Individual)",
  "Consultas Médicas",
  "Odontologia",
  "Exames Laboratoriais e de Imagem",
  "Fisioterapia / Psicologia / Bem-estar",
  "Informações sobre Unidade e Agenda",
] as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "depoimento-ourinhos",
    author: "Mariana Oliveira",
    city: "Ourinhos — SP",
    service: "Consultas Médicas & Pediatria",
    rating: 5,
    quote:
      "Sempre que preciso agendar consulta para meus filhos ou para os meus pais, sou atendida com muita atenção. Ter várias especialidades no mesmo grupo facilita demais a rotina da família.",
    initials: "MO",
  },
  {
    id: "depoimento-assis",
    author: "Carlos Eduardo Souza",
    city: "Assis — SP",
    service: "Exames & Cardiologia",
    rating: 5,
    quote:
      "Fiz acompanhamento cardiológico e exames laboratoriais sem burocracia. A equipe da unidade de Assis foi muito clara desde o primeiro contato pelo WhatsApp até o dia da consulta.",
    initials: "CS",
  },
  {
    id: "depoimento-bauru",
    author: "Patrícia Mendes",
    city: "Bauru — SP",
    service: "Odontologia",
    rating: 5,
    quote:
      "O atendimento odontológico é excelente e o ambiente passa muita confiança. Recomendo para quem procura cuidado sério e condições acessíveis para toda a casa.",
    initials: "PM",
  },
  {
    id: "depoimento-santa-cruz",
    author: "Roberto & Helena Lima",
    city: "Santa Cruz do Rio Pardo — SP",
    service: "Fisioterapia & Clínica Geral",
    rating: 5,
    quote:
      "Minha esposa faz fisioterapia e eu passo em consultas de rotina aqui em Santa Cruz. A praticidade de resolver tudo perto de casa faz toda a diferença.",
    initials: "RL",
  },
  {
    id: "depoimento-chavantes",
    author: "Fernanda Almeida",
    city: "Chavantes — SP",
    service: "Adesão Familiar",
    rating: 5,
    quote:
      "O processo de adesão foi rápido e transparente. Hoje toda a nossa família utiliza os benefícios com tranquilidade e atendimento humanizado.",
    initials: "FA",
  },
  {
    id: "depoimento-ourinhos-2",
    author: "Sônia Aparecida",
    city: "Ourinhos — SP",
    service: "Hidroginástica & Bem-estar",
    rating: 5,
    quote:
      "Comecei na hidroginástica e também uso os benefícios de consultas e exames. Sinto muito mais disposição e acolhimento por parte de todos os profissionais.",
    initials: "SA",
  },
];
