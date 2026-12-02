import { MODALIDADES_POR_ID, Modality } from "./modalidades";

export type PillarId = "alivio" | "tensao" | "dor" | "saude";

export type DetailId =
  // JORNADA 1: STRESS
  | "relaxar-desacelerar"
  | "recuperar-energia"
  | "autocuidado-bem-estar"
  | "equilibrio-energetico"
  // JORNADA 2: TENSÃO MUSCULAR
  | "rigidez-pescoco-ombros"
  | "sobrecarga-mental"
  | "tensao-mandibula-bruxismo"
  | "tensao-generalizada"
  // JORNADA 3: ALÍVIO DE DORES
  | "dores-costas-lombar"
  | "dores-musculares-nos"
  | "recuperacao-esforco-treino"
  | "desconforto-pernas-pes"
  // JORNADA 4: SAÚDE E VITALIDADE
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

/**
 * Mapeamento dos nomes listados nas regras de indicação para os IDs oficiais
 * do cadastro geral de serviços (`MODALIDADES`).
 */
export const TECHNIQUE_ID_BY_NAME: Record<string, string> = {
  "Massagem Terapêutica": "massagem-terapeutica",
  "Massagem Relaxante": "massagem-relaxante",
  "Massagem Anti-stress": "massagem-anti-stress",
  "Massagem Gestacional": "massagem-gestacional",
  "Reflexologia Podal": "reflexologia-podal",
  "Reflexologia Quirodal": "reflexologia-quirodal",
  "Reflexologia Podal e Quirodal": "reflexologia-podal-e-quirodal",
  "Escalda-pés": "escalda-pes",
  "Pedras Quentes": "pedras-quentes",
  "Massagem com Pedras Quentes": "massagem-com-pedras-quentes",
  Ventosaterapia: "ventosaterapia",
  "Massagem com Ventosa": "massagem-com-ventosa",
  Shiatsu: "shiatsu",
  "Liberação Miofascial": "liberacao-miofascial",
  "Massagem Desportiva": "massagem-desportiva",
  "Tui Na": "tui-na",
  "Thai Massagem": "thai-massagem",
  "Massagem Ayurvédica": "massagem-ayurvedica",
  "Massagem com Pindas Aromáticas": "massagem-com-pindas-aromaticas",
  Moxabustão: "moxabustao",
  "Massagem com Moxabustão": "massagem-com-moxabustao",
  Bambuterapia: "bambuterapia",
  "Candle Massage (Massagem com Velas)": "candle-massage",
  "Candle Massage (Massagem com Velas Aromáticas)": "candle-massage",
  "Massagem Aromática": "massagem-aromatica",
  "Massagem Holística": "massagem-holistica",
  "Massagem Bioenergética": "massagem-bioenergetica",
  Auriculoterapia: "auriculoterapia",
  "Acupressão Cranial": "acupressao-cranial",
  Reiki: "reiki",
  "Alinhamento de Chakras com Pêndulo e Cromoterapia": "alinhamento-de-chakras",
  "Alinhamento de Chakras com Cromoterapia e Pêndulo": "alinhamento-de-chakras",
  Shantala: "shantala",
  "Drenagem Linfática Corporal": "drenagem-linfatica-corporal",
  "Drenagem Facial": "drenagem-linfatica-facial",
  "Drenagem Linfática Facial": "drenagem-linfatica-facial",
  "Drenagem Linfática Completa": "drenagem-linfatica-completa",
  "Drenagem Linfática Completa (Corporal + Facial)":
    "drenagem-linfatica-completa",
  "Drenagem com Bandagem": "drenagem-linfatica-com-bandagem",
  "Drenagem Linfática com Bandagem (Taping)": "drenagem-linfatica-com-bandagem",
  "Bandagem (Taping)": "bandagem-taping",
  "Bandagem no Pós-operatório (Taping)": "bandagem-pos-operatorio",
  "Massagem Modeladora": "massagem-modeladora",
  "Massagem Facial": "massagem-facial",
  "Massagem para Bruxismo": "massagem-para-bruxismo",
  "Esfoliação Corporal com Argila": "esfoliacao-corporal-com-argila",
  "Atendimento Nutricional": "atendimento-nutricional",
};

/**
 * Matriz centralizada das jornadas do funil (Etapa 1 + Etapa 2).
 * O motor do funil lê exclusivamente esta estrutura, desvinculado dos cards da vitrine.
 */
