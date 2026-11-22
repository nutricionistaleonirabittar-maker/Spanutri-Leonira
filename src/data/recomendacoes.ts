import {
  MODALIDADES_POR_ID,
  MODALIDADE_SECTIONS,
  Modality,
  ModalityCardGroup,
} from "./modalidades";

export type PillarId = "alivio" | "tensao" | "dor" | "saude";

export type DetailId =
  // ALÍVIO
  | "relaxar-desacelerar"
  | "recuperar-energia"
  | "autocuidado-bem-estar"
  | "equilibrio-energetico"
  // TENSÃO
  | "rigidez-pescoco-ombros"
  | "sobrecarga-mental"
  | "tensao-mandibula-bruxismo"
  | "tensao-generalizada"
  // DOR
  | "dores-costas-lombar"
  | "dores-musculares-nos"
  | "recuperacao-esforco-treino"
  | "desconforto-pernas-pes"
  // SAÚDE
  | "acompanhamento-nutricional"
  | "peso-retencao-inchaco"
  | "circulacao-sanguinea-linfatica"
  | "cuidados-gestacao-pos-op";

export type OutcomeId =
  | "mais-relaxamento"
  | "menos-tensao"
  | "corpo-mais-leve"
  | "mais-energia"
  | "sensacao-recuperacao"
  | "bem-estar-equilibrio";

export interface FunnelOption<T extends string> {
  id: T;
  label: string;
  description?: string;
}

export interface DetailOption extends FunnelOption<DetailId> {
  pillar: PillarId;
}

export const PILLAR_OPTIONS: FunnelOption<PillarId>[] = [
  {
    id: "alivio",
    label: "STRESS",
    description: "Sobrecarga mental, esgotamento e busca por paz interior",
  },
  {
    id: "tensao",
    label: "TENSÃO MUSCULAR",
    description: "Rigidez, nós e sobrecarga nos ombros/costas",
  },
  {
    id: "dor",
    label: "ALÍVIO DE DORES",
    description: "Conforto físico e alívio de dores corporais",
  },
  {
    id: "saude",
    label: "SAÚDE E VITALIDADE",
    description: "Circulação, inchaço, cuidados preventivos e nutrição",
  },
];

export const DETAIL_OPTIONS: DetailOption[] = [
  // ALÍVIO
  {
    id: "relaxar-desacelerar",
    pillar: "alivio",
    label: "Relaxar e desacelerar a mente",
  },
  {
    id: "recuperar-energia",
    pillar: "alivio",
    label: "Recuperar energia e disposição",
  },
  {
    id: "autocuidado-bem-estar",
    pillar: "alivio",
    label: "Ter um momento de autocuidado e bem-estar",
  },
  {
    id: "equilibrio-energetico",
    pillar: "alivio",
    label: "Equilíbrio energético e emocional",
  },
  // TENSÃO
  {
    id: "rigidez-pescoco-ombros",
    pillar: "tensao",
    label: "Rigidez no pescoço e ombros",
  },
  {
    id: "sobrecarga-mental",
    pillar: "tensao",
    label: "Sobrecarga mental e estresse acumulado",
  },
  {
    id: "tensao-mandibula-bruxismo",
    pillar: "tensao",
    label: "Tensão na mandíbula ou bruxismo",
  },
  {
    id: "tensao-generalizada",
    pillar: "tensao",
    label: "Tensão generalizada pelo corpo",
  },
  // DOR
  {
    id: "dores-costas-lombar",
    pillar: "dor",
    label: "Dores nas costas e região lombar",
  },
  {
    id: "dores-musculares-nos",
    pillar: "dor",
    label: "Dores musculares localizadas ou nós de tensão",
  },
  {
    id: "recuperacao-esforco-treino",
    pillar: "dor",
    label: "Recuperação corporal após esforço físico/treino",
  },
  {
    id: "desconforto-pernas-pes",
    pillar: "dor",
    label: "Desconforto nas pernas e pés",
  },
  // SAÚDE
  {
    id: "acompanhamento-nutricional",
    pillar: "saude",
    label: "Atendimento Nutricional",
    description:
      "Consulta nutricional personalizada, reeducação alimentar e saúde metabólica",
  },
  {
    id: "peso-retencao-inchaco",
    pillar: "saude",
    label: "Aliviar sensação de peso, retenção ou inchaço",
  },
  {
    id: "circulacao-sanguinea-linfatica",
    pillar: "saude",
    label: "Melhorar a circulação sanguínea e linfática",
  },
  {
    id: "cuidados-gestacao-pos-op",
    pillar: "saude",
    label: "Cuidados especiais durante a gestação ou pós-operatório",
  },
];

export const OUTCOME_OPTIONS: FunnelOption<OutcomeId>[] = [
  { id: "mais-relaxamento", label: "Mais relaxamento" },
  { id: "menos-tensao", label: "Menos tensão" },
  { id: "corpo-mais-leve", label: "Corpo mais leve" },
  { id: "mais-energia", label: "Mais energia e disposição" },
  { id: "sensacao-recuperacao", label: "Sensação de recuperação" },
  { id: "bem-estar-equilibrio", label: "Bem-estar e equilíbrio" },
];

export const SHIFT_OPTIONS = [
  "Manhã (08h–12h)",
  "Tarde (12h–17h)",
  "Noite (17h–20h)",
] as const;

export type ShiftOption = (typeof SHIFT_OPTIONS)[number];

