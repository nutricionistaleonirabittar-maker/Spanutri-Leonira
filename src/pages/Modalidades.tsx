import { useEffect, useRef, useState } from "react";
import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  Info,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  Sprout,
  Trash2,
  X,
} from "lucide-react";
import {
  MODALIDADE_SECTIONS,
  MODALIDADES_POR_ID,
  Modality,
} from "../data/modalidades";
import { formatCurrencyBRL, parsePriceValue } from "../data/recomendacoes";
import ModalityTitle from "../components/ModalityTitle";
import { CARD_SHIFTS, CardShift, useShift } from "../context/ShiftContext";

const WHATSAPP_NUMBER = "5511993719720";

interface SavedSelectionItem {
  key: string;
  modalityId: string;
  modalityName: string;
  categoryTitle: string;
  time: string;
  priceLabel: string;
  priceValue: number;
}

function buildSavedSelectionWhatsAppUrl(params: {
  selections: SavedSelectionItem[];
  shift: CardShift | null;
  fallbackCategory?: string;
}) {
  const { selections, shift, fallbackCategory } = params;

  if (selections.length === 0) {
    const generalLines = [
      fallbackCategory
        ? `Olá Leonira! Estava vendo a categoria "${fallbackCategory}" no site e gostaria de mais informações para agendar um horário.`
        : "Olá Leonira! Estava vendo as modalidades no site e gostaria de mais informações para agendar um horário.",
    ];
    if (shift) {
      generalLines.push(`• Turno preferido: ${shift}`);
    }
    generalLines.push("Poderia me informar a disponibilidade de horários?");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      generalLines.join("\n")
    )}`;
  }

  const totalValue = selections.reduce((sum, item) => sum + item.priceValue, 0);
  const lines = [
    "Olá Leonira! Gostaria de verificar a disponibilidade de horário para as seguintes modalidades escolhidas no site:",
    ...selections.map(
      (item) =>
        `• ${item.modalityName} (${item.time} — ${item.priceLabel}) [${item.categoryTitle}]`
    ),
    `• Valor Total: R$ ${formatCurrencyBRL(totalValue)}`,
  ];

  if (shift) {
    lines.push(`• Turno preferido: ${shift}`);
  }

  lines.push("Poderia confirmar a disponibilidade de horário para mim?");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

interface FlipModalityCardProps {
  key?: string | number;
  title: string;
  description: string;
  modalities: Modality[];
  bgColor?: string;
  savedSelections: SavedSelectionItem[];
  onToggleOption: (item: SavedSelectionItem) => void;
  selectedShift: CardShift | null;
  onSelectShift: (shift: CardShift) => void;
}

const FlipModalityCard = ({
  title,
  description,
  modalities,
  bgColor = "bg-white",
  savedSelections,
  onToggleOption,
  selectedShift,
  onSelectShift,
}: FlipModalityCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showEmptyWarning, setShowEmptyWarning] = useState(false);
  const [showShiftWarning, setShowShiftWarning] = useState(false);

  const savedSelectionLookup = new Map(
    savedSelections.map((item, index) => [item.key, { item, index }])
  );

  useEffect(() => {
    if (selectedShift) {
      setShowShiftWarning(false);
    }
  }, [selectedShift]);

  const whatsappUrl = buildSavedSelectionWhatsAppUrl({
    selections: savedSelections,
    shift: selectedShift,
    fallbackCategory: title,
  });

  const generalInquiryUrl = buildSavedSelectionWhatsAppUrl({
    selections: [],
    shift: selectedShift,
    fallbackCategory: title,
  });

  return (
    <div className="group [perspective:1000px] h-[540px]">
      <div
        className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] cursor-default md:group-hover:[transform:rotateY(180deg)] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <div
          onClick={() => setIsFlipped(true)}
          className={`absolute inset-0 w-full h-full ${bgColor} rounded-[40px] px-6 py-9 shadow-sm border border-brand-ink/5 flex flex-col justify-between items-center text-center [backface-visibility:hidden] z-20 cursor-pointer`}
        >
          {/* Topo: Ícone em altura fixa */}
          <div className="h-20 w-20 bg-[#83957a] rounded-full flex items-center justify-center shadow-md border-4 border-white/20 group-hover:scale-110 transition-transform duration-500 shrink-0">
            <Sprout size={32} className="text-white" />
          </div>

          {/* Centro: Título com altura reservada para até 2 linhas + Copy de no máximo 2 linhas */}
          <div className="w-full flex flex-col items-center justify-center my-auto py-3">
            <div className="min-h-[4.25rem] flex items-center justify-center mb-3 px-1">
              <h3 className="text-[24px] xl:text-[26px] font-serif text-[#83957a] leading-[1.2] tracking-tight drop-shadow-sm font-medium text-balance">
                {title}
              </h3>
            </div>

            <p className="text-[11.5px] xl:text-[12.5px] text-brand-ink/70 leading-[1.45] italic max-w-[300px] mx-auto min-h-[3.25rem]">
              {description}
            </p>
          </div>

          {/* Base: Botão sempre alinhado na mesma altura */}
          <div className="shrink-0 pt-2 flex flex-col items-center">
            <div className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/60 border border-brand-ink/5 shadow-sm text-brand-ink/60 text-[10px] uppercase tracking-[0.18em] font-bold group/info hover:bg-white hover:text-[#83957a] transition-all">
              <span>CONHECER OS SERVIÇOS</span>
              <div className="w-6 h-6 rounded-full bg-[#83957a]/10 flex items-center justify-center group-hover/info:bg-[#83957a]/20 transition-colors">
                <ArrowRight
                  size={12}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          onClick={() => setIsFlipped(false)}
          className="absolute inset-0 w-full h-full bg-white rounded-[40px] p-6 xl:p-7 shadow-xl border border-brand-ink/5 flex flex-col [transform:rotateY(180deg)] [backface-visibility:hidden] z-10 cursor-pointer"
        >
          <div
            className="mb-1.5 flex items-start justify-between gap-2 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-base sm:text-[17px] font-serif font-semibold text-[#5e7156] leading-snug">
              Escolha a técnica do seu interesse.
            </h4>
            <button
              type="button"
              onClick={() => setIsFlipped(false)}
              aria-label="Voltar para a frente do card"
              className="w-9 h-9 bg-brand-bg/50 hover:bg-brand-bg rounded-xl flex items-center justify-center text-[#83957a] transition-colors shrink-0 cursor-pointer"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          <p
            onClick={(e) => e.stopPropagation()}
            className="text-[11px] text-brand-ink/70 leading-snug mb-3 shrink-0"
          >
            Sua escolha será salva, escolha outras técnicas se desejar.
          </p>

          <div
            className="space-y-3 flex-grow overflow-y-auto pr-2 custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {modalities.map((m) => (
              <div
                key={m.id}
                className="pb-2.5 border-b border-brand-ink/10 last:border-0 last:pb-0"
              >
                <h5 className="font-serif text-[15px] text-brand-ink leading-snug mb-1.5">
                  <ModalityTitle name={m.name} />
                </h5>

                <div className="space-y-1.5">
                  {m.prices.map((p, j) => {
                    const optionKey = `${m.id}::${j}`;
                    const savedEntry = savedSelectionLookup.get(optionKey);
                    const isChecked = Boolean(savedEntry);
                    const isSelectedHere = Boolean(
                      savedEntry && savedEntry.item.categoryTitle === title
                    );
                    const isSelectedInOtherCard = Boolean(
                      savedEntry && savedEntry.item.categoryTitle !== title
                    );
                    return (
                      <button
                        key={optionKey}
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        title={
                          isSelectedInOtherCard
                            ? `Escolha ${savedEntry!.index + 1} — já selecionada. Clique para remover.`
                            : undefined
                        }
                        onClick={() => {
                          setShowEmptyWarning(false);
                          onToggleOption({
                            key: optionKey,
                            modalityId: m.id,
                            modalityName: m.name,
                            categoryTitle: title,
                            time: p.time,
                            priceLabel: p.price,
                            priceValue: parsePriceValue(p.price),
                          });
                        }}
                        className={`w-full flex flex-col gap-0.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                          isSelectedHere
                            ? "bg-[#83957a]/12 border-[#83957a]/55 text-brand-ink"
                            : isSelectedInOtherCard
                            ? "bg-brand-bg/30 border-brand-ink/10 text-brand-ink/45 hover:border-brand-ink/25 hover:text-brand-ink/60"
                            : "bg-brand-bg/35 border-transparent hover:border-[#83957a]/35 text-brand-ink/75"
                        }`}
                      >
                        <span className="w-full flex justify-between items-center gap-2">
                          <span className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-3.5 h-3.5 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                                isSelectedHere
                                  ? "border-[#83957a] bg-white"
                                  : isSelectedInOtherCard
                                  ? "border-brand-ink/25 bg-brand-bg/40"
                                  : "border-brand-ink/35 bg-white"
                              }`}
                            >
                              {isChecked && (
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    isSelectedInOtherCard
                                      ? "bg-brand-ink/35"
                                      : "bg-[#83957a]"
                                  }`}
                                />
                              )}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock
                                size={10}
                                className={`shrink-0 ${
                                  isSelectedInOtherCard
                                    ? "text-brand-ink/35"
                                    : "text-[#83957a]"
                                }`}
                              />
                              <span>{p.time}</span>
                            </span>
                          </span>
                          <span
                            className={`shrink-0 ${
                              isSelectedInOtherCard
                                ? "text-brand-ink/45 font-medium"
                                : "text-[#6b7d63] font-bold"
                            }`}
                          >
                            {p.price}
                          </span>
                        </span>
                        {isSelectedInOtherCard && savedEntry && (
                          <span className="pl-[22px] text-left text-[9.5px] leading-tight text-brand-ink/50 italic font-normal">
                            Escolha {savedEntry.index + 1} — já selecionada
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-3 pt-3 border-t border-brand-ink/10 shrink-0 space-y-2.5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Seletores de turno */}
            <div
              className={`rounded-xl transition-all ${
                showShiftWarning && !selectedShift
                  ? "p-2 bg-[#C8A581]/15 ring-1 ring-[#C8A581]"
                  : ""
              }`}
            >
              <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-brand-ink/55 mb-1.5">
                Turno preferido
              </span>
              <div
                role="radiogroup"
                aria-label="Turno preferido"
                className="grid grid-cols-3 gap-1.5"
              >
                {CARD_SHIFTS.map((shift) => {
                  const active = selectedShift === shift;
                  return (
                    <button
                      key={shift}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setShowShiftWarning(false);
                        onSelectShift(shift);
                      }}
                      className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[#83957a]/12 border-[#83957a] text-brand-ink"
                          : "bg-brand-bg/30 border-brand-ink/10 text-brand-ink/70 hover:border-[#83957a]/50"
                      }`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? "border-[#83957a] bg-white"
                            : "border-brand-ink/35 bg-white"
                        }`}
                      >
                        {active && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#83957a]" />
                        )}
                      </span>
                      <span>{shift}</span>
                    </button>
                  );
                })}
              </div>
              {showShiftWarning && !selectedShift && (
                <p className="text-[10.5px] leading-snug text-[#8b5e34] font-semibold mt-1.5">
                  Escolha um turno (Manhã, Tarde ou Noite) para confirmar.
                </p>
              )}
            </div>

            {showEmptyWarning && savedSelections.length === 0 && (
              <p className="text-[11px] leading-snug text-[#8b5e34] bg-[#C8A581]/15 border border-[#C8A581]/40 rounded-xl px-3 py-1.5">
                Marque ao menos uma modalidade acima ou{" "}
                {selectedShift ? (
                  <a
                    href={generalInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold hover:text-brand-ink"
                  >
                    envie uma consulta geral
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowShiftWarning(true)}
                    className="underline font-bold hover:text-brand-ink cursor-pointer"
                  >
                    envie uma consulta geral
                  </button>
                )}
                .
              </p>
            )}

            {savedSelections.length > 0 && selectedShift ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#83957a] text-white w-full py-2.5 rounded-2xl font-bold hover:bg-[#6b7a63] transition-all shadow-md group/btn text-sm"
              >
                <MessageCircle size={15} />
                <span>Agendar agora</span>
                <ArrowRight
                  size={15}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (savedSelections.length === 0) {
                    setShowEmptyWarning(true);
                  }
                  if (!selectedShift) {
                    setShowShiftWarning(true);
                  }
                }}
                className="flex items-center justify-center gap-2 bg-[#83957a] text-white w-full py-2.5 rounded-2xl font-bold hover:bg-[#6b7a63] transition-all shadow-md group/btn text-sm cursor-pointer"
              >
                <MessageCircle size={15} />
                <span>Agendar agora</span>
                <ArrowRight
                  size={15}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Modalidades() {
  const { section1, section2, section3, section4 } = MODALIDADE_SECTIONS;
  const atendimentoNutricional = MODALIDADES_POR_ID["atendimento-nutricional"];

  const [savedSelections, setSavedSelections] = useState<SavedSelectionItem[]>(
    []
  );
  const { selectedShift, selectShift } = useShift();
  const [isCounterModalOpen, setIsCounterModalOpen] = useState(false);
  const [showModalShiftWarning, setShowModalShiftWarning] = useState(false);
  const modalShiftRef = useRef<HTMLDivElement>(null);
  const modalScrollRef = useRef<HTMLDivElement>(null);

  const handleToggleOption = (item: SavedSelectionItem) => {
    setSavedSelections((prev) => {
      const exists = prev.some((existing) => existing.key === item.key);
      if (exists) {
        return prev.filter((existing) => existing.key !== item.key);
      }
      return [...prev, item];
    });
  };

  const handleRemoveSelection = (key: string) => {
    setSavedSelections((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSelectShift = (shift: CardShift) => {
    selectShift(shift);
    setShowModalShiftWarning(false);
  };

  const handleOpenCounterModal = () => {
    setShowModalShiftWarning(false);
    setIsCounterModalOpen(true);
  };

  useEffect(() => {
    if (!isCounterModalOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCounterModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCounterModalOpen]);

  const totalSavedValue = savedSelections.reduce(
    (sum, item) => sum + item.priceValue,
    0
  );

  const consolidatedWhatsAppUrl = buildSavedSelectionWhatsAppUrl({
    selections: savedSelections,
    shift: selectedShift,
  });

  return (
    <>
      <SEO
        title="Modalidades"
        description="Explore nossas modalidades de massoterapia, nutrição funcional e programas de wellness personalizados no Spanutri Leonira Bittar."
      />

      <section className="pt-32 pb-12 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-primary mb-4">
            Modalidades
          </h1>
          <div className="h-1 w-20 bg-brand-secondary mx-auto mb-12" />
        </div>
      </section>

      {/* Section 1: Light Greenish */}
      <section className="py-20 bg-[#8BA68D]/40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {section1.map((item, i) => (
              <FlipModalityCard
                key={i}
                title={item.title}
                description={item.description}
                modalities={item.modalities}
                bgColor="bg-[#EAE8E0]"
                savedSelections={savedSelections}
                onToggleOption={handleToggleOption}
                selectedShift={selectedShift}
                onSelectShift={handleSelectShift}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Light Grayish */}
      <section className="py-20 bg-[#D9D7CE]/40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {section2.map((item, i) => (
              <FlipModalityCard
                key={i}
                title={item.title}
                description={item.description}
                modalities={item.modalities}
                bgColor="bg-[#F5F1E8]"
                savedSelections={savedSelections}
                onToggleOption={handleToggleOption}
                selectedShift={selectedShift}
                onSelectShift={handleSelectShift}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Darker Greenish */}
      <section className="py-20 bg-[#A6B29C]/40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {section3.map((item, i) => (
              <FlipModalityCard
                key={i}
                title={item.title}
                description={item.description}
                modalities={item.modalities}
                bgColor="bg-[#EAE8E0]"
                savedSelections={savedSelections}
                onToggleOption={handleToggleOption}
                selectedShift={selectedShift}
                onSelectShift={handleSelectShift}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Dark Green */}
      <section className="py-20 bg-[#8BA68D]/60 overflow-x-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {section4.map((item, i) => (
              <FlipModalityCard
                key={i}
                title={item.title}
                description={item.description}
                modalities={item.modalities}
                bgColor="bg-[#EAE8E0]"
                savedSelections={savedSelections}
                onToggleOption={handleToggleOption}
                selectedShift={selectedShift}
                onSelectShift={handleSelectShift}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Nutrition Section */}
      <section className="py-24 bg-[#F5F1E8]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img
                src="https://lh3.googleusercontent.com/d/1Fe9gY6dIgcahltag1X75sHVxBHoxn_uc"
                alt="Atendimento Nutricional"
                className="rounded-3xl shadow-xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-serif text-brand-ink mb-8">
                Atendimento Nutricional
              </h2>
              <div className="space-y-6 text-brand-ink/80 leading-relaxed text-lg">
                <p>
                  Você merece uma abordagem nutricional única e holística,
                  adaptada às suas necessidades individuais.
                </p>
                <p>
                  Aqui no <span className="font-bold">Spanutri Leonira Bittar</span>,
                  estamos comprometidos em cuidar de todos os aspectos da sua
                  saúde: física, mental, emocional e até mesmo astral.
                </p>
                <p>
                  Imagine alcançar um estado de{" "}
                  <span className="font-bold">bem-estar completo</span>, onde
                  todos os caminhos do seu corpo se unam para melhorar a sua saúde
                  de maneira significativa.
                </p>
                <p>
                  Nossa abordagem inclui{" "}
                  <span className="font-bold">
                    avaliações clínicas, exames laboratoriais, análises da sua
                    rotina alimentar e de vida.
                  </span>{" "}
                  Você receberá{" "}
                  <span className="font-bold">
                    orientações de comportamento alimentar, planos alimentares sob
                    medida e, quando necessário, prescrições de suplementação
                  </span>{" "}
                  para otimizar a sua saúde.
                </p>
              </div>
              {atendimentoNutricional && (
                <div className="mt-8 space-y-2 max-w-xs">
                  {atendimentoNutricional.prices.map((p, j) => (
                    <div
                      key={j}
                      className="flex justify-between items-center bg-white/80 px-4 py-2.5 rounded-lg text-xs font-bold border border-brand-ink/5"
                    >
                      <div className="flex items-center gap-2 text-brand-ink/60">
                        <Clock size={14} />
                        <span>{p.time}</span>
                      </div>
                      <span className="text-[#83957a]">{p.price}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-10">
                <Link
                  to="/agendar"
                  className="inline-block border border-brand-ink/20 px-12 py-3 rounded-md font-serif text-brand-ink/60 hover:bg-brand-primary hover:text-white transition-all uppercase tracking-widest text-sm"
                >
                  Agendar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Badge discreto de seleção salva (aparece apenas quando houver itens, sem conflitar com "Qual escolher?") */}
      {savedSelections.length > 0 && !isCounterModalOpen && (
        <button
          type="button"
          onClick={handleOpenCounterModal}
          aria-label="Abrir resumo da seleção de modalidades"
          className="fixed bottom-[136px] right-[20px] min-[540px]:bottom-6 min-[540px]:left-6 min-[540px]:right-auto md:bottom-8 md:left-8 z-40 max-w-[calc(100vw-3rem)] bg-white hover:bg-[#F7F3EB] text-brand-ink px-4 py-3 rounded-full shadow-lg hover:shadow-xl border border-[#83957a]/45 flex items-center gap-2.5 transition-all cursor-pointer font-sans"
        >
          <span className="w-6 h-6 rounded-full bg-[#83957a] text-white text-xs font-bold flex items-center justify-center shrink-0">
            {savedSelections.length}
          </span>
          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap truncate">
            Ver seleção{selectedShift ? ` · ${selectedShift}` : ""} ·{" "}
            <strong className="text-[#5e7156]">
              R$ {formatCurrencyBRL(totalSavedValue)}
            </strong>
          </span>
        </button>
      )}

      {/* Pop-up / Modal Contador e Finalização */}
      {isCounterModalOpen && (
        <div
          onClick={() => setIsCounterModalOpen(false)}
          className="fixed inset-0 z-[9999] flex items-stretch justify-stretch p-0 overflow-clip bg-[#F7F3EB] min-[769px]:items-center min-[769px]:justify-center min-[769px]:p-4 min-[769px]:bg-brand-ink/60 min-[769px]:backdrop-blur-sm font-sans"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Resumo das modalidades selecionadas"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full max-h-full rounded-none m-0 min-[769px]:w-full min-[769px]:max-w-xl min-[769px]:h-auto min-[769px]:max-h-[90dvh] min-[769px]:rounded-[32px] min-[769px]:border min-[769px]:border-brand-ink/10 flex flex-col overflow-clip bg-[#F7F3EB] shadow-2xl font-sans"
          >
            {/* Header compacto */}
            <div className="shrink-0 px-4 pt-[max(12px,env(safe-area-inset-top))] pb-3 min-[769px]:px-7 min-[769px]:pt-5 min-[769px]:pb-4 bg-white/95 border-b border-brand-ink/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <ShoppingBag size={18} className="text-[#5e7156] shrink-0" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#5e7156] truncate">
                  Sua Seleção ({savedSelections.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsCounterModalOpen(false)}
                aria-label="Fechar resumo"
                className="w-9 h-9 rounded-full bg-brand-ink/5 hover:bg-brand-ink/10 text-brand-ink/80 hover:text-brand-ink flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Corpo único com rolagem fluida */}
            <div
              ref={modalScrollRef}
              className="flex-1 min-h-0 overflow-y-auto [-webkit-overflow-scrolling:touch] overscroll-contain pt-4 px-4 pb-[calc(24px+env(safe-area-inset-bottom))] min-[769px]:p-7 space-y-5"
            >
              {/* Aviso claro sobre seleção salva e navegação livre */}
              <div className="bg-[#83957a]/12 border border-[#83957a]/35 rounded-2xl p-4 flex items-start gap-3">
                <Info size={18} className="text-[#5e7156] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-brand-ink/90 leading-relaxed">
                  Sua seleção já fica salva automaticamente. Você pode fechar
                  esta janela para continuar explorando e escolher outras
                  modalidades de interesse — inclusive de outras categorias —
                  antes de finalizar no WhatsApp.
                </p>
              </div>

              {savedSelections.length === 0 ? (
                <div className="bg-white rounded-[24px] p-6 border border-brand-ink/10 text-center space-y-4">
                  <p className="text-sm sm:text-base text-brand-ink/80 leading-relaxed">
                    Nenhuma modalidade foi marcada ainda. Volte aos cards e
                    clique nos círculos ao lado da duração desejada para
                    adicionar à sua seleção.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCounterModalOpen(false)}
                    className="inline-flex items-center justify-center gap-2 bg-[#83957a] hover:bg-[#6b7a63] text-white px-6 py-3 rounded-full text-sm font-bold transition-all cursor-pointer shadow-sm"
                  >
                    <span>Explorar modalidades</span>
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    {/* Lista de modalidades salvas */}
                    <div className="bg-white rounded-[24px] p-4 sm:p-5 border border-brand-ink/10 shadow-sm space-y-3">
                      {savedSelections.map((item) => (
                        <div
                          key={item.key}
                          className="flex items-start justify-between gap-3 pb-3 border-b border-brand-ink/10 last:border-0 last:pb-0"
                        >
                          <div className="min-w-0">
                            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-[#5e7156] mb-0.5">
                              {item.categoryTitle}
                            </span>
                            <h4 className="font-serif text-base sm:text-lg font-medium text-brand-ink leading-snug">
                              <ModalityTitle name={item.modalityName} />
                            </h4>
                            <p className="text-xs sm:text-sm text-brand-ink/75 mt-0.5">
                              Duração: <strong>{item.time}</strong> · Valor:{" "}
                              <strong className="text-[#5e7156]">
                                {item.priceLabel}
                              </strong>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveSelection(item.key)}
                            aria-label={`Remover ${item.modalityName}`}
                            className="p-2 rounded-xl text-brand-ink/50 hover:text-[#9c6b43] hover:bg-[#C8A581]/15 transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}

                      <div className="pt-3 border-t border-brand-ink/15 flex items-center justify-between gap-4">
                        <span className="text-sm sm:text-base font-bold text-brand-ink">
                          Valor Total
                        </span>
                        <strong className="text-lg sm:text-xl font-extrabold text-[#5e7156]">
                          R$ {formatCurrencyBRL(totalSavedValue)}
                        </strong>
                      </div>
                    </div>

                    <p className="mt-2.5 px-1 text-[11px] sm:text-xs text-brand-ink/60 leading-relaxed">
                      Pagamentos de pacotes via cartão possuem acréscimo
                      referente às taxas da operadora.
                    </p>
                  </div>

                  {/* Seletores de turno */}
                  <div
                    ref={modalShiftRef}
                    className={`bg-white rounded-[24px] p-4 sm:p-5 shadow-sm border transition-all ${
                      showModalShiftWarning && !selectedShift
                        ? "border-[#C8A581] ring-1 ring-[#C8A581] bg-[#C8A581]/10"
                        : "border-brand-ink/10"
                    }`}
                  >
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-brand-ink/65 mb-2.5">
                      Turno preferido
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Turno preferido no resumo"
                      className="grid grid-cols-3 gap-2"
                    >
                      {CARD_SHIFTS.map((shift) => {
                        const active = selectedShift === shift;
                        return (
                          <button
                            key={shift}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => handleSelectShift(shift)}
                            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                              active
                                ? "bg-[#83957a]/12 border-[#83957a] text-brand-ink"
                                : "bg-brand-bg/35 border-brand-ink/15 text-brand-ink/75 hover:border-[#83957a]/55"
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                active
                                  ? "border-[#83957a] bg-white"
                                  : "border-brand-ink/35 bg-white"
                              }`}
                            >
                              {active && (
                                <span className="w-2 h-2 rounded-full bg-[#83957a]" />
                              )}
                            </span>
                            <span>{shift}</span>
                          </button>
                        );
                      })}
                    </div>
                    {showModalShiftWarning && !selectedShift && (
                      <p className="text-xs sm:text-sm text-[#8b5e34] font-semibold mt-2.5">
                        Escolha um turno (Manhã, Tarde ou Noite) para confirmar.
                      </p>
                    )}
                  </div>

                  {/* Ações finais direto no fluxo */}
                  <div className="flex flex-col gap-2.5 pt-1">
                    {selectedShift ? (
                      <a
                        href={consolidatedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2.5 bg-[#7c8e74] hover:bg-[#6a7b63] text-white py-3.5 px-6 rounded-full font-bold text-sm sm:text-base transition-all shadow-md text-center"
                      >
                        <MessageCircle size={18} className="shrink-0" />
                        <span>Finalizar no WhatsApp</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setShowModalShiftWarning(true);
                          const container = modalScrollRef.current;
                          const target = modalShiftRef.current;
                          if (container && target) {
                            const cRect = container.getBoundingClientRect();
                            const tRect = target.getBoundingClientRect();
                            if (tRect.top < cRect.top + 12) {
                              container.scrollBy({
                                top: tRect.top - (cRect.top + 12),
                                behavior: "smooth",
                              });
                            } else if (tRect.bottom > cRect.bottom - 12) {
                              container.scrollBy({
                                top: tRect.bottom - (cRect.bottom - 12),
                                behavior: "smooth",
                              });
                            }
                          }
                        }}
                        className="w-full flex items-center justify-center gap-2.5 bg-[#7c8e74] hover:bg-[#6a7b63] text-white py-3.5 px-6 rounded-full font-bold text-sm sm:text-base transition-all shadow-md text-center cursor-pointer"
                      >
                        <MessageCircle size={18} className="shrink-0" />
                        <span>Finalizar no WhatsApp</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsCounterModalOpen(false)}
                      className="w-full py-2.5 px-5 rounded-full text-xs sm:text-sm font-semibold text-brand-ink/75 hover:text-brand-ink hover:bg-white/70 transition-colors cursor-pointer"
                    >
                      Continuar escolhendo modalidades
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