export const REGRAS_INDICACAO: Record<
  DetailId,
  {
    label: string;
    techniques: readonly string[];
  }
> = {
  // JORNADA 1: STRESS
  "relaxar-desacelerar": {
    label: "Alívio Imediato do Estresse",
    techniques: [
      "Massagem Anti-stress",
      "Massagem com Pedras Quentes",
      "Massagem Holística",
      "Massagem Relaxante",
      "Escalda-pés",
      "Massagem Facial",
    ],
  },
  "recuperar-energia": {
    label: "Descubra a Energia Renovada",
    techniques: [
      "Massagem com Pedras Quentes",
      "Reflexologia Quirodal",
      "Bambuterapia",
      "Massagem com Pindas Aromáticas",
      "Massagem Ayurvédica",
      "Reiki",
      "Alinhamento de Chakras com Pêndulo e Cromoterapia",
      "Massagem Bioenergética",
    ],
  },
  "autocuidado-bem-estar": {
    label: "Melhora na Qualidade do Sono e Autocuidado",
    techniques: [
      "Massagem Relaxante",
      "Candle Massage (Massagem com Velas)",
      "Massagem Aromática",
      "Massagem Holística",
      "Auriculoterapia",
      "Escalda-pés",
      "Reflexologia Podal",
      "Massagem Facial",
    ],
  },
  "equilibrio-energetico": {
    label: "Renovação da Energia Vital",
    techniques: [
      "Auriculoterapia",
      "Shiatsu",
      "Tui Na",
      "Massagem Ayurvédica",
      "Massagem com Pindas Aromáticas",
      "Thai Massagem",
      "Reflexologia Podal e Quirodal",
      "Reiki",
      "Alinhamento de Chakras com Pêndulo e Cromoterapia",
    ],
  },

  // JORNADA 2: TENSÃO MUSCULAR
  "rigidez-pescoco-ombros": {
    label: "Alívio de Tensões Musculares",
    techniques: [
      "Liberação Miofascial",
      "Shiatsu",
      "Massagem Terapêutica",
      "Ventosaterapia",
    ],
  },
  "sobrecarga-mental": {
    label: "Alívio Imediato do Estresse",
    techniques: [
      "Massagem Anti-stress",
      "Massagem com Pedras Quentes",
      "Massagem Holística",
      "Massagem Relaxante",
      "Escalda-pés",
      "Massagem Facial",
    ],
  },
  "tensao-mandibula-bruxismo": {
    label: "Tensão na Mandíbula e Bruxismo",
    techniques: [
      "Massagem para Bruxismo",
      "Acupressão Cranial",
      "Massagem Facial",
      "Liberação Miofascial",
      "Auriculoterapia",
    ],
  },
  "tensao-generalizada": {
    label: "Tensão Muscular Generalizada",
    techniques: [
      "Massagem Terapêutica",
      "Liberação Miofascial",
      "Shiatsu",
      "Thai Massagem",
      "Ventosaterapia",
    ],
  },

  // JORNADA 3: ALÍVIO DE DORES
  "dores-costas-lombar": {
    label: "Alívio de Dores Crônicas",
    techniques: [
      "Massagem Terapêutica",
      "Shiatsu",
      "Moxabustão",
      "Bambuterapia",
      "Auriculoterapia",
      "Ventosaterapia",
    ],
  },
  "dores-musculares-nos": {
    label: "Alívio de Tensões Musculares e Nódulos",
    techniques: [
      "Liberação Miofascial",
      "Shiatsu",
      "Massagem Terapêutica",
      "Ventosaterapia",
    ],
  },
  "recuperacao-esforco-treino": {
    label: "Flexibilidade e Recuperação Muscular",
    techniques: [
      "Massagem Desportiva",
      "Liberação Miofascial",
      "Thai Massagem",
      "Shiatsu",
      "Tui Na",
      "Massagem Terapêutica",
      "Massagem Ayurvédica",
      "Ventosaterapia",
    ],
  },
  "desconforto-pernas-pes": {
    label: "Alívio para Pernas e Pés",
    techniques: [
      "Reflexologia Podal",
      "Escalda-pés",
      "Drenagem Linfática Completa",
      "Massagem Terapêutica",
      "Massagem com Pindas Aromáticas",
      "Shiatsu",
    ],
  },

  // JORNADA 4: SAÚDE E VITALIDADE
  "acompanhamento-nutricional": {
    label: "Atendimento Nutricional",
    techniques: ["Atendimento Nutricional"],
  },
  "peso-retencao-inchaco": {
    label: "Drenagem e Redução de Inchaço",
    techniques: [
      "Drenagem Linfática Corporal",
      "Drenagem Linfática Completa",
      "Drenagem Facial",
      "Massagem Modeladora",
      "Esfoliação Corporal com Argila",
      "Bambuterapia",
      "Drenagem com Bandagem",
    ],
  },
  "circulacao-sanguinea-linfatica": {
    label: "Melhora da Circulação Sanguínea",
    techniques: [
      "Drenagem Linfática Completa",
      "Drenagem Linfática Corporal",
      "Massagem Terapêutica",
      "Massagem com Pindas Aromáticas",
      "Escalda-pés",
      "Shiatsu",
      "Tui Na",
      "Drenagem com Bandagem",
    ],
  },
  "cuidados-gestacao-pos-op": {
    label: "Gestação e Pós-Operatório",
    techniques: [
      "Drenagem com Bandagem",
      "Massagem Gestacional",
      "Drenagem Linfática Completa",
      "Drenagem Linfática Corporal",
      "Bandagem no Pós-operatório (Taping)",
      "Shantala",
    ],
  },
};

