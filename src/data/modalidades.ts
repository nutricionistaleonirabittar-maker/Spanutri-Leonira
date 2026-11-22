export interface PriceItem {
  time: string;
  price: string;
}

export interface Modality {
  id: string;
  name: string;
  prices: PriceItem[];
}

export interface ModalityCardGroup {
  title: string;
  description: string;
  modalities: Modality[];
}

export const MODALIDADES: Modality[] = [
  {
    id: "massagem-terapeutica",
    name: "Massagem Terapêutica",
    prices: [
      { time: "1h", price: "R$ 170" },
      { time: "1h30", price: "R$ 220" },
    ],
  },
  {
    id: "massagem-relaxante",
    name: "Massagem Relaxante",
    prices: [
      { time: "1h", price: "R$ 170" },
      { time: "1h30", price: "R$ 220" },
    ],
  },
  {
    id: "massagem-anti-stress",
    name: "Massagem Anti-stress",
    prices: [
      { time: "1h", price: "R$ 170" },
      { time: "1h30", price: "R$ 220" },
    ],
  },
  {
    id: "massagem-gestacional",
    name: "Massagem Gestacional",
    prices: [
      { time: "1h", price: "R$ 170" },
      { time: "1h30", price: "R$ 220" },
    ],
  },
  {
    id: "reflexologia-podal",
    name: "Reflexologia Podal",
    prices: [
      { time: "40 min", price: "R$ 110" },
      { time: "1h", price: "R$ 140" },
    ],
  },
  {
    id: "reflexologia-quirodal",
    name: "Reflexologia Quirodal",
    prices: [
      { time: "40 min", price: "R$ 100" },
      { time: "1h", price: "R$ 130" },
    ],
  },
  {
    id: "escalda-pes",
    name: "Escalda-pés",
    prices: [{ time: "30 min", price: "R$ 60" }],
  },
  {
    id: "pedras-quentes",
    name: "Pedras Quentes",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "massagem-com-pedras-quentes",
    name: "Massagem com Pedras Quentes",
    prices: [
      { time: "1h", price: "R$ 190" },
      { time: "1h30", price: "R$ 240" },
    ],
  },
  {
    id: "ventosaterapia",
    name: "Ventosaterapia",
    prices: [
      { time: "1h", price: "R$ 150" },
      { time: "1h30", price: "R$ 200" },
    ],
  },
  {
    id: "massagem-com-ventosa",
    name: "Massagem com Ventosa",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "shiatsu",
    name: "Shiatsu",
    prices: [
      { time: "1h", price: "R$ 190" },
      { time: "1h30", price: "R$ 240" },
    ],
  },
  {
    id: "liberacao-miofascial",
    name: "Liberação Miofascial",
    prices: [
      { time: "1h", price: "R$ 200" },
      { time: "1h30", price: "R$ 250" },
    ],
  },
  {
    id: "massagem-desportiva",
    name: "Massagem Desportiva",
    prices: [
      { time: "1h", price: "R$ 190" },
      { time: "1h30", price: "R$ 240" },
    ],
  },
  {
    id: "tui-na",
    name: "Tui Na",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "thai-massagem",
    name: "Thai Massagem",
    prices: [
      { time: "1h", price: "R$ 200" },
      { time: "1h30", price: "R$ 250" },
    ],
  },
  {
    id: "massagem-ayurvedica",
    name: "Massagem Ayurvédica",
    prices: [
      { time: "1h", price: "R$ 220" },
      { time: "1h30", price: "R$ 270" },
    ],
  },
  {
    id: "massagem-com-pindas-aromaticas",
    name: "Massagem com Pindas Aromáticas",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "moxabustao",
    name: "Moxabustão",
    prices: [
      { time: "1h", price: "R$ 150" },
      { time: "1h30", price: "R$ 200" },
    ],
  },
  {
    id: "massagem-com-moxabustao",
    name: "Massagem com Moxabustão",
    prices: [
      { time: "1h", price: "R$ 170" },
      { time: "1h30", price: "R$ 220" },
    ],
  },
  {
    id: "bambuterapia",
    name: "Bambuterapia",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "candle-massage",
    name: "Candle Massage (Massagem com Velas Aromáticas)",
    prices: [
      { time: "1h", price: "R$ 220" },
      { time: "1h30", price: "R$ 270" },
    ],
  },
  {
    id: "massagem-aromatica",
    name: "Massagem Aromática",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "massagem-holistica",
    name: "Massagem Holística",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "massagem-bioenergetica",
    name: "Massagem Bioenergética",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "auriculoterapia",
    name: "Auriculoterapia",
    prices: [{ time: "30 min", price: "R$ 70" }],
  },
  {
    id: "acupressao-cranial",
    name: "Acupressão Cranial",
    prices: [{ time: "1h", price: "R$ 160" }],
  },
  {
    id: "reiki",
    name: "Reiki",
    prices: [
      { time: "30 min", price: "R$ 60" },
      { time: "1h", price: "R$ 100" },
    ],
  },
  {
    id: "alinhamento-de-chakras",
    name: "Alinhamento de Chakras com Cromoterapia e Pêndulo",
    prices: [{ time: "Sessão", price: "R$ 160" }],
  },
  {
    id: "shantala",
    name: "Shantala",
    prices: [{ time: "30 min", price: "R$ 110" }],
  },
  {
    id: "drenagem-linfatica-corporal",
    name: "Drenagem Linfática Corporal",
    prices: [
      { time: "1h", price: "R$ 160" },
      { time: "1h30", price: "R$ 210" },
    ],
  },
  {
    id: "drenagem-linfatica-facial",
    name: "Drenagem Linfática Facial",
    prices: [
      { time: "40 min", price: "R$ 110" },
      { time: "1h", price: "R$ 140" },
    ],
  },
  {
    id: "drenagem-linfatica-completa",
    name: "Drenagem Linfática Completa (Corporal + Facial)",
    prices: [{ time: "1h30", price: "R$ 210" }],
  },
  {
    id: "drenagem-linfatica-com-bandagem",
    name: "Drenagem Linfática com Bandagem (Taping)",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "bandagem-taping",
    name: "Bandagem (Taping)",
    prices: [
      { time: "30 min", price: "R$ 100" },
      { time: "50 min", price: "R$ 130" },
    ],
  },
  {
    id: "bandagem-pos-operatorio",
    name: "Bandagem no Pós-operatório (Taping)",
    prices: [{ time: "1h", price: "R$ 140" }],
  },
  {
    id: "massagem-modeladora",
    name: "Massagem Modeladora",
    prices: [
      { time: "1h", price: "R$ 180" },
      { time: "1h30", price: "R$ 230" },
    ],
  },
  {
    id: "massagem-facial",
    name: "Massagem Facial",
    prices: [
      { time: "40 min", price: "R$ 110" },
      { time: "1h", price: "R$ 140" },
    ],
  },
  {
    id: "massagem-para-bruxismo",
    name: "Massagem para Bruxismo",
    prices: [
      { time: "40 min", price: "R$ 110" },
      { time: "1h", price: "R$ 130" },
    ],
  },
  {
    id: "esfoliacao-corporal-com-argila",
    name: "Esfoliação Corporal com Argila",
    prices: [{ time: "1h", price: "R$ 200" }],
  },
  {
    id: "atendimento-nutricional",
    name: "Atendimento Nutricional",
    prices: [{ time: "1h30", price: "R$ 230" }],
  },
];

