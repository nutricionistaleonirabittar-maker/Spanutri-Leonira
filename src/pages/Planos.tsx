import { ReactNode, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import SEO from "../components/SEO";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Info,
  Leaf,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { CARD_SHIFTS, CardShift, useShift } from "../context/ShiftContext";
import { parsePriceValue } from "../data/recomendacoes";

const WHATSAPP_NUMBER = "5511993719720";

interface PackageOption {
  duration: string;
  sessions: string;
  price: string;
}

interface PackageItem {
  category: string;
  subtitle?: string;
  icon: ReactNode;
  options: PackageOption[];
}

interface SelectedPackageOption {
  id: string;
  packageName: string;
  sessions: string;
  duration: string;
  price: string;
  optionLabel: string;
}

function getPackageFullName(pkg: Pick<PackageItem, "category" | "subtitle">) {
  return pkg.subtitle ? `${pkg.category} (${pkg.subtitle})` : pkg.category;
}

function buildPackageWhatsAppUrl(params: {
  packageName: string;
  optionLabel: string;
  shift?: CardShift | null;
}) {
  const { packageName, optionLabel, shift } = params;
  const lines = [
    "Olá, Leonira! Tudo bem? Gostaria de agendar um pacote:",
    `• Plano/Pacote: ${packageName}`,
    `• Opção escolhida: ${optionLabel}`,
  ];

  if (shift) {
    lines.push(`• Turno preferido: ${shift}`);
  }

  lines.push("Poderia confirmar a disponibilidade de horário para mim?");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

interface ShiftSelectorRowProps {
  selectedShift: CardShift | null;
  onSelectShift: (shift: CardShift) => void;
  showWarning: boolean;
  ariaLabel: string;
  compact?: boolean;
}

function ShiftSelectorRow({
  selectedShift,
  onSelectShift,
  showWarning,
  ariaLabel,
  compact = false,
}: ShiftSelectorRowProps) {
  return (
    <div
      className={`rounded-xl transition-all ${
        showWarning && !selectedShift
          ? "p-2 bg-[#C8A581]/15 ring-1 ring-[#C8A581]"
          : ""
      }`}
    >
      <span
        className={`block font-bold uppercase tracking-[0.14em] text-brand-ink/55 mb-1.5 ${
          compact ? "text-[9px]" : "text-[10px]"
        }`}
      >
        Turno preferido
      </span>
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        className={`grid grid-cols-3 ${compact ? "gap-1.5" : "gap-2"}`}
      >
        {CARD_SHIFTS.map((shift) => {
          const active = selectedShift === shift;
          return (
            <button
              key={shift}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelectShift(shift)}
              className={`flex items-center justify-center gap-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
                compact
                  ? "py-1.5 px-2 text-[11px]"
                  : "py-2 px-2.5 text-xs"
              } ${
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
      {showWarning && !selectedShift && (
        <p className="text-[10.5px] leading-snug text-[#8b5e34] font-semibold mt-1.5">
          Escolha um turno (Manhã, Tarde ou Noite) para confirmar.
        </p>
      )}
    </div>
  );
}

interface PlanoCardProps {
  pkg: PackageItem;
  index: number;
  cardsPerStep: number;
  selectedShift: CardShift | null;
  onSelectShift: (shift: CardShift) => void;
  key?: number | string;
}

function FlipPlanoCard({
  pkg,
  index,
  cardsPerStep,
  selectedShift,
  onSelectShift,
}: PlanoCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedOption, setSelectedOption] =
    useState<SelectedPackageOption | null>(null);
  const [showOptionWarning, setShowOptionWarning] = useState(false);
  const [showShiftWarning, setShowShiftWarning] = useState(false);

  const packageFullName = getPackageFullName(pkg);

  useEffect(() => {
    if (selectedShift) {
      setShowShiftWarning(false);
    }
  }, [selectedShift]);

  // Lowest price for the card front
  const displayPrice =
    pkg.options.reduce<PackageOption | null>((lowest, current) => {
      if (!lowest) return current;
      return parsePriceValue(current.price) < parsePriceValue(lowest.price)
        ? current
        : lowest;
    }, null)?.price ?? "";

  const normalizedOptions: SelectedPackageOption[] = pkg.options.map((opt) => ({
    id: `${packageFullName}::${opt.duration}::${opt.sessions}`,
    packageName: packageFullName,
    sessions: opt.sessions,
    duration: opt.duration,
    price: opt.price,
    optionLabel: `${opt.duration} — ${opt.sessions} (${opt.price})`,
  }));

  const handleToggleOption = (item: SelectedPackageOption) => {
    setShowOptionWarning(false);
    const next = selectedOption?.id === item.id ? null : item;
    setSelectedOption(next);
  };

  const whatsappUrl =
    selectedOption && selectedShift
      ? buildPackageWhatsAppUrl({
          packageName: selectedOption.packageName,
          optionLabel: selectedOption.optionLabel,
          shift: selectedShift,
        })
      : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (index % cardsPerStep) * 0.06 }}
      className="group [perspective:1000px] h-[540px]"
    >
      <div
        className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] cursor-default md:group-hover:[transform:rotateY(180deg)] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* FRENTE DO CARD */}
        <div
          onClick={() => setIsFlipped(true)}
          className="absolute inset-0 w-full h-full bg-white rounded-[40px] p-7 sm:p-8 shadow-sm border border-brand-ink/5 flex flex-col items-center justify-center text-center [backface-visibility:hidden] z-20 cursor-pointer"
        >
          <div className="w-20 h-20 bg-brand-bg rounded-3xl flex items-center justify-center mb-6 shrink-0">
            {pkg.icon}
          </div>
          <h3 className="text-2xl sm:text-[26px] xl:text-[28px] font-serif text-[#83957a] leading-tight mb-2 text-balance">
            {pkg.category}
          </h3>
          {pkg.subtitle && (
            <p className="text-brand-ink/50 text-sm italic mb-4">
              {pkg.subtitle}
            </p>
          )}

          <div className="mt-4">
            <span className="text-sm text-brand-ink/40 block mb-1">
              Pacotes a partir de
            </span>
            <span className="text-3xl sm:text-4xl font-bold text-[#83957a]">
              {displayPrice}
            </span>
          </div>

          <div className="mt-auto pt-8 flex items-center gap-2 text-brand-ink/30 text-xs uppercase tracking-widest font-bold">
            <span>Toque para ver detalhes</span>
            <ArrowRight size={14} className="animate-bounce" />
          </div>
        </div>

        {/* VERSO DO CARD */}
        <div
          onClick={() => setIsFlipped(false)}
          className="absolute inset-0 w-full h-full bg-white rounded-[40px] p-6 xl:p-7 shadow-xl border border-brand-ink/5 flex flex-col [transform:rotateY(180deg)] [backface-visibility:hidden] z-10 cursor-pointer"
        >
          <div
            className="mb-1.5 flex items-start justify-between gap-2 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <h4 className="text-base sm:text-[17px] font-serif font-semibold text-[#5e7156] leading-snug">
                Escolha a opção do seu pacote
              </h4>
              <p className="text-[11px] text-brand-ink/60 leading-snug truncate">
                {packageFullName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsFlipped(false)}
              aria-label="Voltar para a frente do card"
              className="w-9 h-9 bg-brand-bg/50 hover:bg-brand-bg rounded-xl flex items-center justify-center text-[#83957a] transition-colors shrink-0 cursor-pointer"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          {/* Options */}
          <div
            className="space-y-2 flex-grow overflow-y-auto pr-1.5 mt-3 custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            {normalizedOptions.map((item) => {
              const isChecked = selectedOption?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={isChecked}
                  onClick={() => handleToggleOption(item)}
                  className={`w-full flex justify-between items-center gap-2 px-3 py-2.5 rounded-xl text-[11.5px] sm:text-xs font-semibold border transition-all cursor-pointer ${
                    isChecked
                      ? "bg-[#83957a]/12 border-[#83957a]/55 text-brand-ink"
                      : "bg-brand-bg/35 border-transparent hover:border-[#83957a]/35 text-brand-ink/75"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? "border-[#83957a] bg-white"
                          : "border-brand-ink/35 bg-white"
                      }`}
                    >
                      {isChecked && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#83957a]" />
                      )}
                    </span>
                    <span className="flex items-center gap-1.5 min-w-0">
                      <Clock size={11} className="text-[#83957a] shrink-0" />
                      <span className="truncate">
                        {item.duration} — {item.sessions}
                      </span>
                    </span>
                  </span>
                  <span className="text-[#6b7d63] font-bold shrink-0">
                    {item.price}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="mt-3 pt-3 border-t border-brand-ink/10 shrink-0 space-y-2.5"
            onClick={(e) => e.stopPropagation()}
          >
            <ShiftSelectorRow
              selectedShift={selectedShift}
              onSelectShift={(shift) => {
                setShowShiftWarning(false);
                onSelectShift(shift);
              }}
              showWarning={showShiftWarning}
              ariaLabel={`Turno preferido para ${packageFullName}`}
              compact
            />

            {showOptionWarning && !selectedOption && (
              <p className="text-[11px] leading-snug text-[#8b5e34] bg-[#C8A581]/15 border border-[#C8A581]/40 rounded-xl px-3 py-1.5 font-medium">
                Escolha uma opção de sessões e valor acima para agendar.
              </p>
            )}

            {selectedOption && selectedShift ? (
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
                  if (!selectedOption) {
                    setShowOptionWarning(true);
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
    </motion.div>
  );
}

interface FixedPlanScheduleControlsProps {
  planName: string;
  optionLabel: string;
  ctaLabel: string;
  buttonClassName: string;
  selectedShift: CardShift | null;
  onSelectShift: (shift: CardShift) => void;
}

function FixedPlanScheduleControls({
  planName,
  optionLabel,
  ctaLabel,
  buttonClassName,
  selectedShift,
  onSelectShift,
}: FixedPlanScheduleControlsProps) {
  const [showShiftWarning, setShowShiftWarning] = useState(false);

  useEffect(() => {
    if (selectedShift) {
      setShowShiftWarning(false);
    }
  }, [selectedShift]);

  const whatsappUrl = selectedShift
    ? buildPackageWhatsAppUrl({
        packageName: planName,
        optionLabel,
        shift: selectedShift,
      })
    : "";

  return (
    <div className="w-full space-y-3 text-left">
      <ShiftSelectorRow
        selectedShift={selectedShift}
        onSelectShift={(shift) => {
          setShowShiftWarning(false);
          onSelectShift(shift);
        }}
        showWarning={showShiftWarning}
        ariaLabel={`Turno preferido para ${planName}`}
      />

      <div className="text-center pt-1">
        {selectedShift ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName}
          >
            {ctaLabel}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setShowShiftWarning(true)}
            className={`${buttonClassName} cursor-pointer`}
          >
            {ctaLabel}
          </button>
        )}
      </div>
    </div>
  );
}

interface DaySpaItem {
  title: string;
  description: string;
  features: string[];
  optionTitle: string;
  price: string;
  whatsappName: string;
  whatsappOptionLabel: string;
  image: string;
}

function DaySpaCard({ item, index }: { item: DaySpaItem; index: number; key?: number | string }) {
  const [isSelected, setIsSelected] = useState(false);
  const [showOptionWarning, setShowOptionWarning] = useState(false);

  const whatsappUrl = buildPackageWhatsAppUrl({
    packageName: item.whatsappName,
    optionLabel: item.whatsappOptionLabel,
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-[#f9f7f2] rounded-3xl overflow-hidden shadow-xl flex flex-col items-center text-center p-7 sm:p-8 border border-brand-ink/5 h-full"
    >
      <div className="relative mb-6 group">
        <div className="absolute -inset-2 border-t-4 border-l-4 border-[#83957a]/40 rounded-full group-hover:rotate-12 transition-transform duration-500" />
        <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-inner border-4 border-white relative z-10">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <h3 className="text-2xl font-serif text-[#83957a] mb-2">{item.title}</h3>
      <p className="font-bold text-xs sm:text-sm tracking-wide text-brand-ink mb-6 px-2">
        {item.description}
      </p>

      <ul className="space-y-2 mb-8 text-sm text-brand-ink/75 text-left w-full max-w-xs mx-auto">
        {item.features.map((f, j) => (
          <li key={j} className="flex items-start gap-2.5">
            <CheckCircle2
              size={16}
              className="text-[#83957a] shrink-0 mt-0.5"
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="w-full max-w-xs mt-auto space-y-3">
        <button
          type="button"
          role="radio"
          aria-checked={isSelected}
          onClick={() => {
            setIsSelected((prev) => !prev);
            setShowOptionWarning(false);
          }}
          className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            isSelected
              ? "bg-[#83957a]/12 border-[#83957a] text-brand-ink shadow-xs"
              : "bg-white border-brand-ink/15 text-brand-ink/80 hover:border-[#83957a]/55"
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span
              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                isSelected
                  ? "border-[#83957a] bg-white"
                  : "border-brand-ink/35 bg-white"
              }`}
            >
              {isSelected && (
                <span className="w-2 h-2 rounded-full bg-[#83957a]" />
              )}
            </span>
            <span className="truncate">{item.optionTitle}</span>
          </span>
          <span className="text-[#5e7156] font-bold shrink-0">{item.price}</span>
        </button>

        {showOptionWarning && !isSelected && (
          <p className="text-[11px] leading-snug text-[#8b5e34] bg-[#C8A581]/15 border border-[#C8A581]/40 rounded-xl px-3 py-1.5 font-medium">
            Selecione a opção do Day Spa acima para agendar.
          </p>
        )}

        <div>
          {isSelected ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#83957a] hover:bg-[#6b7a63] text-white px-7 py-3 rounded-full font-bold text-sm transition-all shadow-md"
            >
              <MessageCircle size={16} />
              <span>Agendar</span>
              <ArrowRight size={15} />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setShowOptionWarning(true)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#83957a] hover:bg-[#6b7a63] text-white px-7 py-3 rounded-full font-bold text-sm transition-all shadow-md cursor-pointer"
            >
              <MessageCircle size={16} />
              <span>Agendar</span>
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Planos() {
  const { selectedShift, selectShift } = useShift();
  const pacotesSectionRef = useRef<HTMLDivElement>(null);

  const [isDesktopGrid, setIsDesktopGrid] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : true
  );
  const [visibleRows, setVisibleRows] = useState<number>(1);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDesktopGrid(e.matches);
    };
    setIsDesktopGrid(mq.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const handleSelectShift = (shift: CardShift) => {
    selectShift(shift);
  };

  const pacotes: PackageItem[] = [
    {
      category: "Drenagem Corporal",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 750,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 1.450,00" },
      ],
    },
    {
      category: "Drenagem Completa",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1h30", sessions: "5 sessões", price: "R$ 950,00" },
        { duration: "1h30", sessions: "10 sessões", price: "R$ 1.850,00" },
      ],
    },
    {
      category: "Drenagem com Bandagem",
      subtitle: "Pós-cirúrgico",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 800,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 1.550,00" },
      ],
    },
    {
      category: "Combo Mix de Técnicas Manuais",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 1.000,00" },
      ],
    },
    {
      category: "Auriculoterapia",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "30 minutos", sessions: "10 sessões", price: "R$ 600,00" },
      ],
    },
    {
      category: "Massagem para Bruxismo",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "40 minutos", sessions: "5 sessões", price: "R$ 500,00" },
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 600,00" },
      ],
    },
    {
      category: "Pacote de Reiki",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "30 minutos", sessions: "5 sessões", price: "R$ 300,00" },
        { duration: "30 minutos", sessions: "10 sessões", price: "R$ 600,00" },
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 450,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 850,00" },
      ],
    },
    {
      category: "Pacote de Ventosaterapia",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "40 minutos", sessions: "5 sessões", price: "R$ 700,00" },
        { duration: "40 minutos", sessions: "10 sessões", price: "R$ 1.350,00" },
      ],
    },
    {
      category: "Massagem Relaxante",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 750,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 1.450,00" },
        { duration: "1h30", sessions: "5 sessões", price: "R$ 1.000,00" },
        { duration: "1h30", sessions: "10 sessões", price: "R$ 1.950,00" },
      ],
    },
    {
      category: "Massagem Terapêutica",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 750,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 1.450,00" },
        { duration: "1h30", sessions: "5 sessões", price: "R$ 1.000,00" },
        { duration: "1h30", sessions: "10 sessões", price: "R$ 1.950,00" },
      ],
    },
    {
      category: "Massagem Anti Stress",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 750,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 1.450,00" },
        { duration: "1h30", sessions: "5 sessões", price: "R$ 1.000,00" },
        { duration: "1h30", sessions: "10 sessões", price: "R$ 1.950,00" },
      ],
    },
    {
      category: "Massagem para Gestante",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 750,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 1.450,00" },
        { duration: "1h30", sessions: "5 sessões", price: "R$ 1.000,00" },
        { duration: "1h30", sessions: "10 sessões", price: "R$ 1.950,00" },
      ],
    },
    {
      category: "Pedras Quentes",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 800,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 1.550,00" },
        { duration: "1h30", sessions: "5 sessões", price: "R$ 1.050,00" },
        { duration: "1h30", sessions: "10 sessões", price: "R$ 2.050,00" },
      ],
    },
    {
      category: "Reflexologia Podal",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { duration: "40 minutos", sessions: "5 sessões", price: "R$ 525,00" },
        { duration: "40 minutos", sessions: "10 sessões", price: "R$ 1.000,00" },
        { duration: "1 hora", sessions: "5 sessões", price: "R$ 650,00" },
        { duration: "1 hora", sessions: "10 sessões", price: "R$ 1.250,00" },
      ],
    },
  ];

  const cardsPerStep = isDesktopGrid ? 3 : 2;
  const visibleCount = Math.min(pacotes.length, visibleRows * cardsPerStep);
  const visiblePacotes = pacotes.slice(0, visibleCount);
  const hasMorePackages = visibleCount < pacotes.length;

  const handleBackToPackagesTop = () => {
    setVisibleRows(1);
    window.setTimeout(() => {
      if (pacotesSectionRef.current) {
        const top =
          pacotesSectionRef.current.getBoundingClientRect().top +
          window.scrollY -
          88;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }, 60);
  };

  const daySpa: DaySpaItem[] = [
    {
      title: "Day Spa Imperial",
      description: "ESCALDA PÉS + REFLEXOLOGIA AROMÁTICA",
      features: [
        "Massagem Anti Stress - 1 hora",
        "Drenagem Facial - 30 minutos",
        "Banquete Imperial (Chá relaxante + Chocolate 70%)",
      ],
      optionTitle: "Day Spa Completo",
      price: "R$ 400,00",
      whatsappName: "Day Spa Imperial",
      whatsappOptionLabel:
        "Escalda Pés + Reflexologia Aromática + Massagem Anti Stress (1 hora) + Drenagem Facial (30 minutos) + Banquete Imperial (R$ 400,00)",
      image:
        "https://lh3.googleusercontent.com/d/1_Von1QNBLUlLQ7JBjUtrytvMV9XfVb93",
    },
    {
      title: "Day SPA - Energético",
      description: "REIKI + PEDRAS QUENTES + CROMOTERAPIA",
      features: [
        "Reiki - 30 minutos",
        "Massagem com pedras quentes",
        "Cromoterapia - 30 minutos",
        "Chá aromático",
        "Mix de castanhas com frutas cítricas",
      ],
      optionTitle: "Day Spa Completo",
      price: "R$ 350,00",
      whatsappName: "Day SPA - Energético",
      whatsappOptionLabel:
        "Reiki 30 minutos + Massagem com pedras quentes + Cromoterapia - 30 minutos + Chá aromático + Mix de castanhas com frutas cítricas (R$ 350,00)",
      image:
        "https://lh3.googleusercontent.com/d/1zXM-F3GbvhebfADdFDxazhDa1bq5TjBN",
    },
    {
      title: "MANHÃ IMPERIAL KIDS",
      description: "ESCALDA PÉS + REFLEXOLOGIA QUIRODAL",
      features: [
        "Mãos + massagem relaxante",
        "40 MINUTOS",
        "Banquete animado (SUCHÁ COM BISCOITO)",
      ],
      optionTitle: "Day Spa Kids (40 min)",
      price: "R$ 250,00",
      whatsappName: "Day Spa Kids (Manhã Imperial Kids)",
      whatsappOptionLabel:
        "Escalda Pés + Reflexologia Quirodal + Mãos + Massagem Relaxante - 40 minutos + Banquete animado (R$ 250,00)",
      image:
        "https://lh3.googleusercontent.com/d/14OCnlV1mS90L1r9AWPi7wXSuK0Njm4fK",
    },
  ];

  const programasIntegrados = [
    {
      title: "EQUILIBRE-SE",
      sessions: "8 SESSÕES",
      features: [
        "3 Sessões de Regulação Nutricional",
        "1 Sessão de Massagem Terapêutica (1 hora)",
        "1 Sessão de Massagem Relaxante (1 hora)",
        "1 Sessão de Massagem Anti Stress (1 hora)",
        "1 Sessão de Massagem Holística (1 hora)",
        "1 Sessão de Reiki (1 hora)",
      ],
      price: "R$ 1.400,00",
      image:
        "https://lh3.googleusercontent.com/d/1sp8LJUCmpgR9BqvP93yYrVyJ1mCXl6kh",
    },
    {
      title: "DETOX MENTE E ESPÍRITO",
      sessions: "8 SESSÕES",
      features: [
        "3 Sessões de Regulação Nutricional",
        "2 Sessões de Drenagem Linfática Completa (1h30)",
        "1 Sessão de Massagem Holística (1 hora)",
        "1 Sessão de Massagem com Pindas (1 hora)",
        "1 Sessão de Reiki (1 hora)",
      ],
      price: "R$ 1.400,00",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <>
      <SEO
        title="Nossos Pacotes e Planos"
        description="Explore nossos pacotes de massoterapia, day spa, programas integrados e acompanhamento nutricional."
      />

      {/* Hero Header */}
      <section className="pt-28 sm:pt-32 pb-10 sm:pb-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="rounded-[32px] sm:rounded-[40px] overflow-hidden h-64 sm:h-72 md:h-80 relative shadow-lg">
            <img
              src="https://lh3.googleusercontent.com/d/11PqEWlpWKTwUHjXrT3kv_KPsdq8H_W-2"
              alt="Planos & Pacotes Spanutri Leonira Bittar"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/30 flex items-start justify-center pt-7 sm:pt-9 md:pt-10 px-6 text-center">
              <h1 className="text-white text-3xl sm:text-5xl md:text-6xl font-serif leading-tight drop-shadow-md text-balance">
                Planos & Pacotes
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* PACOTES Label */}
      <div ref={pacotesSectionRef} className="bg-[#83957a] py-4 text-center">
        <h2 className="text-white text-3xl font-serif tracking-widest uppercase">
          Pacotes
        </h2>
      </div>

      {/* PACOTES SECTION */}
      <section className="py-24 bg-[#f5f0e8]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visiblePacotes.map((pkg, i) => (
              <FlipPlanoCard
                pkg={pkg}
                index={i}
                cardsPerStep={cardsPerStep}
                key={getPackageFullName(pkg)}
                selectedShift={selectedShift}
                onSelectShift={handleSelectShift}
              />
            ))}
          </div>

          {/* Botão de revelação progressiva / voltar ao topo */}
          <div className="mt-10 flex justify-center">
            {hasMorePackages ? (
              <button
                type="button"
                onClick={() => setVisibleRows((prev) => prev + 1)}
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#83957a] text-[#5e7156] hover:text-white border border-[#83957a]/45 px-7 py-3 rounded-full font-bold text-sm transition-all shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Ver mais pacotes</span>
                <ChevronDown size={17} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleBackToPackagesTop}
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#83957a] text-[#5e7156] hover:text-white border border-[#83957a]/45 px-7 py-3 rounded-full font-bold text-sm transition-all shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Voltar ao topo</span>
                <ChevronUp size={17} />
              </button>
            )}
          </div>

          {/* Nota discreta exclusiva da seção Planos / Pacotes sobre pagamentos via cartão */}
          <div className="mt-6 max-w-2xl mx-auto">
            <div className="flex items-start sm:items-center justify-center gap-2 bg-brand-bg/80 border border-brand-ink/10 rounded-2xl px-4 py-3 text-brand-ink/70 text-xs sm:text-[13px] leading-relaxed">
              <Info size={15} className="text-[#83957a] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                Pagamentos de pacotes via cartão possuem acréscimo referente às
                taxas da operadora.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DAY SPA Label */}
      <div className="bg-[#83957a] py-4 text-center">
        <h2 className="text-white text-3xl font-serif tracking-widest uppercase">
          Day Spa
        </h2>
      </div>

      {/* DAY SPA SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {daySpa.map((item, i) => (
              <DaySpaCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMAS Label */}
      <div className="bg-[#83957a] py-4 text-center">
        <h2 className="text-white text-3xl font-serif tracking-widest uppercase">
          Programas Integrados
        </h2>
      </div>

      {/* PROGRAMAS SECTION */}
      <section className="py-24 bg-[#f5f0e8]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {programasIntegrados.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col items-center text-center p-8 border border-brand-ink/5"
              >
                <div className="relative mb-6 group">
                  {/* Meia borda verde */}
                  <div className="absolute -inset-2 border-t-4 border-l-4 border-[#83957a]/40 rounded-full group-hover:rotate-12 transition-transform duration-500" />
                  <div className="w-48 h-48 rounded-full overflow-hidden shadow-inner border-4 border-[#f5f0e8] relative z-10">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-[#83957a] mb-2">
                  {item.title}
                </h3>
                <p className="font-bold text-brand-ink mb-6 uppercase tracking-wider">
                  {item.sessions}
                </p>
                <ul className="space-y-3 mb-8 text-sm text-brand-ink/70 text-left w-full max-w-xs mx-auto">
                  {item.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle2
                        size={16}
                        className="text-[#83957a] shrink-0 mt-0.5"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-[#83957a] text-white px-8 py-2 rounded-md font-bold mb-6">
                  {item.price}
                </div>
                <div className="w-full max-w-xs mt-auto">
                  <FixedPlanScheduleControls
                    planName={`Programa Integrado — ${item.title}`}
                    optionLabel={`${item.sessions} (${item.price})`}
                    ctaLabel="Garantir Protocolo"
                    buttonClassName="inline-block bg-brand-ink text-white px-10 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                    selectedShift={selectedShift}
                    onSelectShift={handleSelectShift}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NUTRICIONAL Label */}
      <div className="bg-[#83957a] py-4 text-center">
        <h2 className="text-white text-3xl font-serif tracking-widest uppercase">
          Acompanhamento Nutricional
        </h2>
      </div>

      {/* NUTRICIONAL SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#f9f7f2] rounded-[40px] overflow-hidden shadow-xl flex flex-col lg:flex-row border border-brand-ink/5"
          >
            <div className="lg:w-1/2">
              <img
                src="https://lh3.googleusercontent.com/d/14CzGxnoGRtibW6NTtPr-N95JYr-OPiaO"
                alt="Nutrição - Acompanhamento Personalizado"
                className="w-full h-full object-cover min-h-[400px]"
              />
            </div>
            <div className="lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
              <h3 className="text-4xl font-serif text-[#83957a] mb-4">
                Acompanhamento Nutricional
              </h3>
              <p className="font-bold text-brand-ink text-xl mb-6">4 Sessões</p>
              <div className="space-y-6 text-brand-ink/70 text-lg mb-8">
                <p>
                  Aprimore sua saúde com nosso pacote de 4 sessões de
                  acompanhamento nutricional, proporcionando uma evolução
                  completa.
                </p>
                <p>
                  Oferecemos descontos exclusivos para facilitar sua jornada.
                  Incluindo avaliação inicial abrangente e ajustes
                  personalizados.
                </p>
                <p className="italic font-medium">
                  Cada sessão é um passo vital para o seu bem-estar duradouro.
                </p>
              </div>
              <div className="space-y-5">
                <div className="inline-block bg-[#83957a] text-white px-8 py-3 rounded-md font-bold text-xl">
                  R$ 850,00
                </div>
                <div className="max-w-sm">
                  <FixedPlanScheduleControls
                    planName="Acompanhamento Nutricional"
                    optionLabel="4 Sessões (R$ 850,00)"
                    ctaLabel="Falar com especialista"
                    buttonClassName="inline-block text-brand-ink font-bold border-b-2 border-brand-ink pb-1 hover:opacity-70 transition-opacity"
                    selectedShift={selectedShift}
                    onSelectShift={handleSelectShift}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Quote */}
      <section className="py-20 bg-brand-bg/30">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <p className="text-brand-ink/60 mb-8 leading-relaxed italic text-xl">
            "Entendemos que cada jornada é única. Se nossos pacotes padrão não
            atendem sua necessidade imediata, entre em contato para criarmos um
            protocolo exclusivo para você."
          </p>
          <div className="w-12 h-px bg-brand-primary mx-auto mb-6" />
          <p className="font-serif text-2xl">Leonira Bittar</p>
        </div>
      </section>
    </>
  );
}