export const FALLBACK_INDICACAO_BY_PILLAR: Record<
  PillarId,
  { label: string; techniques: readonly string[] }
> = {
  alivio: REGRAS_INDICACAO["relaxar-desacelerar"],
  tensao: REGRAS_INDICACAO["rigidez-pescoco-ombros"],
  dor: REGRAS_INDICACAO["dores-costas-lombar"],
  saude: REGRAS_INDICACAO["circulacao-sanguinea-linfatica"],
};

export function resolveTechniqueModality(techniqueName: string): Modality | null {
  const id = TECHNIQUE_ID_BY_NAME[techniqueName];
  if (!id) return null;
  return MODALIDADES_POR_ID[id] ?? null;
}

/**
 * Prioridade refinada dentro da lista selecionada quando o usuário escolhe
 * uma sensação desejada na Etapa 3. Apenas técnicas da lista original podem
 * ser reordenadas (nunca adiciona itens fora da lista da jornada).
 */
export const OUTCOME_PRIORITY_BOOST: Record<OutcomeId, Record<string, number>> = {
  "mais-relaxamento": {
    "massagem-relaxante": 8,
    "candle-massage": 7,
    "massagem-anti-stress": 7,
    "massagem-aromatica": 6,
    "massagem-com-pedras-quentes": 6,
    "massagem-com-pindas-aromaticas": 5,
    "escalda-pes": 4,
    "massagem-gestacional": 6,
  },
  "menos-tensao": {
    "liberacao-miofascial": 8,
    "massagem-para-bruxismo": 8,
    shiatsu: 7,
    "massagem-anti-stress": 7,
    "massagem-terapeutica": 6,
    "acupressao-cranial": 6,
    ventosaterapia: 5,
  },
  "corpo-mais-leve": {
    "drenagem-linfatica-completa": 8,
    "drenagem-linfatica-corporal": 8,
    "drenagem-linfatica-com-bandagem": 7,
    "reflexologia-podal": 6,
    "escalda-pes": 5,
    bambuterapia: 5,
    "massagem-modeladora": 5,
  },
  "mais-energia": {
    "thai-massagem": 8,
    "massagem-ayurvedica": 7,
    "massagem-desportiva": 7,
    "reflexologia-quirodal": 6,
    "tui-na": 6,
    "massagem-com-pedras-quentes": 5,
    reiki: 4,
  },
  "sensacao-recuperacao": {
    "massagem-terapeutica": 8,
    "liberacao-miofascial": 8,
    "massagem-desportiva": 8,
    ventosaterapia: 7,
    "drenagem-linfatica-com-bandagem": 7,
    "bandagem-pos-operatorio": 6,
    moxabustao: 5,
  },
  "bem-estar-equilibrio": {
    "massagem-holistica": 8,
    shiatsu: 7,
    reiki: 7,
    auriculoterapia: 6,
    "alinhamento-de-chakras": 6,
    "reflexologia-podal-e-quirodal": 6,
    "massagem-aromatica": 5,
  },
};