export function parsePriceValue(priceStr: string): number {
  const numeric = priceStr.replace(/[^\d,]/g, "").replace(",", ".");
  const parsed = parseFloat(numeric);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

interface ModalityProfile {
  id: string;
  family: string;
  description: string;
  pillars: Partial<Record<PillarId, number>>;
  details: Partial<Record<DetailId, number>>;
  outcomes: Partial<Record<OutcomeId, number>>;
  baseReason: string;
}

const MODALITY_PROFILES: ModalityProfile[] = [
  {
    id: "atendimento-nutricional",
    family: "nutricao",
    description:
      "Consulta nutricional personalizada, reeducação alimentar e saúde metabólica.",
    pillars: { saude: 5 },
    details: {
      "acompanhamento-nutricional": 20,
      "peso-retencao-inchaco": 2,
      "circulacao-sanguinea-linfatica": 1,
    },
    outcomes: { "bem-estar-equilibrio": 4, "mais-energia": 4, "corpo-mais-leve": 4 },
    baseReason:
      "oferece orientação nutricional individualizada, avaliação clínica e plano alimentar personalizado para transformar sua saúde de dentro para fora.",
  },
  {
    id: "massagem-terapeutica",
    family: "terapeutica",
    description:
      "Manobras clínicas direcionadas para desativar nódulos musculares e restaurar a mobilidade.",
    pillars: { dor: 5, tensao: 4, saude: 2 },
    details: {
      "dores-costas-lombar": 6,
      "dores-musculares-nos": 6,
      "rigidez-pescoco-ombros": 5,
      "tensao-generalizada": 4,
      "desconforto-pernas-pes": 3,
    },
    outcomes: { "sensacao-recuperacao": 5, "menos-tensao": 4, "corpo-mais-leve": 3 },
    baseReason:
      "atua diretamente nas fibras musculares sobrecarregadas, promovendo alívio real das dores e recuperação funcional.",
  },
  {
    id: "massagem-relaxante",
    family: "relaxante",
    description:
      "Movimentos suaves, fluidos e rítmicos que acalmam o sistema nervoso e reduzem o cansaço.",
    pillars: { alivio: 5, tensao: 3 },
    details: {
      "relaxar-desacelerar": 6,
      "autocuidado-bem-estar": 5,
      "sobrecarga-mental": 5,
      "tensao-generalizada": 4,
    },
    outcomes: { "mais-relaxamento": 5, "bem-estar-equilibrio": 4, "menos-tensao": 3 },
    baseReason:
      "convida o corpo a desacelerar profundamente, trazendo conforto imediato e sensação de descanso pleno.",
  },
  {
    id: "massagem-anti-stress",
    family: "anti-stress",
    description:
      "Protocolo focado em dissipar a sobrecarga emocional e a rigidez acumulada no dia a dia.",
    pillars: { tensao: 5, alivio: 4 },
    details: {
      "sobrecarga-mental": 6,
      "rigidez-pescoco-ombros": 6,
      "relaxar-desacelerar": 4,
      "tensao-generalizada": 4,
    },
    outcomes: { "menos-tensao": 5, "mais-relaxamento": 4, "bem-estar-equilibrio": 4 },
    baseReason:
      "combate os efeitos do estresse acumulado na musculatura, especialmente na região cervical, ombros e costas.",
  },
  {
    id: "massagem-gestacional",
    family: "gestacional",
    description:
      "Toque acolhedor e seguro adaptado para aliviar sobrecargas físicas e inchaços durante a gestação.",
    pillars: { saude: 4, alivio: 3, dor: 2 },
    details: {
      "cuidados-gestacao-pos-op": 8,
      "peso-retencao-inchaco": 4,
      "dores-costas-lombar": 3,
      "desconforto-pernas-pes": 3,
    },
    outcomes: { "corpo-mais-leve": 4, "mais-relaxamento": 4 },
    baseReason:
      "oferece conforto específico e seguro para aliviar tensões lombares, inchaços e sobrecargas da gestação.",
  },
  {
    id: "reflexologia-podal",
    family: "reflexologia",
    description:
      "Estimulação precisa de pontos reflexos nos pés que equilibram órgãos e sistemas do corpo.",
    pillars: { saude: 5, alivio: 4, dor: 3 },
    details: {
      "desconforto-pernas-pes": 7,
      "circulacao-sanguinea-linfatica": 5,
      "recuperar-energia": 5,
      "peso-retencao-inchaco": 4,
      "equilibrio-energetico": 4,
    },
    outcomes: {
      "corpo-mais-leve": 5,
      "bem-estar-equilibrio": 5,
      "mais-energia": 4,
      "mais-relaxamento": 3,
    },
    baseReason:
      "alivia o cansaço e o peso nos pés e pernas enquanto estimula a circulação e o equilíbrio geral do organismo.",
  },
  {
    id: "reflexologia-quirodal",
    family: "reflexologia",
    description:
      "Pressão terapêutica em pontos reflexos das mãos para liberar tensões e estimular a vitalidade.",
    pillars: { saude: 4, tensao: 3, alivio: 3 },
    details: {
      "equilibrio-energetico": 4,
      "sobrecarga-mental": 4,
      "recuperar-energia": 3,
    },
    outcomes: { "bem-estar-equilibrio": 4, "menos-tensao": 3, "mais-energia": 3 },
    baseReason:
      "promove reequilíbrio rápido e sensação de leveza através dos pontos reflexos das mãos.",
  },
  {
    id: "escalda-pes",
    family: "escalda-pes",
    description:
      "Imersão aromática aquecida que dilata os vasos, relaxa a musculatura plantar e desacelera a mente.",
    pillars: { alivio: 4, saude: 4, dor: 3 },
    details: {
      "desconforto-pernas-pes": 6,
      "relaxar-desacelerar": 5,
      "autocuidado-bem-estar": 4,
      "circulacao-sanguinea-linfatica": 4,
    },
    outcomes: { "mais-relaxamento": 4, "corpo-mais-leve": 4, "bem-estar-equilibrio": 3 },
    baseReason:
      "proporciona descanso imediato para pés e pernas cansados, ativando a circulação e acolhendo os sentidos.",
  },
  {
    id: "pedras-quentes",
    family: "pedras",
    description:
      "Aplicação térmica de pedras vulcânicas aquecidas sobre pontos-chave para derreter a rigidez.",
    pillars: { alivio: 5, tensao: 4, dor: 3 },
    details: {
      "relaxar-desacelerar": 5,
      "tensao-generalizada": 5,
      "autocuidado-bem-estar": 4,
      "dores-costas-lombar": 4,
    },
    outcomes: { "mais-relaxamento": 5, "menos-tensao": 4, "bem-estar-equilibrio": 3 },
    baseReason:
      "o calor contínuo das pedras penetra profundamente nos tecidos, trazendo relaxamento intenso e acolhedor.",
  },
  {
    id: "massagem-com-pedras-quentes",
    family: "pedras",
    description:
      "Combinação de deslizamento manual terapêutico com o calor profundo das pedras vulcânicas.",
    pillars: { alivio: 4, tensao: 5, dor: 4 },
    details: {
      "tensao-generalizada": 6,
      "rigidez-pescoco-ombros": 5,
      "dores-costas-lombar": 5,
      "relaxar-desacelerar": 5,
    },
    outcomes: { "menos-tensao": 5, "mais-relaxamento": 5, "sensacao-recuperacao": 4 },
    baseReason:
      "une o calor terapêutico às manobras manuais para soltar contraturas profundas com máximo conforto.",
  },
  {
    id: "ventosaterapia",
    family: "ventosa",
    description:
      "Técnica com ventosas que cria sucção suave para oxigenar tecidos, liberar fáscia e reduzir dor.",
    pillars: { dor: 5, saude: 4, tensao: 4 },
    details: {
      "dores-costas-lombar": 6,
      "dores-musculares-nos": 6,
      "recuperacao-esforco-treino": 5,
      "circulacao-sanguinea-linfatica": 5,
    },
    outcomes: { "sensacao-recuperacao": 5, "menos-tensao": 4, "corpo-mais-leve": 3 },
    baseReason:
      "melhora a circulação local e descomprime áreas doloridas, sendo excelente para travamentos nas costas e lombar.",
  },
  {
    id: "massagem-com-ventosa",
    family: "ventosa",
    description:
      "Massagem manual associada ao deslizamento das ventosas para destravar músculos e ativar a circulação.",
    pillars: { dor: 5, tensao: 5, saude: 3 },
    details: {
      "dores-musculares-nos": 6,
      "dores-costas-lombar": 5,
      "rigidez-pescoco-ombros": 5,
      "circulacao-sanguinea-linfatica": 4,
    },
    outcomes: { "menos-tensao": 5, "sensacao-recuperacao": 5, "corpo-mais-leve": 3 },
    baseReason:
      "associa o alívio manual à descompressão das ventosas para soltar nódulos persistentes.",
  },
  {
    id: "shiatsu",
    family: "shiatsu",
    description:
      "Pressão rítmica com os dedos ao longo dos meridianos para desbloquear energia e aliviar tensões.",
    pillars: { tensao: 5, dor: 4, saude: 3 },
    details: {
      "rigidez-pescoco-ombros": 6,
      "dores-costas-lombar": 5,
      "equilibrio-energetico": 4,
      "tensao-generalizada": 4,
    },
    outcomes: { "menos-tensao": 5, "bem-estar-equilibrio": 5, "mais-energia": 3 },
    baseReason:
      "desfaz pontos rígidos em pescoço, ombros e coluna enquanto restaura o fluxo energético do corpo.",
  },
  {
    id: "liberacao-miofascial",
    family: "miofascial",
    description:
      "Técnica profunda que libera restrições da fáscia muscular, restaurando amplitude e aliviando dores.",
    pillars: { dor: 6, tensao: 5 },
    details: {
      "dores-musculares-nos": 7,
      "dores-costas-lombar": 7,
      "recuperacao-esforco-treino": 6,
      "rigidez-pescoco-ombros": 5,
    },
    outcomes: { "sensacao-recuperacao": 6, "menos-tensao": 5, "corpo-mais-leve": 3 },
    baseReason:
      "atua diretamente na causa da rigidez e das dores musculares profundas, devolvendo mobilidade e alívio duradouro.",
  },
  {
    id: "massagem-desportiva",
    family: "desportiva",
    description:
      "Manobras vigorosas voltadas à recuperação muscular, eliminação de fadiga e prevenção de lesões.",
    pillars: { dor: 5, saude: 4, tensao: 3 },
    details: {
      "recuperacao-esforco-treino": 8,
      "desconforto-pernas-pes": 5,
      "dores-musculares-nos": 5,
      "recuperar-energia": 4,
    },
    outcomes: { "sensacao-recuperacao": 6, "mais-energia": 4, "corpo-mais-leve": 3 },
    baseReason:
      "acelera a recuperação dos músculos fatigados após treinos e prepara o corpo para retornar às atividades sem dor.",
  },
  {
    id: "tui-na",
    family: "tuina",
    description:
      "Massagem tradicional chinesa que combina amassamentos e estímulos de acupontos para vitalidade.",
    pillars: { dor: 4, tensao: 4, saude: 4 },
    details: {
      "recuperar-energia": 5,
      "dores-costas-lombar": 4,
      "rigidez-pescoco-ombros": 4,
      "circulacao-sanguinea-linfatica": 4,
    },
    outcomes: { "mais-energia": 4, "bem-estar-equilibrio": 4, "sensacao-recuperacao": 4 },
    baseReason:
      "desbloqueia estagnações musculares e energéticas, devolvendo vigor e conforto físico.",
  },
  {
    id: "thai-massagem",
    family: "thai",
    description:
      "Alongamentos assistidos e pressões rítmicas que ampliam a flexibilidade e renovam a disposição.",
    pillars: { tensao: 4, dor: 3, alivio: 4 },
    details: {
      "recuperar-energia": 7,
      "tensao-generalizada": 5,
      "recuperacao-esforco-treino": 4,
      "dores-costas-lombar": 4,
    },
    outcomes: { "mais-energia": 6, "corpo-mais-leve": 4, "bem-estar-equilibrio": 4 },
    baseReason:
      "combina alongamento profundo e compressões para destravar o corpo inteiro e despertar energia renovada.",
  },
  {
    id: "massagem-ayurvedica",
    family: "ayurvedica",
    description:
      "Técnica indiana que une deslizamentos profundos e alongamentos para revitalizar corpo e mente.",
    pillars: { alivio: 4, tensao: 4, saude: 4 },
    details: {
      "recuperar-energia": 6,
      "equilibrio-energetico": 5,
      "tensao-generalizada": 5,
      "autocuidado-bem-estar": 4,
    },
    outcomes: { "mais-energia": 5, "bem-estar-equilibrio": 5, "corpo-mais-leve": 4 },
    baseReason:
      "desintoxica, alonga e reequilibra a energia vital, deixando uma sensação marcante de renovação.",
  },
  {
    id: "massagem-com-pindas-aromaticas",
    family: "pindas",
    description:
      "Trouxinhas aquecidas com ervas medicinais e especiarias que acalmam, aquecem e reduzem inflamações.",
    pillars: { alivio: 5, saude: 4, tensao: 3 },
    details: {
      "autocuidado-bem-estar": 6,
      "relaxar-desacelerar": 5,
      "sobrecarga-mental": 4,
      "rigidez-pescoco-ombros": 4,
    },
    outcomes: { "mais-relaxamento": 5, "bem-estar-equilibrio": 4, "menos-tensao": 3 },
    baseReason:
      "une o calor das ervas aromáticas ao toque suave para relaxar músculos tensos e acolher os sentidos.",
  },
  {
    id: "moxabustao",
    family: "moxa",
    description:
      "Terapia térmica da Medicina Tradicional Chinesa com artemísia aquecida em pontos energéticos.",
    pillars: { saude: 4, dor: 4 },
    details: {
      "dores-costas-lombar": 4,
      "equilibrio-energetico": 4,
      "circulacao-sanguinea-linfatica": 4,
    },
    outcomes: { "bem-estar-equilibrio": 4, "sensacao-recuperacao": 4, "mais-energia": 3 },
    baseReason:
      "aquece e fortalece meridianos enfraquecidos, aliviando desconfortos crônicos e melhorando a vitalidade.",
  },
  {
    id: "massagem-com-moxabustao",
    family: "moxa",
    description:
      "Integração de manobras relaxantes com o calor terapêutico da moxa para alívio de rigidez.",
    pillars: { dor: 4, tensao: 4, saude: 3 },
    details: {
      "dores-costas-lombar": 5,
      "dores-musculares-nos": 4,
      "rigidez-pescoco-ombros": 4,
    },
    outcomes: { "menos-tensao": 4, "sensacao-recuperacao": 4, "bem-estar-equilibrio": 3 },
    baseReason:
      "potencializa o relaxamento muscular com calor focalizado, ajudando a dissolver dores persistentes.",
  },
  {
    id: "bambuterapia",
    family: "bambu",
    description:
      "Massagem com hastes de bambu que modelam, estimulam a circulação e relaxam a musculatura.",
    pillars: { saude: 4, tensao: 4, alivio: 3 },
    details: {
      "circulacao-sanguinea-linfatica": 6,
      "peso-retencao-inchaco": 5,
      "tensao-generalizada": 4,
      "desconforto-pernas-pes": 4,
    },
    outcomes: { "corpo-mais-leve": 4, "menos-tensao": 4, "mais-energia": 3 },
    baseReason:
      "oferece pressão uniforme e fluida que ativa a circulação e desfaz tensões sem perder o conforto.",
  },
  {
    id: "candle-massage",
    family: "velas",
    description:
      "Óleos essenciais morno-derretidos de velas cosméticas aplicados em manobras envolventes e nutritivas.",
    pillars: { alivio: 6, tensao: 3 },
    details: {
      "autocuidado-bem-estar": 7,
      "relaxar-desacelerar": 6,
      "sobrecarga-mental": 4,
    },
    outcomes: { "mais-relaxamento": 6, "bem-estar-equilibrio": 4, "corpo-mais-leve": 3 },
    baseReason:
      "entrega uma experiência sensorial morna e envolvente, ideal para se presentear e desacelerar completamente.",
  },
  {
    id: "massagem-aromatica",
    family: "aromatica",
    description:
      "Terapia manual combinada a óleos essenciais selecionados para acalmar a mente e equilibrar emoções.",
    pillars: { alivio: 5, tensao: 4, saude: 3 },
    details: {
      "relaxar-desacelerar": 6,
      "sobrecarga-mental": 5,
      "autocuidado-bem-estar": 5,
      "equilibrio-energetico": 4,
    },
    outcomes: { "mais-relaxamento": 5, "bem-estar-equilibrio": 5, "menos-tensao": 3 },
    baseReason:
      "alia os benefícios terapêuticos do toque aos aromas naturais para restaurar sua calma interior.",
  },
  {
    id: "massagem-holistica",
    family: "holistica",
    description:
      "Abordagem integrativa que harmoniza o corpo físico, emocional e energético em uma única sessão.",
    pillars: { alivio: 4, tensao: 4, saude: 4 },
    details: {
      "equilibrio-energetico": 6,
      "autocuidado-bem-estar": 5,
      "sobrecarga-mental": 4,
      "acompanhamento-nutricional": 5,
    },
    outcomes: { "bem-estar-equilibrio": 6, "mais-relaxamento": 4, "corpo-mais-leve": 4 },
    baseReason:
      "cuida de você de forma integral, alinhando corpo, mente e rotina para uma sensação duradoura de equilíbrio.",
  },
  {
    id: "massagem-bioenergetica",
    family: "bioenergetica",
    description:
      "Trabalho corporal profundo voltado à liberação de bloqueios emocionais e tensões crônicas.",
    pillars: { tensao: 5, alivio: 3, dor: 3 },
    details: {
      "tensao-generalizada": 6,
      "equilibrio-energetico": 5,
      "sobrecarga-mental": 5,
    },
    outcomes: { "bem-estar-equilibrio": 5, "menos-tensao": 4, "corpo-mais-leve": 4 },
    baseReason:
      "ajuda a liberar cargas emocionais retidas no corpo, trazendo alívio e sensação de liberdade física.",
  },
  {
    id: "auriculoterapia",
    family: "auriculo",
    description:
      "Estímulo de pontos específicos na orelha que auxiliam no controle da dor, ansiedade e sono.",
    pillars: { saude: 4, tensao: 4, dor: 3 },
    details: {
      "sobrecarga-mental": 4,
      "equilibrio-energetico": 4,
      "acompanhamento-nutricional": 3,
    },
    outcomes: { "bem-estar-equilibrio": 4, "menos-tensao": 3 },
    baseReason:
      "regula respostas de estresse, ansiedade e dor de forma sutil e eficaz, prolongando os efeitos do cuidado.",
  },
  {
    id: "acupressao-cranial",
    family: "cranial",
    description:
      "Toque preciso em pontos do crânio, têmporas e face para aliviar cefaleias, bruxismo e cansaço mental.",
    pillars: { tensao: 5, alivio: 5, dor: 4 },
    details: {
      "sobrecarga-mental": 7,
      "tensao-mandibula-bruxismo": 6,
      "rigidez-pescoco-ombros": 5,
      "relaxar-desacelerar": 5,
    },
    outcomes: { "mais-relaxamento": 5, "menos-tensao": 5, "bem-estar-equilibrio": 4 },
    baseReason:
      "descomprime a região da cabeça, têmporas e cervical, trazendo silêncio mental e alívio imediato.",
  },
  {
    id: "reiki",
    family: "energetica",
    description:
      "Imposição de mãos para harmonizar centros energéticos, reduzir ansiedade e promover paz interior.",
    pillars: { alivio: 4, saude: 4 },
    details: {
      "equilibrio-energetico": 7,
      "relaxar-desacelerar": 5,
      "sobrecarga-mental": 4,
    },
    outcomes: { "bem-estar-equilibrio": 6, "mais-relaxamento": 4 },
    baseReason:
      "acalma pensamentos acelerados e reequilibra seu campo energético de forma suave e restauradora.",
  },
  {
    id: "alinhamento-de-chakras",
    family: "energetica",
    description:
      "Sessão energética com cromoterapia e pêndulo para restaurar a harmonia sutil e o bem-estar.",
    pillars: { alivio: 4, saude: 4 },
    details: {
      "equilibrio-energetico": 7,
      "recuperar-energia": 4,
      "autocuidado-bem-estar": 4,
    },
    outcomes: { "bem-estar-equilibrio": 6, "mais-energia": 4, "mais-relaxamento": 3 },
    baseReason:
      "promove alinhamento energético profundo para quem busca clareza, calma e equilíbrio integral.",
  },
  {
    id: "shantala",
    family: "shantala",
    description:
      "Massagem suave de origem indiana voltada ao acolhimento, vínculo e tranquilidade para bebês.",
    pillars: { alivio: 1, saude: 1 },
    details: { "autocuidado-bem-estar": 1 },
    outcomes: { "mais-relaxamento": 1 },
    baseReason:
      "técnica delicada e acolhedora pensada especialmente para o conforto e sono tranquilo do bebê.",
  },
  {
    id: "drenagem-linfatica-corporal",
    family: "drenagem",
    description:
      "Manobras suaves e direcionadas que reduzem retenção de líquidos, inchaço e sensação de peso.",
    pillars: { saude: 6, alivio: 3 },
    details: {
      "peso-retencao-inchaco": 8,
      "circulacao-sanguinea-linfatica": 7,
      "desconforto-pernas-pes": 5,
      "acompanhamento-nutricional": 5,
      "cuidados-gestacao-pos-op": 5,
    },
    outcomes: { "corpo-mais-leve": 6, "bem-estar-equilibrio": 4, "mais-relaxamento": 3 },
    baseReason:
      "estimula o sistema linfático e reduz o inchaço, devolvendo leveza imediata ao corpo e às pernas.",
  },
  {
    id: "drenagem-linfatica-facial",
    family: "drenagem-facial",
    description:
      "Drenagem delicada no rosto para desinchar, oxigenar a pele e aliviar a congestão facial.",
    pillars: { saude: 5, alivio: 4 },
    details: {
      "peso-retencao-inchaco": 4,
      "tensao-mandibula-bruxismo": 4,
      "autocuidado-bem-estar": 4,
    },
    outcomes: { "corpo-mais-leve": 4, "mais-relaxamento": 4 },
    baseReason:
      "reduz o inchaço facial e traz frescor e suavidade para toda a musculatura do rosto.",
  },
  {
    id: "drenagem-linfatica-completa",
    family: "drenagem",
    description:
      "Protocolo completo corporal e facial que desintoxica, desincha e proporciona leveza dos pés à cabeça.",
    pillars: { saude: 6, alivio: 4 },
    details: {
      "peso-retencao-inchaco": 7,
      "circulacao-sanguinea-linfatica": 6,
      "autocuidado-bem-estar": 4,
    },
    outcomes: { "corpo-mais-leve": 6, "mais-relaxamento": 4, "bem-estar-equilibrio": 4 },
    baseReason:
      "oferece drenagem completa para eliminar retenção de líquidos no corpo e no rosto em uma sessão ampla.",
  },
  {
    id: "drenagem-linfatica-com-bandagem",
    family: "drenagem-bandagem",
    description:
      "Drenagem linfática potencializada com bandagem elástica (taping) para suporte contínuo contra edemas.",
    pillars: { saude: 5, dor: 3 },
    details: {
      "cuidados-gestacao-pos-op": 7,
      "peso-retencao-inchaco": 6,
      "circulacao-sanguinea-linfatica": 5,
    },
    outcomes: { "corpo-mais-leve": 5, "sensacao-recuperacao": 5 },
    baseReason:
      "prolonga o efeito descongestionante da drenagem e dá suporte extra à recuperação dos tecidos.",
  },
  {
    id: "bandagem-taping",
    family: "bandagem",
    description:
      "Aplicação estratégica de bandagem elástica terapêutica para estabilizar músculos e aliviar dor local.",
    pillars: { dor: 4, saude: 4 },
    details: {
      "recuperacao-esforco-treino": 5,
      "dores-musculares-nos": 4,
      "cuidados-gestacao-pos-op": 4,
    },
    outcomes: { "sensacao-recuperacao": 5, "corpo-mais-leve": 3 },
    baseReason:
      "oferece suporte mecânico leve sem limitar os movimentos, ajudando na recuperação muscular localizada.",
  },
  {
    id: "bandagem-pos-operatorio",
    family: "bandagem",
    description:
      "Aplicação especializada de taping para conter edemas e auxiliar na cicatrização pós-cirúrgica.",
    pillars: { saude: 4 },
    details: {
      "cuidados-gestacao-pos-op": 8,
      "peso-retencao-inchaco": 4,
    },
    outcomes: { "sensacao-recuperacao": 4, "corpo-mais-leve": 4 },
    baseReason:
      "atua na redução de inchaços e proteção da região em recuperação pós-operatória.",
  },
  {
    id: "massagem-modeladora",
    family: "modeladora",
    description:
      "Manobras firmes e rítmicas que ativam a circulação periférica e auxiliam no contorno corporal.",
    pillars: { saude: 4 },
    details: {
      "circulacao-sanguinea-linfatica": 5,
      "peso-retencao-inchaco": 4,
    },
    outcomes: { "corpo-mais-leve": 4, "mais-energia": 3 },
    baseReason:
      "ativa intensamente a circulação local e traz sensação de firmeza e leveza corporal.",
  },
  {
    id: "massagem-facial",
    family: "facial",
    description:
      "Toques relaxantes e tonificantes na musculatura da face para suavizar expressões e aliviar rigidez.",
    pillars: { alivio: 4, tensao: 4, saude: 3 },
    details: {
      "tensao-mandibula-bruxismo": 6,
      "autocuidado-bem-estar": 4,
      "relaxar-desacelerar": 4,
    },
    outcomes: { "mais-relaxamento": 5, "menos-tensao": 4 },
    baseReason:
      "solta a musculatura tensionada do rosto, suavizando o cansaço e a rigidez na região facial.",
  },
  {
    id: "massagem-para-bruxismo",
    family: "bruxismo",
    description:
      "Técnica específica nos músculos mastigatórios, ATM e face para aliviar travamento e dor mandibular.",
    pillars: { dor: 6, tensao: 6 },
    details: {
      "tensao-mandibula-bruxismo": 10,
      "rigidez-pescoco-ombros": 4,
      "dores-musculares-nos": 4,
    },
    outcomes: { "menos-tensao": 6, "sensacao-recuperacao": 5, "mais-relaxamento": 4 },
    baseReason:
      "atua exatamente na musculatura da mandíbula e face, aliviando o apertamento, dores na ATM e tensões associadas.",
  },
  {
    id: "esfoliacao-corporal-com-argila",
    family: "argila",
    description:
      "Ritual revitalizante de renovação da pele com argila mineral que purifica, nutre e relaxa.",
    pillars: { saude: 4, alivio: 4 },
    details: {
      "autocuidado-bem-estar": 6,
      "peso-retencao-inchaco": 3,
      "circulacao-sanguinea-linfatica": 3,
    },
    outcomes: { "corpo-mais-leve": 4, "mais-relaxamento": 4, "bem-estar-equilibrio": 3 },
    baseReason:
      "promove renovação cutânea e sensação de limpeza profunda acompanhada de relaxamento corporal.",
  },
];

export interface RecommendedModality {
  modality: Modality;
  description: string;
  reason: string;
}

export interface ComplementaryModality {
  modality: Modality;
  duration: string;
  priceLabel: string;
  priceValue: number;
  note: string;
}

interface ComplementaryCandidate {
  id: string;
  family: string;
  note: string;
  pillars: Partial<Record<PillarId, number>>;
  details: Partial<Record<DetailId, number>>;
  outcomes: Partial<Record<OutcomeId, number>>;
  synergyWithFamilies: string[];
}

const COMPLEMENTARY_POOL: ComplementaryCandidate[] = [
  {
    id: "escalda-pes",
    family: "escalda-pes",
    note: "Imersão aromática aquecida que prepara o corpo e potencializa o relaxamento.",
    pillars: { alivio: 5, saude: 4, dor: 3 },
    details: {
      "relaxar-desacelerar": 5,
      "desconforto-pernas-pes": 6,
      "autocuidado-bem-estar": 5,
      "circulacao-sanguinea-linfatica": 4,
    },
    outcomes: { "mais-relaxamento": 5, "corpo-mais-leve": 4 },
    synergyWithFamilies: [
      "relaxante",
      "velas",
      "aromatica",
      "drenagem",
      "terapeutica",
      "miofascial",
      "pedras",
      "pindas",
    ],
  },
  {
    id: "reflexologia-podal",
    family: "reflexologia",
    note: "Estímulo de pontos nos pés para aliviar peso nas pernas e equilibrar o organismo.",
    pillars: { saude: 5, alivio: 4, dor: 3 },
    details: {
      "desconforto-pernas-pes": 6,
      "circulacao-sanguinea-linfatica": 5,
      "peso-retencao-inchaco": 5,
      "acompanhamento-nutricional": 5,
      "recuperar-energia": 4,
    },
    outcomes: { "corpo-mais-leve": 5, "bem-estar-equilibrio": 5, "mais-energia": 4 },
    synergyWithFamilies: [
      "nutricao",
      "drenagem",
      "terapeutica",
      "desportiva",
      "relaxante",
      "holistica",
    ],
  },
  {
    id: "auriculoterapia",
    family: "auriculo",
    note: "Pontos auriculares que prolongam o alívio da dor, do estresse e da ansiedade.",
    pillars: { dor: 5, tensao: 5, saude: 5 },
    details: {
      "acompanhamento-nutricional": 6,
      "sobrecarga-mental": 5,
      "tensao-mandibula-bruxismo": 5,
      "dores-costas-lombar": 4,
      "dores-musculares-nos": 4,
    },
    outcomes: { "menos-tensao": 5, "bem-estar-equilibrio": 5, "sensacao-recuperacao": 4 },
    synergyWithFamilies: [
      "nutricao",
      "bruxismo",
      "miofascial",
      "terapeutica",
      "ventosa",
      "anti-stress",
      "shiatsu",
    ],
  },
  {
    id: "reiki",
    family: "energetica",
    note: "Harmonização energética suave para acalmar a mente e restaurar o equilíbrio.",
    pillars: { alivio: 5, tensao: 4, saude: 4 },
    details: {
      "equilibrio-energetico": 6,
      "sobrecarga-mental": 5,
      "relaxar-desacelerar": 5,
      "autocuidado-bem-estar": 4,
    },
    outcomes: { "bem-estar-equilibrio": 6, "mais-relaxamento": 5 },
    synergyWithFamilies: [
      "holistica",
      "aromatica",
      "velas",
      "relaxante",
      "anti-stress",
      "bioenergetica",
      "cranial",
    ],
  },
  {
    id: "massagem-facial",
    family: "facial",
    note: "Toques suaves na face para soltar a musculatura do rosto e suavizar tensões.",
    pillars: { tensao: 5, alivio: 4 },
    details: {
      "tensao-mandibula-bruxismo": 6,
      "rigidez-pescoco-ombros": 4,
      "autocuidado-bem-estar": 5,
      "sobrecarga-mental": 4,
    },
    outcomes: { "mais-relaxamento": 5, "menos-tensao": 5 },
    synergyWithFamilies: [
      "bruxismo",
      "cranial",
      "anti-stress",
      "relaxante",
      "drenagem-facial",
    ],
  },
  {
    id: "drenagem-linfatica-facial",
    family: "drenagem-facial",
    note: "Manobras leves no rosto que reduzem o inchaço facial e trazem frescor.",
    pillars: { saude: 5, alivio: 3 },
    details: {
      "peso-retencao-inchaco": 5,
      "circulacao-sanguinea-linfatica": 4,
      "tensao-mandibula-bruxismo": 4,
    },
    outcomes: { "corpo-mais-leve": 5, "mais-relaxamento": 4 },
    synergyWithFamilies: ["drenagem", "nutricao", "modeladora", "bruxismo"],
  },
];

const FLAGSHIP_PRIORITY_IDS = new Set<string>([
  "massagem-relaxante",
  "massagem-anti-stress",
  "massagem-terapeutica",
  "shiatsu",
  "ventosaterapia",
  "drenagem-linfatica-corporal",
  "reflexologia-podal",
  "liberacao-miofascial",
]);

interface CategoryPoolConfig {
  label: string;
  modalityIds: string[];
}

const CATEGORY_POOL_BY_DETAIL: Record<DetailId, CategoryPoolConfig> = {
  // STRESS (alivio)
  "relaxar-desacelerar": {
    label: "Relaxamento e Desaceleração",
    modalityIds: [
      "massagem-relaxante",
      "massagem-anti-stress",
      "pedras-quentes",
      "massagem-aromatica",
      "candle-massage",
    ],
  },
  "recuperar-energia": {
    label: "Vitalidade e Energia",
    modalityIds: [
      "reflexologia-podal",
      "shiatsu",
      "thai-massagem",
      "massagem-ayurvedica",
    ],
  },
  "autocuidado-bem-estar": {
    label: "Autocuidado e Bem-estar",
    modalityIds: [
      "massagem-relaxante",
      "massagem-com-pindas-aromaticas",
      "candle-massage",
      "massagem-aromatica",
      "escalda-pes",
    ],
  },
  "equilibrio-energetico": {
    label: "Equilíbrio Integral e Energético",
    modalityIds: [
      "shiatsu",
      "massagem-holistica",
      "reiki",
      "alinhamento-de-chakras",
    ],
  },

  // TENSÃO MUSCULAR (tensao)
  "rigidez-pescoco-ombros": {
    label: "Pescoço, Ombros e Rigidez",
    modalityIds: [
      "shiatsu",
      "massagem-terapeutica",
      "massagem-anti-stress",
      "liberacao-miofascial",
      "ventosaterapia",
    ],
  },
  "sobrecarga-mental": {
    label: "Alívio de Estresse e Sobrecarga",
    modalityIds: [
      "massagem-anti-stress",
      "massagem-relaxante",
      "acupressao-cranial",
      "massagem-aromatica",
    ],
  },
  "tensao-mandibula-bruxismo": {
    label: "Mandíbula, Face e Bruxismo",
    modalityIds: [
      "massagem-para-bruxismo",
      "acupressao-cranial",
      "massagem-facial",
      "drenagem-linfatica-facial",
    ],
  },
  "tensao-generalizada": {
    label: "Tensão Muscular Generalizada",
    modalityIds: [
      "massagem-anti-stress",
      "massagem-terapeutica",
      "massagem-com-pedras-quentes",
      "shiatsu",
    ],
  },

  // ALÍVIO DE DORES (dor)
  "dores-costas-lombar": {
    label: "Dores nas Costas e Lombar",
    modalityIds: [
      "massagem-terapeutica",
      "ventosaterapia",
      "liberacao-miofascial",
      "shiatsu",
      "massagem-com-ventosa",
    ],
  },
  "dores-musculares-nos": {
    label: "Dores Musculares e Nódulos",
    modalityIds: [
      "liberacao-miofascial",
      "massagem-terapeutica",
      "ventosaterapia",
      "massagem-com-ventosa",
    ],
  },
  "recuperacao-esforco-treino": {
    label: "Recuperação Muscular",
    modalityIds: [
      "liberacao-miofascial",
      "massagem-desportiva",
      "ventosaterapia",
      "massagem-terapeutica",
    ],
  },
  "desconforto-pernas-pes": {
    label: "Alívio para Pernas e Pés",
    modalityIds: [
      "reflexologia-podal",
      "drenagem-linfatica-corporal",
      "escalda-pes",
      "massagem-terapeutica",
    ],
  },

  // SAÚDE E VITALIDADE (saude)
  "acompanhamento-nutricional": {
    label: "Nutrição e Cuidado Integrativo",
    modalityIds: [
      "atendimento-nutricional",
      "drenagem-linfatica-corporal",
      "auriculoterapia",
      "reflexologia-podal",
    ],
  },
  "peso-retencao-inchaco": {
    label: "Drenagem e Redução de Inchaço",
    modalityIds: [
      "drenagem-linfatica-corporal",
      "drenagem-linfatica-completa",
      "drenagem-linfatica-com-bandagem",
      "bambuterapia",
    ],
  },
  "circulacao-sanguinea-linfatica": {
    label: "Circulação e Sistema Linfático",
    modalityIds: [
      "drenagem-linfatica-corporal",
      "reflexologia-podal",
      "ventosaterapia",
      "massagem-modeladora",
    ],
  },
  "cuidados-gestacao-pos-op": {
    label: "Gestação e Pós-Operatório",
    modalityIds: [
      "drenagem-linfatica-corporal",
      "massagem-gestacional",
      "drenagem-linfatica-com-bandagem",
      "bandagem-pos-operatorio",
    ],
  },
};

const FALLBACK_POOL_BY_PILLAR: Record<PillarId, CategoryPoolConfig> = {
  alivio: {
    label: "Relaxamento e Bem-estar",
    modalityIds: [
      "massagem-relaxante",
      "massagem-anti-stress",
      "pedras-quentes",
      "massagem-aromatica",
    ],
  },
  tensao: {
    label: "Alívio de Tensão Muscular",
    modalityIds: [
      "massagem-anti-stress",
      "shiatsu",
      "massagem-terapeutica",
      "liberacao-miofascial",
    ],
  },
  dor: {
    label: "Alívio de Dores",
    modalityIds: [
      "massagem-terapeutica",
      "liberacao-miofascial",
      "ventosaterapia",
      "shiatsu",
    ],
  },
  saude: {
    label: "Saúde e Vitalidade",
    modalityIds: [
      "drenagem-linfatica-corporal",
      "reflexologia-podal",
      "atendimento-nutricional",
    ],
  },
};

const PROFILE_BY_ID: Record<string, ModalityProfile> = Object.fromEntries(
  MODALITY_PROFILES.map((profile) => [profile.id, profile])
);

export interface SessionRecommendationPlan {
  categoryLabel: string;
  primary: RecommendedModality;
  recommendations: RecommendedModality[];
  complementaries: ComplementaryModality[];
}

function buildDynamicReason(
  profile: ModalityProfile,
  pillar: PillarId | null,
  detail: DetailId | null,
  outcome: OutcomeId | null
): string {
  const matchedDetailLabel = detail
    ? DETAIL_OPTIONS.find((opt) => opt.id === detail)?.label.toLowerCase()
    : undefined;

  const matchedPillarLabel = pillar
    ? PILLAR_OPTIONS.find((opt) => opt.id === pillar)?.label.toLowerCase()
    : undefined;

  const matchedOutcomeLabel = outcome
    ? OUTCOME_OPTIONS.find((opt) => opt.id === outcome)?.label.toLowerCase()
    : undefined;

  const highlights: string[] = [];

  if (matchedDetailLabel) {
    highlights.push(`foco em ${matchedDetailLabel}`);
  } else if (matchedPillarLabel) {
    highlights.push(`aderência ao objetivo de ${matchedPillarLabel}`);
  }

  if (matchedOutcomeLabel) {
    highlights.push(`busca por ${matchedOutcomeLabel}`);
  }

  if (highlights.length === 0) {
    return `Indicada porque ${profile.baseReason}`;
  }

  return `Combina com o seu momento pelo ${highlights.join(" e ")}: ${profile.baseReason}`;
}

export function recommendSessionPlan(
  pillar: PillarId | null,
  detail: DetailId | null,
  outcome: OutcomeId | null
): SessionRecommendationPlan {
  const poolConfig = detail
    ? CATEGORY_POOL_BY_DETAIL[detail]
    : pillar
    ? FALLBACK_POOL_BY_PILLAR[pillar]
    : FALLBACK_POOL_BY_PILLAR.alivio;

  const scoredCategoryProfiles = poolConfig.modalityIds
    .map((id, orderIdx) => {
      const profile = PROFILE_BY_ID[id];
      if (!profile) return null;

      let score = 0;

      if (pillar) {
        score += (profile.pillars[pillar] ?? 0) * 2.5;
      }

      if (detail) {
        score += (profile.details[detail] ?? 0) * 4;
      }

      if (outcome) {
        score += (profile.outcomes[outcome] ?? 0) * 3.5;
      }

      // Prioridade comercial e algorítmica para modalidades principais da clínica na 1ª entrega
      if (FLAGSHIP_PRIORITY_IDS.has(profile.id)) {
        score += 24;
      }

      // Casos clínicos específicos em que a técnica exata é a primeira indicação natural
      if (
        detail === "acompanhamento-nutricional" &&
        profile.id === "atendimento-nutricional"
      ) {
        score += 500;
      }
      if (
        detail === "tensao-mandibula-bruxismo" &&
        profile.id === "massagem-para-bruxismo"
      ) {
        score += 100;
      }
      if (
        detail === "cuidados-gestacao-pos-op" &&
        profile.id === "massagem-gestacional"
      ) {
        score += 24;
      }

      // Tie-breaker preserves curated order inside the category
      score -= orderIdx * 0.1;

      return { profile, score };
    })
    .filter((item): item is { profile: ModalityProfile; score: number } =>
      Boolean(item)
    );

  scoredCategoryProfiles.sort((a, b) => b.score - a.score);

  const recommendations: RecommendedModality[] = scoredCategoryProfiles.map(
    ({ profile }) => {
      const modality =
        MODALIDADES_POR_ID[profile.id] ??
        MODALIDADES_POR_ID["massagem-terapeutica"];
      return {
        modality,
        description: profile.description,
        reason: buildDynamicReason(profile, pillar, detail, outcome),
      };
    }
  );

  const primaryProfile =
    scoredCategoryProfiles[0]?.profile ?? PROFILE_BY_ID["massagem-terapeutica"];
  const primary = recommendations[0] ?? {
    modality: MODALIDADES_POR_ID["massagem-terapeutica"],
    description: primaryProfile.description,
    reason: buildDynamicReason(primaryProfile, pillar, detail, outcome),
  };

  // Pick 2 harmonious complementary modalities distinct from primary
  const scoredComplementaries = COMPLEMENTARY_POOL.filter(
    (cand) =>
      cand.id !== primaryProfile.id && cand.family !== primaryProfile.family
  ).map((cand) => {
    let cScore = 0;

    if (cand.synergyWithFamilies.includes(primaryProfile.family)) {
      cScore += 18;
    }

    if (pillar) {
      cScore += (cand.pillars[pillar] ?? 0) * 2;
    }

    if (detail) {
      cScore += (cand.details[detail] ?? 0) * 3;
    }

    if (outcome) {
      cScore += (cand.outcomes[outcome] ?? 0) * 2;
    }

    return { cand, cScore };
  });

  scoredComplementaries.sort((a, b) => b.cScore - a.cScore);

  const complementaries: ComplementaryModality[] = scoredComplementaries
    .slice(0, 2)
    .map(({ cand }) => {
      const mod = MODALIDADES_POR_ID[cand.id];
      const primaryOption = mod.prices[0];
      return {
        modality: mod,
        duration: primaryOption.time,
        priceLabel: primaryOption.price,
        priceValue: parsePriceValue(primaryOption.price),
        note: cand.note,
      };
    });

  return {
    categoryLabel: poolConfig.label,
    primary,
    recommendations,
    complementaries,
  };
}

export const THEMATIC_GROUPS: ModalityCardGroup[] = [
  ...MODALIDADE_SECTIONS.section1,
  ...MODALIDADE_SECTIONS.section2,
  ...MODALIDADE_SECTIONS.section3,
  ...MODALIDADE_SECTIONS.section4,
];

const DESCRIPTION_BY_MODALITY_ID: Record<string, string> = Object.fromEntries(
  MODALITY_PROFILES.map((profile) => [profile.id, profile.description])
);

export function getModalityDescription(modalityId: string): string {
  return (
    DESCRIPTION_BY_MODALITY_ID[modalityId] ??
    "Técnica terapêutica personalizada para promover alívio, equilíbrio e bem-estar."
  );
}

