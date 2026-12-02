import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  X,
  ArrowRight,
  ArrowLeft,
  Check,
  ShieldAlert,
  MessageCircle,
  Clock,
  Gift,
  ChevronDown,
} from "lucide-react";
import ModalityTitle from "./ModalityTitle";
import { Modality } from "../data/modalidades";
import {
  PILLAR_OPTIONS,
  DETAIL_OPTIONS,
  OUTCOME_OPTIONS,
  SHIFT_OPTIONS,
  THEMATIC_GROUPS,
  PillarId,
  DetailId,
  OutcomeId,
  ShiftOption,
  recommendSessionPlan,
  getModalityDescription,
  parsePriceValue,
  formatCurrencyBRL,
} from "../data/recomendacoes";
import { useShift } from "../context/ShiftContext";

type FunnelScreen =
  | "step1"
  | "step2"
  | "step3"
  | "step4"
  | "safety"
  | "results"
  | "checkout";

const WHATSAPP_NUMBER = "5511993719720";

interface AddedModalityState {
  modality: Modality;
  priceIdx: number | null;
}

function buildConsolidatedWhatsAppUrl(params: {
  primaryName: string;
  primaryDuration: string;
  primaryPriceLabel: string;
  primaryShift: ShiftOption;
  addedModality: AddedModalityState | null;
  isFirstTime: boolean;
  finalTotal: number;
  hasOtherComplaints: boolean;
}) {
  const {
    primaryName,
    primaryDuration,
    primaryPriceLabel,
    primaryShift,
    addedModality,
    isFirstTime,
    finalTotal,
    hasOtherComplaints,
  } = params;

  const lines: string[] = [
    "Olá Leonira! Fiz a avaliação no site e gostaria de agendar:",
    `• Sessão Principal: ${primaryName} — ${primaryDuration} (${primaryPriceLabel}) | Turno: ${primaryShift}`,
  ];

  if (addedModality) {
    const opt =
      addedModality.priceIdx !== null
        ? addedModality.modality.prices[addedModality.priceIdx] ??
          addedModality.modality.prices[0]
        : addedModality.modality.prices[0];
    lines.push(
      `• Modalidade Adicionada: ${addedModality.modality.name} — ${opt.time} (${opt.price})`
    );
  }

  lines.push(
    `• Bônus Primeira Vez (10%): ${isFirstTime ? "Aplicado" : "Não aplicado"}`
  );
  lines.push(`• Valor Total: R$ ${formatCurrencyBRL(finalTotal)}`);

  if (hasOtherComplaints) {
    lines.push(
      "• Observação: Gostaria de orientação personalizada da Leonira para outras queixas/combinações"
    );
  }

  lines.push("Poderia verificar a disponibilidade para mim?");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

function buildSafetyWhatsAppUrl() {
  const message =
    "Olá Leonira! Fiz a avaliação no site e informei que possuo uma condição de saúde ou situação especial que merece atenção prévia. Gostaria de conversar para receber sua orientação sobre a sessão mais segura para o meu caso.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function PreAtendimentoFunil() {
  const [isOpen, setIsOpen] = useState(false);
  const [screen, setScreen] = useState<FunnelScreen>("step1");
  const [selectedPillar, setSelectedPillar] = useState<PillarId | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<DetailId | null>(null);
  const [selectedOutcome, setSelectedOutcome] = useState<OutcomeId | null>(
    null
  );
  const [stepWarning, setStepWarning] = useState<string | null>(null);

  // Results state: 1 primary (rotatable inside same category) + 1 optional additional modality
  const [recommendationIndex, setRecommendationIndex] = useState<number>(0);
  const [primaryPriceIdx, setPrimaryPriceIdx] = useState<number | null>(null);
  const {
    selectedShiftOption: primaryShift,
    selectShiftOption: setPrimaryShift,
  } = useShift();
  const [showPrimaryShiftWarning, setShowPrimaryShiftWarning] = useState(false);

  const [showGroupsList, setShowGroupsList] = useState(false);
  const [expandedGroupTitle, setExpandedGroupTitle] = useState<string | null>(
    null
  );
  const [addedModality, setAddedModality] = useState<AddedModalityState | null>(
    null
  );

  // Checkout state
  const [isFirstTime, setIsFirstTime] = useState(false);
  const [isDiscountApplied, setIsDiscountApplied] = useState(false);
  const [hasOtherComplaints, setHasOtherComplaints] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const step1NextRef = useRef<HTMLDivElement>(null);
  const step2NextRef = useRef<HTMLDivElement>(null);
  const step3NextRef = useRef<HTMLDivElement>(null);
  const primaryDurationSectionRef = useRef<HTMLDivElement>(null);
  const primaryShiftSectionRef = useRef<HTMLDivElement>(null);
  const addedModalityCardRef = useRef<HTMLDivElement>(null);
  const resultsConfirmRef = useRef<HTMLDivElement>(null);
  const firstTimeCheckboxRef = useRef<HTMLLabelElement>(null);
  const checkoutConfirmRef = useRef<HTMLDivElement>(null);

  const smoothScrollToTarget = (el: HTMLElement | null) => {
    const container = scrollContainerRef.current;
    if (!el || !container) return;
    window.setTimeout(() => {
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      const padding = 16;

      if (eRect.bottom > cRect.bottom - padding) {
        container.scrollBy({
          top: eRect.bottom - (cRect.bottom - padding),
          behavior: "smooth",
        });
      } else if (eRect.top < cRect.top + padding) {
        container.scrollBy({
          top: eRect.top - (cRect.top + padding),
          behavior: "smooth",
        });
      }
    }, 70);
  };

  const smoothScrollSectionTopToView = (el: HTMLElement | null) => {
    const container = scrollContainerRef.current;
    if (!el || !container) return;
    window.setTimeout(() => {
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      const delta = eRect.top - (cRect.top + 12);
      if (Math.abs(delta) > 8) {
        container.scrollBy({
          top: delta,
          behavior: "smooth",
        });
      }
    }, 80);
  };

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [screen, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        resetFunnelState();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selectPillar = (id: PillarId) => {
    setStepWarning(null);
    setSelectedPillar((prev) => {
      if (prev !== id) {
        setSelectedDetail(null);
      }
      return id;
    });
    smoothScrollToTarget(step1NextRef.current);
  };

  const isNutritionFlow = selectedDetail === "acompanhamento-nutricional";

  const jumpToNutritionResults = () => {
    setStepWarning(null);
    setRecommendationIndex(0);
    setPrimaryPriceIdx(null);
    setShowPrimaryShiftWarning(false);
    setShowGroupsList(false);
    setExpandedGroupTitle(null);
    setAddedModality(null);
    setScreen("results");
  };

  const selectDetail = (id: DetailId) => {
    setStepWarning(null);
    setSelectedDetail(id);
    if (id === "acompanhamento-nutricional") {
      jumpToNutritionResults();
      return;
    }
    smoothScrollToTarget(step2NextRef.current);
  };

  const selectOutcome = (id: OutcomeId) => {
    setStepWarning(null);
    setSelectedOutcome(id);
    smoothScrollToTarget(step3NextRef.current);
  };

  const handleNextFromStep1 = () => {
    if (!selectedPillar) {
      setStepWarning("Selecione uma opção para continuar.");
      return;
    }
    setStepWarning(null);
    setScreen("step2");
  };

  const handleNextFromStep2 = () => {
    if (!selectedDetail) {
      setStepWarning("Selecione uma opção para continuar.");
      return;
    }
    if (selectedDetail === "acompanhamento-nutricional") {
      jumpToNutritionResults();
      return;
    }
    setStepWarning(null);
    setScreen("step3");
  };

  const handleNextFromStep3 = () => {
    if (!selectedOutcome) {
      setStepWarning("Selecione uma sensação desejada para continuar.");
      return;
    }
    setStepWarning(null);
    setScreen("step4");
  };

  const handleGoToResults = () => {
    setRecommendationIndex(0);
    setPrimaryPriceIdx(null);
    setShowPrimaryShiftWarning(false);
    setShowGroupsList(false);
    setExpandedGroupTitle(null);
    setAddedModality(null);
    setScreen("results");
  };

  const resetFunnelState = () => {
    setSelectedPillar(null);
    setSelectedDetail(null);
    setSelectedOutcome(null);
    setRecommendationIndex(0);
    setPrimaryPriceIdx(null);
    setShowPrimaryShiftWarning(false);
    setShowGroupsList(false);
    setExpandedGroupTitle(null);
    setAddedModality(null);
    setIsFirstTime(false);
    setIsDiscountApplied(false);
    setHasOtherComplaints(false);
    setStepWarning(null);
    setScreen("step1");
  };

  const closeAndResetModal = () => {
    resetFunnelState();
    setIsOpen(false);
  };

  const handleConfirmAndReset = () => {
    // Allow the browser to follow the <a target="_blank"> WhatsApp link before resetting and closing
    window.setTimeout(() => {
      closeAndResetModal();
    }, 150);
  };

  const visibleDetailOptions = useMemo(
    () =>
      selectedPillar
        ? DETAIL_OPTIONS.filter((opt) => opt.pillar === selectedPillar)
        : [],
    [selectedPillar]
  );

  const sessionPlan = useMemo(
    () =>
      recommendSessionPlan(selectedPillar, selectedDetail, selectedOutcome),
    [selectedPillar, selectedDetail, selectedOutcome]
  );

  const categoryRecommendations = sessionPlan.recommendations;
  const safeRecommendationIndex =
    categoryRecommendations.length > 0
      ? recommendationIndex % categoryRecommendations.length
      : 0;
  const activeRecommendation =
    categoryRecommendations[safeRecommendationIndex] ?? sessionPlan.primary;
  const primaryModality = activeRecommendation.modality;
  const safePrimaryPriceIdx =
    primaryPriceIdx !== null && primaryPriceIdx < primaryModality.prices.length
      ? primaryPriceIdx
      : null;
  const chosenPrimaryPrice =
    safePrimaryPriceIdx !== null
      ? primaryModality.prices[safePrimaryPriceIdx]
      : null;

  const handleSelectPrimaryIndication = () => {
    if (safeRecommendationIndex === 0) return;
    const primaryItem = categoryRecommendations[0];
    if (!primaryItem) return;
    setRecommendationIndex(0);
    setPrimaryPriceIdx(null);
    if (addedModality?.modality.id === primaryItem.modality.id) {
      setAddedModality(null);
    }
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectOtherOption = () => {
    if (categoryRecommendations.length <= 1) return;
    const nextIdx =
      safeRecommendationIndex === 0
        ? 1
        : safeRecommendationIndex + 1 < categoryRecommendations.length
        ? safeRecommendationIndex + 1
        : 1;
    const nextModality = categoryRecommendations[nextIdx].modality;
    setRecommendationIndex(nextIdx);
    setPrimaryPriceIdx(null);
    if (addedModality?.modality.id === nextModality.id) {
      setAddedModality(null);
    }
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Single-selection (anti-mercado): choosing a modality collapses the group list immediately
  const handleSelectAdditionalModality = (mod: Modality) => {
    if (mod.id === primaryModality.id) return;
    setAddedModality({ modality: mod, priceIdx: null });
    setShowGroupsList(false);
    setExpandedGroupTitle(null);
    smoothScrollToTarget(addedModalityCardRef.current);
  };

  const handleChangeAdditionalPrice = (priceIdx: number) => {
    setAddedModality((prev) => (prev ? { ...prev, priceIdx } : null));
    smoothScrollToTarget(resultsConfirmRef.current);
  };

  const handleChangeAdditionalModality = () => {
    setShowGroupsList(true);
    setExpandedGroupTitle(null);
    smoothScrollSectionTopToView(addedModalityCardRef.current);
  };

  const handleRemoveAdditionalModality = () => {
    setAddedModality(null);
    setShowGroupsList(false);
    setExpandedGroupTitle(null);
  };

  const addedOption =
    addedModality && addedModality.priceIdx !== null
      ? addedModality.modality.prices[addedModality.priceIdx] ?? null
      : null;

  const isPrimaryComplete =
    chosenPrimaryPrice !== null && primaryShift !== null;
  const isAddedComplete = !addedModality || addedOption !== null;
  const canProceedToCheckout = isPrimaryComplete && isAddedComplete;

  const handleProceedToCheckout = () => {
    if (!canProceedToCheckout) {
      if (!primaryShift) {
        setShowPrimaryShiftWarning(true);
        smoothScrollSectionTopToView(primaryShiftSectionRef.current);
      }
      return;
    }
    setShowPrimaryShiftWarning(false);
    setScreen("checkout");
  };

  const primaryPriceValue = chosenPrimaryPrice
    ? parsePriceValue(chosenPrimaryPrice.price)
    : 0;
  const addedPriceValue = addedOption ? parsePriceValue(addedOption.price) : 0;

  const subtotal = primaryPriceValue + addedPriceValue;
  const discountAmount = isDiscountApplied ? subtotal * 0.1 : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyDiscount = () => {
    setIsDiscountApplied(true);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stepNumber =
    screen === "step1"
      ? 1
      : screen === "step2"
      ? 2
      : screen === "step3"
      ? 3
      : screen === "step4"
      ? 4
      : null;

  return (
    <>
      {/* Botão Flutuante (Gatilho) */}
      <motion.button
        type="button"
        onClick={() => {
          resetFunnelState();
          setIsOpen(true);
        }}
        aria-label="Abrir guia interativo Qual escolher?"
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 bg-[#7c8e74] hover:bg-[#6a7b63] text-white px-5 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2.5 cursor-pointer border border-white/20 font-sans"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.97 }}
      >
        <Sparkles size={18} className="shrink-0" />
        <span className="text-sm font-medium tracking-wide">Qual escolher?</span>
      </motion.button>

      {/* Modal Pop-up */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAndResetModal}
            className="modal-overlay fixed inset-0 z-[9999] flex items-stretch justify-stretch p-0 overflow-clip bg-[#F7F3EB] min-[769px]:items-center min-[769px]:justify-center min-[769px]:p-4 min-[769px]:bg-brand-ink/60 min-[769px]:backdrop-blur-sm font-sans"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Guia de escolha de sessão"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-container relative w-full h-full max-h-full rounded-none m-0 min-[769px]:w-full min-[769px]:max-w-2xl min-[769px]:h-auto min-[769px]:max-h-[90dvh] min-[769px]:rounded-[32px] min-[769px]:border min-[769px]:border-brand-ink/10 flex flex-col overflow-clip bg-[#F7F3EB] shadow-2xl font-sans"
            >
              {/* Header do Modal (compacto no topo) */}
              <div className="shrink-0 px-4 pt-[max(10px,env(safe-area-inset-top))] pb-2.5 min-[769px]:px-8 min-[769px]:pt-5 min-[769px]:pb-4 bg-white/95 border-b border-brand-ink/10">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    {stepNumber ? (
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#5e7156]">
                        Etapa {stepNumber} de 4
                      </span>
                    ) : screen === "results" ? (
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#5e7156]">
                        {isNutritionFlow
                          ? "Consulta Nutricional"
                          : "Recomendação Personalizada"}
                      </span>
                    ) : screen === "checkout" ? (
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#5e7156]">
                        Revisão e Confirmação
                      </span>
                    ) : (
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9c6b43]">
                        Avaliação Prévia
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={closeAndResetModal}
                    aria-label="Fechar"
                    className="w-9 h-9 rounded-full bg-brand-ink/5 hover:bg-brand-ink/10 text-brand-ink/80 hover:text-brand-ink flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>

                {stepNumber && (
                  <div className="w-full h-1.5 bg-brand-ink/10 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-[#7c8e74] rounded-full transition-all duration-300"
                      style={{ width: `${(stepNumber / 4) * 100}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Corpo com rolagem fluida única (sem barra inferior sobrepondo a visão) */}
              <div
                ref={scrollContainerRef}
                className="flex-1 min-h-0 overflow-y-auto [-webkit-overflow-scrolling:touch] overscroll-contain pt-4 px-4 pb-[calc(24px+env(safe-area-inset-bottom))] min-[769px]:p-8 font-sans"
              >
                {/* ETAPA 1 */}
                {screen === "step1" && (
                  <div>
                    <h2 className="font-sans text-[20px] sm:text-[22px] md:text-[26px] font-bold text-brand-ink mb-1.5 md:mb-2 leading-snug">
                      O que você quer tratar hoje?
                    </h2>
                    <p className="text-sm md:text-base text-brand-ink/80 mb-4 md:mb-6">
                      Selecione a opção que mais representa o seu momento.
                    </p>

                    <div
                      role="radiogroup"
                      aria-label="O que você quer tratar hoje?"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                    >
                      {PILLAR_OPTIONS.map((opt) => {
                        const selected = selectedPillar === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => selectPillar(opt.id)}
                            className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                              selected
                                ? "bg-white border-[#7c8e74] ring-1 ring-[#7c8e74] shadow-sm"
                                : "bg-white/85 border-brand-ink/15 hover:border-[#7c8e74]/60"
                            }`}
                          >
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                selected
                                  ? "border-[#7c8e74] bg-white"
                                  : "border-brand-ink/35 bg-white"
                              }`}
                            >
                              {selected && (
                                <span className="w-2.5 h-2.5 rounded-full bg-[#7c8e74]" />
                              )}
                            </span>
                            <div>
                              <span className="block text-sm font-bold tracking-wide text-[#5e7156] mb-1">
                                {opt.label}
                              </span>
                              <span className="block text-sm text-brand-ink/85 leading-relaxed">
                                {opt.description}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {stepWarning && (
                      <p className="text-sm text-[#9c6b43] font-semibold mt-4">
                        {stepWarning}
                      </p>
                    )}

                    <div ref={step1NextRef} className="mt-5 md:mt-7 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextFromStep1}
                        className="inline-flex items-center gap-2 bg-[#7c8e74] hover:bg-[#6a7b63] text-white px-6 py-3 md:px-7 md:py-3.5 rounded-full text-sm md:text-base font-bold transition-all shadow-sm cursor-pointer"
                      >
                        <span>Próximo</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ETAPA 2 */}
                {screen === "step2" && (
                  <div>
                    <h2 className="font-sans text-[20px] sm:text-[22px] md:text-[26px] font-bold text-brand-ink mb-1.5 md:mb-2 leading-snug">
                      Conte mais sobre o que você precisa:
                    </h2>
                    <p className="text-sm md:text-base text-brand-ink/80 mb-4 md:mb-6">
                      Selecione a opção que mais representa o seu momento.
                    </p>

                    <div
                      role="radiogroup"
                      aria-label="Conte mais sobre o que você precisa"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {visibleDetailOptions.map((opt) => {
                        const selected = selectedDetail === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => selectDetail(opt.id)}
                            className={`text-left px-4 py-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                              selected
                                ? "bg-white border-[#7c8e74] ring-1 ring-[#7c8e74] shadow-sm text-brand-ink font-semibold"
                                : "bg-white/85 border-brand-ink/15 hover:border-[#7c8e74]/60 text-brand-ink/90"
                            }`}
                          >
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                selected
                                  ? "border-[#7c8e74] bg-white"
                                  : "border-brand-ink/35 bg-white"
                              }`}
                            >
                              {selected && (
                                <span className="w-2.5 h-2.5 rounded-full bg-[#7c8e74]" />
                              )}
                            </span>
                            <div>
                              <span className="block text-sm md:text-[15px] leading-snug">
                                {opt.label}
                              </span>
                              {opt.description && (
                                <span className="block text-xs md:text-[13px] text-brand-ink/70 leading-relaxed mt-1 font-normal">
                                  {opt.description}
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {stepWarning && (
                      <p className="text-sm text-[#9c6b43] font-semibold mt-4">
                        {stepWarning}
                      </p>
                    )}

                    <div ref={step2NextRef} className="mt-5 md:mt-7 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setStepWarning(null);
                          setScreen("step1");
                        }}
                        className="inline-flex items-center gap-1.5 text-sm md:text-base font-semibold text-brand-ink/75 hover:text-brand-ink transition-colors cursor-pointer py-1.5"
                      >
                        <ArrowLeft size={16} />
                        <span>Voltar</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextFromStep2}
                        className="inline-flex items-center gap-2 bg-[#7c8e74] hover:bg-[#6a7b63] text-white px-6 py-3 md:px-7 md:py-3.5 rounded-full text-sm md:text-base font-bold transition-all shadow-sm cursor-pointer"
                      >
                        <span>Próximo</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ETAPA 3 */}
                {screen === "step3" && (
                  <div>
                    <h2 className="font-sans text-[20px] sm:text-[22px] md:text-[26px] font-bold text-brand-ink mb-1.5 md:mb-2 leading-snug">
                      O que você gostaria de sentir depois da sessão?
                    </h2>
                    <p className="text-sm md:text-base text-brand-ink/80 mb-4 md:mb-6">
                      Selecione a opção que mais representa o seu momento.
                    </p>

                    <div
                      role="radiogroup"
                      aria-label="O que você gostaria de sentir depois da sessão?"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {OUTCOME_OPTIONS.map((opt) => {
                        const selected = selectedOutcome === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => selectOutcome(opt.id)}
                            className={`text-left px-4 py-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                              selected
                                ? "bg-white border-[#7c8e74] ring-1 ring-[#7c8e74] shadow-sm text-brand-ink font-semibold"
                                : "bg-white/85 border-brand-ink/15 hover:border-[#7c8e74]/60 text-brand-ink/90"
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                selected
                                  ? "border-[#7c8e74] bg-white"
                                  : "border-brand-ink/35 bg-white"
                              }`}
                            >
                              {selected && (
                                <span className="w-2.5 h-2.5 rounded-full bg-[#7c8e74]" />
                              )}
                            </span>
                            <span className="text-sm md:text-[15px]">
                              {opt.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {stepWarning && (
                      <p className="text-sm text-[#9c6b43] font-semibold mt-4">
                        {stepWarning}
                      </p>
                    )}

                    <div ref={step3NextRef} className="mt-5 md:mt-7 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setStepWarning(null);
                          setScreen("step2");
                        }}
                        className="inline-flex items-center gap-1.5 text-sm md:text-base font-semibold text-brand-ink/75 hover:text-brand-ink transition-colors cursor-pointer py-1.5"
                      >
                        <ArrowLeft size={16} />
                        <span>Voltar</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextFromStep3}
                        className="inline-flex items-center gap-2 bg-[#7c8e74] hover:bg-[#6a7b63] text-white px-6 py-3 md:px-7 md:py-3.5 rounded-full text-sm md:text-base font-bold transition-all shadow-sm cursor-pointer"
                      >
                        <span>Próximo</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ETAPA 4 */}
                {screen === "step4" && (
                  <div>
                    <h2 className="font-sans text-[22px] md:text-[26px] font-bold text-brand-ink mb-3 leading-snug">
                      Existe alguma condição de saúde ou situação especial que a
                      profissional deveria saber?
                    </h2>
                    <p className="text-sm md:text-base text-brand-ink/85 leading-relaxed mb-6">
                      Por exemplo: pós-operatório recente, gestação com
                      orientações médicas, febre, processos inflamatórios agudos
                      ou restrições de saúde específicas.
                    </p>

                    <div className="space-y-3.5">
                      <button
                        type="button"
                        onClick={handleGoToResults}
                        className="w-full text-left p-5 rounded-2xl bg-white border border-brand-ink/15 hover:border-[#7c8e74] hover:shadow-sm transition-all cursor-pointer flex items-center justify-between gap-4 group"
                      >
                        <div>
                          <span className="block font-bold text-base text-[#5e7156] mb-0.5">
                            Não
                          </span>
                          <span className="block text-sm md:text-[15px] text-brand-ink/85">
                            Não tenho restrições nem condições especiais
                          </span>
                        </div>
                        <ArrowRight
                          size={18}
                          className="text-[#5e7156] shrink-0 group-hover:translate-x-1 transition-transform"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setScreen("safety")}
                        className="w-full text-left p-5 rounded-2xl bg-white border border-brand-ink/15 hover:border-[#C8A581] hover:shadow-sm transition-all cursor-pointer flex items-center justify-between gap-4 group"
                      >
                        <div>
                          <span className="block font-bold text-base text-brand-ink mb-0.5">
                            Sim
                          </span>
                          <span className="block text-sm md:text-[15px] text-brand-ink/85">
                            Possuo alguma condição e gostaria de avaliação prévia
                          </span>
                        </div>
                        <ArrowRight
                          size={18}
                          className="text-brand-ink/65 shrink-0 group-hover:translate-x-1 transition-transform"
                        />
                      </button>
                    </div>

                    <div className="mt-6 flex items-center justify-start">
                      <button
                        type="button"
                        onClick={() => setScreen("step3")}
                        className="inline-flex items-center gap-1.5 text-sm md:text-base font-semibold text-brand-ink/75 hover:text-brand-ink transition-colors cursor-pointer py-1.5"
                      >
                        <ArrowLeft size={16} />
                        <span>Voltar</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* TELA DE SEGURANÇA */}
                {screen === "safety" && (
                  <div className="text-center max-w-lg mx-auto py-2 sm:py-4">
                    <div className="w-16 h-16 rounded-full bg-[#C8A581]/20 text-[#9c6b43] flex items-center justify-center mx-auto mb-5">
                      <ShieldAlert size={32} />
                    </div>

                    <h2 className="font-sans text-[22px] md:text-[26px] font-bold text-brand-ink mb-3.5 leading-snug">
                      Para sua segurança, precisamos entender melhor o seu caso
                    </h2>

                    <p className="text-base text-brand-ink/90 leading-relaxed mb-7">
                      Cada organismo tem seu tempo e suas particularidades. Antes
                      de indicar qualquer técnica, a Leonira faz questão de
                      conversar com você para avaliar seu histórico com cuidado e
                      garantir um atendimento seguro, acolhedor e realmente
                      adequado às suas necessidades.
                    </p>

                    <div className="flex flex-col items-center gap-4">
                      <a
                        href={buildSafetyWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#7c8e74] hover:bg-[#6a7b63] text-white px-7 py-3.5 rounded-full font-bold text-base transition-all shadow-md"
                      >
                        <MessageCircle size={18} />
                        <span>Falar com a profissional pelo WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setScreen("step4")}
                        className="inline-flex items-center gap-1.5 text-sm md:text-base font-semibold text-brand-ink/75 hover:text-brand-ink transition-colors cursor-pointer py-1.5"
                      >
                        <ArrowLeft size={16} />
                        <span>Voltar</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* TELA DE RESULTADOS (1 INDICAÇÃO PRINCIPAL / CONSULTA NUTRICIONAL) */}
                {screen === "results" && (
                  <div>
                    <div className="mb-4 md:mb-5">
                      <h2 className="font-sans text-[20px] sm:text-[22px] md:text-[26px] font-bold text-brand-ink mb-1.5 leading-snug">
                        {isNutritionFlow
                          ? "Agendamento da Consulta Nutricional"
                          : "Sugestão personalizada para o seu momento"}
                      </h2>
                      <p className="text-sm md:text-base text-brand-ink/85 leading-relaxed">
                        {isNutritionFlow
                          ? "Confira o valor da sua consulta, escolha o turno preferido e avance para o resumo."
                          : "Escolha a duração e o turno da sua sessão principal ou adicione uma nova modalidade abaixo."}
                      </p>
                    </div>

                    {/* 1. SUGESTÃO PRINCIPAL / CONSULTA NUTRICIONAL */}
                    <div className="bg-white rounded-[20px] md:rounded-[24px] p-4 sm:p-5 md:p-6 shadow-sm border-2 border-[#7c8e74]">
                      {isNutritionFlow ? (
                        <div className="mb-3">
                          <span className="inline-block text-[11px] uppercase tracking-[0.16em] font-bold text-white bg-[#7c8e74] px-3 py-1 rounded-full shrink-0">
                            CONSULTA NUTRICIONAL
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-start gap-2.5 mb-3.5">
                          <p className="text-xs sm:text-[13px] font-semibold text-brand-ink/80 leading-snug">
                            Confirme a indicação abaixo ou clique em Outra Opção
                            para ver outra sugestão:
                          </p>

                          {categoryRecommendations.length > 1 && (
                            <div
                              role="tablist"
                              aria-label="Alternar sugestão principal"
                              className="inline-flex items-center p-1 rounded-full bg-[#F7F3EB] border border-brand-ink/15 gap-1"
                            >
                              <button
                                type="button"
                                role="tab"
                                aria-selected={safeRecommendationIndex === 0}
                                onClick={handleSelectPrimaryIndication}
                                className={`px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.12em] font-bold transition-all cursor-pointer ${
                                  safeRecommendationIndex === 0
                                    ? "bg-[#7c8e74] text-white shadow-xs"
                                    : "text-[#5e7156] hover:bg-white/80"
                                }`}
                              >
                                INDICAÇÃO
                              </button>
                              <button
                                type="button"
                                role="tab"
                                aria-selected={safeRecommendationIndex > 0}
                                onClick={handleSelectOtherOption}
                                className={`px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.12em] font-bold transition-all cursor-pointer ${
                                  safeRecommendationIndex > 0
                                    ? "bg-[#7c8e74] text-white shadow-xs"
                                    : "text-[#5e7156] hover:bg-white/80"
                                }`}
                              >
                                OUTRA OPÇÃO
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      <h3 className="font-sans text-[19px] sm:text-[20px] md:text-[22px] font-bold text-brand-ink leading-snug mb-1.5 md:mb-2">
                        <ModalityTitle name={primaryModality.name} />
                      </h3>

                      <p className="text-sm md:text-[15px] text-brand-ink/85 leading-relaxed mb-4 md:mb-5">
                        {activeRecommendation.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Duração e Valor */}
                        <div
                          ref={primaryDurationSectionRef}
                          className="scroll-mb-4"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-brand-ink/75 mb-2.5 flex items-center gap-1.5">
                            <Clock size={14} className="text-[#5e7156]" />
                            Duração e Valor
                          </p>
                          <div className="space-y-2.5">
                            {primaryModality.prices.map((opt, idx) => {
                              const isSelected = safePrimaryPriceIdx === idx;
                              return (
                                <label
                                  key={`${primaryModality.id}-price-${idx}`}
                                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm md:text-base cursor-pointer transition-all ${
                                    isSelected
                                      ? "border-[#7c8e74] bg-[#7c8e74]/10 text-brand-ink font-semibold"
                                      : "border-brand-ink/15 bg-white text-brand-ink/85 hover:border-[#7c8e74]/60"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`primary-price-${primaryModality.id}`}
                                    checked={isSelected}
                                    onChange={() => {
                                      setPrimaryPriceIdx(idx);
                                      smoothScrollToTarget(
                                        primaryShift
                                          ? resultsConfirmRef.current
                                          : primaryShiftSectionRef.current
                                      );
                                    }}
                                    className="sr-only"
                                  />
                                  <span
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                      isSelected
                                        ? "border-[#7c8e74]"
                                        : "border-brand-ink/35"
                                    }`}
                                  >
                                    {isSelected && (
                                      <span className="w-2.5 h-2.5 rounded-full bg-[#7c8e74]" />
                                    )}
                                  </span>
                                  <span className="flex-1 flex items-center justify-between gap-2">
                                    <span>{opt.time}</span>
                                    <span className="font-bold text-[#5e7156]">
                                      {opt.price}
                                    </span>
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>

                        {/* Turno Preferido */}
                        <div
                          ref={primaryShiftSectionRef}
                          className="scroll-mb-4"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-brand-ink/75 mb-2.5">
                            Turno Preferido
                          </p>
                          <div
                            className={`space-y-2.5 rounded-2xl transition-all ${
                              showPrimaryShiftWarning
                                ? "p-2.5 bg-[#C8A581]/15 ring-1 ring-[#C8A581]"
                                : ""
                            }`}
                          >
                            {SHIFT_OPTIONS.map((shift) => {
                              const isSelected = primaryShift === shift;
                              return (
                                <label
                                  key={`primary-shift-${shift}`}
                                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm md:text-base cursor-pointer transition-all ${
                                    isSelected
                                      ? "border-[#7c8e74] bg-[#7c8e74]/10 text-brand-ink font-semibold"
                                      : "border-brand-ink/15 bg-white text-brand-ink/85 hover:border-[#7c8e74]/60"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="primary-shift"
                                    checked={isSelected}
                                    onChange={() => {
                                      setPrimaryShift(shift);
                                      setShowPrimaryShiftWarning(false);
                                      smoothScrollToTarget(
                                        resultsConfirmRef.current
                                      );
                                    }}
                                    className="sr-only"
                                  />
                                  <span
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                      isSelected
                                        ? "border-[#7c8e74]"
                                        : "border-brand-ink/35"
                                    }`}
                                  >
                                    {isSelected && (
                                      <span className="w-2.5 h-2.5 rounded-full bg-[#7c8e74]" />
                                    )}
                                  </span>
                                  <span className="whitespace-nowrap">{shift}</span>
                                </label>
                              );
                            })}
                          </div>
                          {showPrimaryShiftWarning && (
                            <p className="text-xs text-[#9c6b43] font-bold mt-2.5">
                              Escolha um turno (Manhã, Tarde ou Noite) para confirmar.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 2. MODALIDADE ADICIONADA OU BOTÃO + NOVA MODALIDADE (OCULTO NO FLUXO NUTRICIONAL) */}
                    {!isNutritionFlow && (
                      <div ref={addedModalityCardRef} className="mt-4 md:mt-5">
                      {addedModality && !showGroupsList ? (
                        <div className="bg-white rounded-[24px] p-5 border-2 border-[#7c8e74]/70 shadow-sm">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-bold text-[#5e7156] bg-[#7c8e74]/15 px-3 py-1 rounded-full">
                              <Check size={12} strokeWidth={3} />
                              Modalidade Adicionada
                            </span>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={handleChangeAdditionalModality}
                                className="text-xs md:text-sm font-bold text-[#5e7156] hover:text-brand-ink transition-colors cursor-pointer"
                              >
                                Alterar
                              </button>
                              <button
                                type="button"
                                onClick={handleRemoveAdditionalModality}
                                className="text-xs md:text-sm font-bold text-[#9c6b43] hover:text-brand-ink transition-colors cursor-pointer"
                              >
                                Remover
                              </button>
                            </div>
                          </div>

                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="font-sans text-[18px] md:text-[20px] font-bold text-brand-ink leading-snug">
                                <ModalityTitle
                                  name={addedModality.modality.name}
                                />
                              </h4>
                              <p className="text-sm text-brand-ink/80 leading-relaxed mt-1">
                                {getModalityDescription(
                                  addedModality.modality.id
                                )}
                              </p>
                            </div>
                            {addedOption && (
                              <span className="text-base md:text-lg font-bold text-[#5e7156] shrink-0">
                                {addedOption.price}
                              </span>
                            )}
                          </div>

                          <div className="mt-4">
                            <p className="text-xs font-bold uppercase tracking-wider text-brand-ink/75 mb-2 flex items-center gap-1.5">
                              <Clock size={14} className="text-[#5e7156]" />
                              Duração e Valor
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {addedModality.modality.prices.map((p, idx) => {
                                const isChosenPrice =
                                  addedModality.priceIdx === idx;
                                return (
                                  <label
                                    key={`${addedModality.modality.id}-chosen-${idx}`}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm md:text-base cursor-pointer transition-all ${
                                      isChosenPrice
                                        ? "border-[#7c8e74] bg-[#7c8e74]/10 text-brand-ink font-semibold"
                                        : "border-brand-ink/15 bg-white text-brand-ink/85 hover:border-[#7c8e74]/60"
                                    }`}
                                  >
                                    <input
                                      type="radio"
                                      name={`added-price-${addedModality.modality.id}`}
                                      checked={isChosenPrice}
                                      onChange={() =>
                                        handleChangeAdditionalPrice(idx)
                                      }
                                      className="sr-only"
                                    />
                                    <span
                                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                        isChosenPrice
                                          ? "border-[#7c8e74]"
                                          : "border-brand-ink/35"
                                      }`}
                                    >
                                      {isChosenPrice && (
                                        <span className="w-2.5 h-2.5 rounded-full bg-[#7c8e74]" />
                                      )}
                                    </span>
                                    <span className="flex-1 flex items-center justify-between gap-2">
                                      <span>{p.time}</span>
                                      <span className="font-bold text-[#5e7156]">
                                        {p.price}
                                      </span>
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>

                          <p className="text-xs text-brand-ink/65 mt-3">
                            Acompanha automaticamente o mesmo turno selecionado na
                            sessão principal.
                          </p>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              const next = !showGroupsList;
                              setShowGroupsList(next);
                              if (next) {
                                smoothScrollSectionTopToView(
                                  addedModalityCardRef.current
                                );
                              }
                            }}
                            className="w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white border-2 border-dashed border-[#7c8e74] text-[#5e7156] hover:bg-[#7c8e74]/10 transition-all cursor-pointer font-bold text-sm md:text-base"
                          >
                            <span>+ NOVA MODALIDADE</span>
                            <ChevronDown
                              size={18}
                              className={`transition-transform duration-200 ${
                                showGroupsList ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {/* 3. LISTAGEM POR GRUPOS TEMÁTICOS (13 GRUPOS DO SITE) */}
                          {showGroupsList && (
                            <div className="mt-4 space-y-2.5">
                              <p className="text-xs md:text-sm text-brand-ink/80 leading-relaxed px-1">
                                Selecione um grupo temático abaixo para escolher
                                sua modalidade adicional (herda o mesmo turno da
                                sessão principal).
                              </p>

                              {THEMATIC_GROUPS.map((group) => {
                                const isExpanded =
                                  expandedGroupTitle === group.title;
                                return (
                                  <div
                                    key={group.title}
                                    className="bg-white rounded-2xl border border-brand-ink/15 overflow-hidden"
                                  >
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        const nextTitle = isExpanded
                                          ? null
                                          : group.title;
                                        setExpandedGroupTitle(nextTitle);
                                        if (nextTitle) {
                                          smoothScrollSectionTopToView(
                                            e.currentTarget
                                          );
                                        }
                                      }}
                                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F7F3EB]/60 transition-colors cursor-pointer"
                                    >
                                      <span className="font-sans text-[15px] md:text-base font-bold text-brand-ink">
                                        {group.title}
                                      </span>
                                      <ChevronDown
                                        size={18}
                                        className={`text-[#5e7156] shrink-0 transition-transform duration-200 ${
                                          isExpanded ? "rotate-180" : ""
                                        }`}
                                      />
                                    </button>

                                    {isExpanded && (
                                      <div className="px-4 pb-4 pt-2 space-y-2.5 border-t border-brand-ink/10 bg-[#F7F3EB]/40">
                                        {group.modalities.map((mod) => {
                                          const isPrimary =
                                            mod.id === primaryModality.id;
                                          const isChosen =
                                            addedModality?.modality.id ===
                                            mod.id;

                                          return (
                                            <button
                                              key={`${group.title}-${mod.id}`}
                                              type="button"
                                              disabled={isPrimary}
                                              onClick={() =>
                                                handleSelectAdditionalModality(
                                                  mod
                                                )
                                              }
                                              className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                                                isPrimary
                                                  ? "bg-white/60 border-brand-ink/10 opacity-70 cursor-default"
                                                  : isChosen
                                                  ? "bg-white border-[#7c8e74] ring-1 ring-[#7c8e74] cursor-pointer"
                                                  : "bg-white border-brand-ink/10 hover:border-[#7c8e74] cursor-pointer"
                                              }`}
                                            >
                                              {/* Círculo vazado para seleção */}
                                              <span
                                                className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                                  isPrimary
                                                    ? "border-brand-ink/20 bg-brand-ink/5"
                                                    : isChosen
                                                    ? "border-[#7c8e74]"
                                                    : "border-brand-ink/35 bg-white"
                                                }`}
                                              >
                                                {isChosen && !isPrimary && (
                                                  <span className="w-2.5 h-2.5 rounded-full bg-[#7c8e74]" />
                                                )}
                                              </span>

                                              <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2">
                                                  <h4 className="font-sans text-[15px] md:text-base font-bold text-brand-ink leading-snug">
                                                    <ModalityTitle
                                                      name={mod.name}
                                                    />
                                                  </h4>
                                                  <span className="text-sm font-bold text-[#5e7156] shrink-0">
                                                    {mod.prices[0].price}
                                                  </span>
                                                </div>

                                                <p className="text-xs md:text-sm text-brand-ink/80 leading-relaxed mt-1">
                                                  {getModalityDescription(
                                                    mod.id
                                                  )}
                                                </p>

                                                <p className="text-xs text-brand-ink/70 font-medium mt-1.5">
                                                  {isPrimary ? (
                                                    <span className="text-[#5e7156] font-bold">
                                                      Já selecionada como
                                                      Indicação Principal
                                                    </span>
                                                  ) : (
                                                    mod.prices
                                                      .map(
                                                        (p) =>
                                                          `${p.time} (${p.price})`
                                                      )
                                                      .join(" | ")
                                                  )}
                                                </p>
                                              </div>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </>
                      )}
                      </div>
                    )}

                    {/* Ações ao final da tela de Resultados (sem tarja fixa sobrepondo o conteúdo) */}
                    <div
                      ref={resultsConfirmRef}
                      className="mt-5 pt-4 md:mt-7 md:pt-5 border-t border-brand-ink/10 flex items-center justify-between gap-3 scroll-mb-6"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setScreen(isNutritionFlow ? "step2" : "step4")
                        }
                        className="inline-flex items-center gap-1.5 text-sm md:text-base font-semibold text-brand-ink/75 hover:text-brand-ink transition-colors cursor-pointer py-1.5"
                      >
                        <ArrowLeft size={16} />
                        <span>Voltar</span>
                      </button>

                      <button
                        type="button"
                        disabled={!chosenPrimaryPrice || !isAddedComplete}
                        onClick={handleProceedToCheckout}
                        className={`inline-flex items-center justify-center gap-2 bg-[#7c8e74] hover:bg-[#6a7b63] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#7c8e74] text-white px-6 py-3 md:px-7 md:py-3.5 rounded-full font-bold text-sm md:text-base transition-all shadow-md cursor-pointer ${
                          chosenPrimaryPrice && isAddedComplete && !primaryShift
                            ? "opacity-75"
                            : ""
                        }`}
                      >
                        <span>Confirmar</span>
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </div>
                )}

                {/* ÚLTIMA LÂMINA: REVISÃO, CHECKOUT E ACESSIBILIDADE */}
                {screen === "checkout" && primaryShift && chosenPrimaryPrice && (
                  <div className="font-sans">
                    <h2 className="font-sans text-[22px] md:text-[24px] font-bold text-brand-ink mb-2 leading-snug">
                      Resumo do seu Agendamento
                    </h2>
                    <p className="text-[16px] md:text-[17px] text-brand-ink/90 mb-5 leading-relaxed">
                      Confira os detalhes antes de enviar sua solicitação para a
                      Leonira.
                    </p>

                    {/* Aviso Único de Atendimento Individual */}
                    <div className="bg-[#C8A581]/20 border border-[#C8A581]/60 rounded-2xl p-5 mb-6">
                      <p className="text-[16px] text-brand-ink font-medium leading-relaxed">
                        ⚠️ Nossos atendimentos são exclusivamente individuais e
                        personalizados para uma única pessoa por horário.
                      </p>
                    </div>

                    {/* Bloco de Resumo e Edição */}
                    <div className="bg-white rounded-[24px] p-6 border border-brand-ink/15 shadow-sm mb-6">
                      <div className="flex items-center justify-between gap-4 mb-5 pb-3.5 border-b border-brand-ink/10">
                        <h3 className="font-sans text-[19px] md:text-[20px] font-bold text-brand-ink">
                          Sessão Escolhida
                        </h3>
                        <button
                          type="button"
                          onClick={() => setScreen("results")}
                          className="inline-flex items-center gap-1.5 text-[16px] font-bold text-[#5e7156] hover:text-brand-ink px-3.5 py-2 rounded-xl bg-[#7c8e74]/10 hover:bg-[#7c8e74]/20 transition-colors cursor-pointer"
                        >
                          <span>✎ Editar</span>
                        </button>
                      </div>

                      <div className="space-y-5">
                        {/* Técnica Principal */}
                        <div>
                          <div className="min-w-0">
                            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#5e7156]">
                              Sessão Principal
                            </span>
                            <h4 className="font-sans text-[19px] md:text-[20px] font-bold text-brand-ink leading-snug mt-2">
                              <ModalityTitle name={primaryModality.name} />
                            </h4>
                          </div>
                          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-brand-ink/90 mt-2 leading-relaxed">
                            Duração:{" "}
                            <strong className="text-brand-ink">
                              {chosenPrimaryPrice.time}
                            </strong>
                          </p>
                          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-brand-ink/90 mt-0.5 leading-relaxed whitespace-nowrap">
                            Turno:{" "}
                            <strong className="text-brand-ink">
                              {primaryShift}
                            </strong>
                          </p>
                          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-brand-ink/90 mt-0.5 leading-relaxed flex flex-wrap items-baseline gap-x-1.5">
                            <span>Valor:</span>
                            {isDiscountApplied && (
                              <del className="text-brand-ink/45 line-through font-normal">
                                R$ {formatCurrencyBRL(primaryPriceValue)}
                              </del>
                            )}
                            <strong className="text-[#5e7156]">
                              R${" "}
                              {formatCurrencyBRL(
                                isDiscountApplied
                                  ? primaryPriceValue * 0.9
                                  : primaryPriceValue
                              )}
                            </strong>
                            {isDiscountApplied && (
                              <span className="text-sm font-semibold text-[#5e7156]">
                                (10% de Bônus aplicado)
                              </span>
                            )}
                          </p>
                        </div>

                        {/* Modalidade Adicionada (se houver) */}
                        {addedModality && addedOption && (
                          <div className="pt-5 border-t border-brand-ink/10">
                            <div className="min-w-0">
                              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#5e7156]">
                                Modalidade Adicionada
                              </span>
                              <h4 className="font-sans text-[19px] md:text-[20px] font-bold text-brand-ink leading-snug mt-2">
                                <ModalityTitle
                                  name={addedModality.modality.name}
                                />
                              </h4>
                            </div>
                            <p className="text-[15px] sm:text-[16px] md:text-[17px] text-brand-ink/90 mt-2 leading-relaxed">
                              Duração:{" "}
                              <strong className="text-brand-ink">
                                {addedOption.time}
                              </strong>
                            </p>
                            <p className="text-[15px] sm:text-[16px] md:text-[17px] text-brand-ink/90 mt-0.5 leading-relaxed whitespace-nowrap">
                              Turno:{" "}
                              <strong className="text-brand-ink">
                                {primaryShift}
                              </strong>
                            </p>
                            <p className="text-[15px] sm:text-[16px] md:text-[17px] text-brand-ink/90 mt-0.5 leading-relaxed flex flex-wrap items-baseline gap-x-1.5">
                              <span>Valor:</span>
                              {isDiscountApplied && (
                                <del className="text-brand-ink/45 line-through font-normal">
                                  R$ {formatCurrencyBRL(addedPriceValue)}
                                </del>
                              )}
                              <strong className="text-[#5e7156]">
                                R${" "}
                                {formatCurrencyBRL(
                                  isDiscountApplied
                                    ? addedPriceValue * 0.9
                                    : addedPriceValue
                                )}
                              </strong>
                              {isDiscountApplied && (
                                <span className="text-sm font-semibold text-[#5e7156]">
                                  (10% de Bônus aplicado)
                                </span>
                              )}
                            </p>
                          </div>
                        )}

                        {/* Valor Total (exibido apenas quando houver 2 ou mais modalidades) */}
                        {addedModality && addedOption && (
                          <div className="pt-5 border-t border-brand-ink/10">
                            <p className="text-[17px] sm:text-[18px] md:text-[19px] font-bold text-brand-ink leading-snug flex flex-wrap items-baseline gap-x-2">
                              <span>Valor Total:</span>
                              {isDiscountApplied && (
                                <del className="text-brand-ink/45 line-through font-normal text-[16px] sm:text-[17px]">
                                  R$ {formatCurrencyBRL(subtotal)}
                                </del>
                              )}
                              <strong className="text-[#5e7156] text-[19px] sm:text-[21px] font-extrabold">
                                R$ {formatCurrencyBRL(finalTotal)}
                              </strong>
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Checkboxes de Apoio */}
                    <label
                      className={`block rounded-2xl p-5 border-2 cursor-pointer transition-all mb-4 ${
                        hasOtherComplaints
                          ? "bg-[#7c8e74]/10 border-[#7c8e74]"
                          : "bg-white border-brand-ink/15 hover:border-[#7c8e74]/60"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <input
                          type="checkbox"
                          checked={hasOtherComplaints}
                          onChange={(e) => {
                            setHasOtherComplaints(e.target.checked);
                            smoothScrollToTarget(firstTimeCheckboxRef.current);
                          }}
                          className="sr-only"
                        />
                        <span
                          className={`mt-1 w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
                            hasOtherComplaints
                              ? "bg-[#7c8e74] border-[#7c8e74] text-white"
                              : "border-brand-ink/40 bg-white"
                          }`}
                        >
                          {hasOtherComplaints && (
                            <Check size={16} strokeWidth={3} />
                          )}
                        </span>
                        <span className="text-[16px] md:text-[17px] font-medium text-brand-ink leading-relaxed">
                          Tenho outras queixas ou gostaria de combinar terapias
                          (Quero orientação personalizada da Leonira)
                        </span>
                      </div>
                    </label>

                    <label
                      ref={firstTimeCheckboxRef}
                      className={`block rounded-2xl p-5 border-2 cursor-pointer transition-all mb-6 ${
                        isFirstTime
                          ? "bg-[#7c8e74]/10 border-[#7c8e74]"
                          : "bg-white border-brand-ink/15 hover:border-[#7c8e74]/60"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <input
                          type="checkbox"
                          checked={isFirstTime}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setIsFirstTime(checked);
                            if (!checked) {
                              setIsDiscountApplied(false);
                            }
                            smoothScrollToTarget(checkoutConfirmRef.current);
                          }}
                          className="sr-only"
                        />
                        <span
                          className={`mt-1 w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
                            isFirstTime
                              ? "bg-[#7c8e74] border-[#7c8e74] text-white"
                              : "border-brand-ink/40 bg-white"
                          }`}
                        >
                          {isFirstTime && <Check size={16} strokeWidth={3} />}
                        </span>
                        <Gift
                          size={19}
                          className="text-[#5e7156] shrink-0 mt-1"
                        />
                        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                          <span className="text-[16px] md:text-[17px] font-bold text-brand-ink leading-snug">
                            É a sua primeira vez no Spanutri com a Leonira?
                          </span>
                          <p className="text-[16px] text-brand-ink/90 leading-relaxed">
                            Ganhe 10% de Bônus de Boas-Vindas, válido
                            exclusivamente para o primeiro atendimento agendado
                            pelo site.
                          </p>
                        </div>
                      </div>
                    </label>

                    {/* Botão Definitivo + Voltar (direto no fluxo, sem tarja inferior) */}
                    <div ref={checkoutConfirmRef} className="flex flex-col gap-3">
                      {isFirstTime && !isDiscountApplied ? (
                        <button
                          type="button"
                          onClick={handleApplyDiscount}
                          className="w-full flex items-center justify-center gap-3 bg-[#5e7156] hover:bg-[#4e5f47] text-white py-4 px-6 rounded-full font-bold text-[16px] md:text-[17px] transition-all shadow-md text-center cursor-pointer"
                        >
                          <Gift size={20} className="shrink-0" />
                          <span>Aplicar Desconto</span>
                        </button>
                      ) : (
                        <a
                          href={buildConsolidatedWhatsAppUrl({
                            primaryName: primaryModality.name,
                            primaryDuration: chosenPrimaryPrice.time,
                            primaryPriceLabel: chosenPrimaryPrice.price,
                            primaryShift,
                            addedModality,
                            isFirstTime: isDiscountApplied,
                            finalTotal,
                            hasOtherComplaints,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleConfirmAndReset}
                          className="w-full flex items-center justify-center gap-3 bg-[#7c8e74] hover:bg-[#6a7b63] text-white py-4 px-6 rounded-full font-bold text-[16px] md:text-[17px] transition-all shadow-md text-center"
                        >
                          <MessageCircle size={20} className="shrink-0" />
                          <span>Confirmar no WhatsApp</span>
                        </a>
                      )}

                      <div className="flex items-center justify-start pt-1">
                        <button
                          type="button"
                          onClick={() => setScreen("results")}
                          className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-brand-ink/80 hover:text-brand-ink transition-colors cursor-pointer py-1"
                        >
                          <ArrowLeft size={16} />
                          <span>Voltar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