export const MODALIDADES_POR_ID: Record<string, Modality> = Object.fromEntries(
  MODALIDADES.map((modality) => [modality.id, modality])
);

const getModalities = (ids: string[]): Modality[] =>
  ids.map((id) => MODALIDADES_POR_ID[id]).filter(Boolean);

export const MODALIDADE_SECTIONS: {
  section1: ModalityCardGroup[];
  section2: ModalityCardGroup[];
  section3: ModalityCardGroup[];
  section4: ModalityCardGroup[];
} = {
  section1: [
    {
      title: "Alívio Imediato do Estresse",
      description:
        "Experimente nossas massagens para encontrar alívio instantâneo do estresse e desfrutar de um momento de paz e tranquilidade.",
      modalities: getModalities([
        "massagem-anti-stress",
        "pedras-quentes",
        "bambuterapia",
      ]),
    },
    {
      title: "Descubra a Energia Renovada",
      description:
        "A massagem é uma maneira poderosa de recarregar sua energia vital, deixando você mais revigorado e pronto para enfrentar os desafios da vida.",
      modalities: getModalities([
        "massagem-com-pedras-quentes",
        "reflexologia-podal",
        "reflexologia-quirodal",
      ]),
    },
    {
      title: "Melhora na Qualidade do Sono",
      description:
        "Uma boa massagem pode melhorar a qualidade do seu sono, garantindo noites mais repousantes e dias mais produtivos.",
      modalities: getModalities([
        "massagem-terapeutica",
        "ventosaterapia",
        "massagem-com-ventosa",
      ]),
    },
  ],
  section2: [
    {
      title: "Equilíbrio Físico e Mental",
      description:
        "A massoterapia ajuda a equilibrar o corpo e mente, proporcionando uma sensação de bem-estar duradouro.",
      modalities: getModalities([
        "massagem-com-pindas-aromaticas",
        "massagem-ayurvedica",
        "thai-massagem",
      ]),
    },
    {
      title: "Flexibilidade Melhorada",
      description:
        "Com nossas massagens, você pode experimentar uma melhoria significativa na flexibilidade muscular, o que é fundamental para a saúde a longo prazo.",
      modalities: getModalities([
        "moxabustao",
        "massagem-com-moxabustao",
        "massagem-aromatica",
      ]),
    },
    {
      title: "Alívio de Dores Crônicas",
      description:
        "Adeus, dores persistentes! Nossas massagens são um tratamento eficaz para dores crônicas, proporcionando alívio e conforto.",
      modalities: getModalities([
        "massagem-bioenergetica",
        "candle-massage",
        "reiki",
        "alinhamento-de-chakras",
      ]),
    },
    {
      title: "Melhora na Circulação Sanguínea",
      description:
        "A massagem estimula a circulação, garantindo que o corpo receba os nutrientes necessários para funcionar no seu melhor.",
      modalities: getModalities([
        "shiatsu",
        "massagem-desportiva",
        "tui-na",
      ]),
    },
  ],
  section3: [
    {
      title: "Aumento da Autoestima",
      description:
        "Ao cuidar de si mesmo com massagens regulares, você não apenas melhora sua saúde, mas também eleva sua autoestima.",
      modalities: getModalities([
        "drenagem-linfatica-corporal",
        "massagem-relaxante",
        "massagem-modeladora",
      ]),
    },
    {
      title: "Alívio de Tensões Musculares",
      description:
        "Adeus, tensões! Nossas massagens terapêuticas podem relaxar músculos tensos e doloridos.",
      modalities: getModalities([
        "liberacao-miofascial",
        "massagem-holistica",
        "massagem-facial",
      ]),
    },
    {
      title: "Alegria e Relaxamento",
      description:
        'A massagem libera endorfinas, os "hormônios da felicidade", trazendo alegria e relaxamento para sua vida.',
      modalities: getModalities([
        "drenagem-linfatica-completa",
        "drenagem-linfatica-facial",
        "drenagem-linfatica-com-bandagem",
      ]),
    },
  ],
  section4: [
    {
      title: "Renovação da Energia Vital",
      description:
        "Nossas massagens renovam sua energia vital, ajudando você a se sentir revigorado e inspirado.",
      modalities: getModalities([
        "massagem-para-bruxismo",
        "acupressao-cranial",
        "auriculoterapia",
      ]),
    },
    {
      title: "Mente Sã, Corpo Saudável",
      description:
        "A massoterapia não beneficia apenas o corpo, mas também a mente, ajudando a manter um equilíbrio saudável.",
      modalities: getModalities([
        "bandagem-taping",
        "bandagem-pos-operatorio",
        "shantala",
      ]),
    },
    {
      title: "Investimento na sua Saúde",
      description:
        "Investir em massagens é investir em sua saúde e qualidade de vida. Sinta a diferença que faz na sua vida!",
      modalities: getModalities([
        "esfoliacao-corporal-com-argila",
        "massagem-gestacional",
        "escalda-pes",
      ]),
    },
  ],
};
