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
    id: "reflexologia-podal-e-quirodal",
    name: "Reflexologia Podal e Quirodal",
    prices: [
      { time: "40 min", price: "R$ 110" },
      { time: "1h", price: "R$ 140" },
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
        "Desacelere a mente e dissolva a sobrecarga do dia com toques suaves de relaxamento.",
      modalities: getModalities([
        "massagem-anti-stress",
        "massagem-com-pedras-quentes",
        "massagem-holistica",
        "massagem-relaxante",
        "escalda-pes",
        "massagem-facial",
      ]),
    },
    {
      title: "Descubra a Energia Renovada",
      description:
        "Reative sua vitalidade física e recupere o ânimo com terapias revigorantes.",
      modalities: getModalities([
        "massagem-com-pedras-quentes",
        "reflexologia-quirodal",
        "bambuterapia",
        "massagem-com-pindas-aromaticas",
        "massagem-ayurvedica",
        "reiki",
        "alinhamento-de-chakras",
        "massagem-bioenergetica",
      ]),
    },
    {
      title: "Melhora na Qualidade do Sono",
      description:
        "Prepare corpo e mente para noites profundas, tranquilas e verdadeiramente reparadoras.",
      modalities: getModalities([
        "massagem-relaxante",
        "candle-massage",
        "massagem-aromatica",
        "massagem-holistica",
        "auriculoterapia",
        "escalda-pes",
        "reflexologia-podal",
        "massagem-facial",
      ]),
    },
  ],
  section2: [
    {
      title: "Equilíbrio Físico e Mental",
      description:
        "Harmonize suas emoções e o bem-estar do corpo com cuidado integrativo completo.",
      modalities: getModalities([
        "thai-massagem",
        "auriculoterapia",
        "massagem-terapeutica",
        "reflexologia-podal-e-quirodal",
        "acupressao-cranial",
        "reiki",
        "moxabustao",
        "ventosaterapia",
        "atendimento-nutricional",
      ]),
    },
    {
      title: "Flexibilidade Melhorada",
      description:
        "Solte a rigidez articular, ganhe mobilidade e sinta o corpo mais livre e alongado.",
      modalities: getModalities([
        "thai-massagem",
        "shiatsu",
        "tui-na",
        "massagem-terapeutica",
        "massagem-ayurvedica",
        "massagem-desportiva",
        "ventosaterapia",
        "liberacao-miofascial",
      ]),
    },
    {
      title: "Alívio de Dores Crônicas",
      description:
        "Protocolos terapêuticos focados em aliviar desconfortos persistentes e restaurar seu conforto.",
      modalities: getModalities([
        "massagem-terapeutica",
        "shiatsu",
        "massagem-para-bruxismo",
        "moxabustao",
        "bambuterapia",
        "auriculoterapia",
      ]),
    },
    {
      title: "Melhora da Circulação Sanguínea",
      description:
        "Estimule o fluxo sanguíneo e linfático para reduzir inchaços e sensação de peso.",
      modalities: getModalities([
        "drenagem-linfatica-completa",
        "massagem-terapeutica",
        "massagem-com-pindas-aromaticas",
        "escalda-pes",
        "shiatsu",
        "tui-na",
        "drenagem-linfatica-com-bandagem",
      ]),
    },
  ],
  section3: [
    {
      title: "Aumento da Autoestima",
      description:
        "Realce seu contorno corporal, revitalize a pele e celebre o cuidado com você.",
      modalities: getModalities([
        "drenagem-linfatica-completa",
        "drenagem-linfatica-corporal",
        "drenagem-linfatica-facial",
        "massagem-modeladora",
        "esfoliacao-corporal-com-argila",
        "bambuterapia",
        "atendimento-nutricional",
      ]),
    },
    {
      title: "Alívio de Tensões Musculares",
      description:
        "Dissolva nós acumulados no pescoço, ombros e costas com liberação profunda.",
      modalities: getModalities([
        "liberacao-miofascial",
        "shiatsu",
        "massagem-terapeutica",
        "massagem-para-bruxismo",
        "ventosaterapia",
      ]),
    },
    {
      title: "Alegria e Relaxamento",
      description:
        "Acolhimento sensorial e leveza emocional para cada fase especial da sua vida.",
      modalities: getModalities([
        "alinhamento-de-chakras",
        "massagem-bioenergetica",
        "massagem-aromatica",
        "reiki",
        "massagem-relaxante",
        "massagem-gestacional",
        "shantala",
      ]),
    },
  ],
  section4: [
    {
      title: "Renovação da Energia Vital",
      description:
        "Desbloqueie seu fluxo energético com técnicas milenares de equilíbrio profundo.",
      modalities: getModalities([
        "auriculoterapia",
        "shiatsu",
        "tui-na",
        "massagem-ayurvedica",
        "massagem-com-pindas-aromaticas",
        "thai-massagem",
        "reflexologia-podal-e-quirodal",
        "reiki",
        "alinhamento-de-chakras",
      ]),
    },
    {
      title: "Mente Sã e Corpo Saudável",
      description:
        "Integre hábitos saudáveis, clareza mental e terapias corporais em um só cuidado.",
      modalities: getModalities([
        "atendimento-nutricional",
        "massagem-holistica",
        "acupressao-cranial",
        "massagem-gestacional",
        "shantala",
        "massagem-anti-stress",
        "massagem-facial",
      ]),
    },
    {
      title: "Investimento em Saúde",
      description:
        "Prevenção contínua e acompanhamento personalizado para sua longevidade e bem-estar.",
      modalities: getModalities([
        "atendimento-nutricional",
        "massagem-gestacional",
        "drenagem-linfatica-completa",
        "drenagem-linfatica-corporal",
        "drenagem-linfatica-facial",
        "massagem-desportiva",
        "shantala",
        "auriculoterapia",
        "reflexologia-podal-e-quirodal",
        "massagem-terapeutica",
      ]),
    },
    {
      title: "Pós-operatório",
      description:
        "Recuperação segura, redução de edemas e cuidado especializado no seu pós-cirúrgico.",
      modalities: getModalities([
        "drenagem-linfatica-com-bandagem",
        "drenagem-linfatica-completa",
        "atendimento-nutricional",
        "auriculoterapia",
      ]),
    },
  ],
};
