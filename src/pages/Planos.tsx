import { useState } from "react";
import { motion } from "motion/react";
import SEO from "../components/SEO";
import { ArrowRight, CheckCircle2, Clock, Leaf } from "lucide-react";

interface PlanoCardProps {
  pkg: any;
  index: number;
  key?: any;
}

function FlipPlanoCard({ pkg, index }: PlanoCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Get a "Starting at" price for the front
  let displayPrice = "";
  const firstOption = pkg.options[0];
  if (firstOption.custom && Array.isArray(firstOption.custom)) {
    displayPrice = (firstOption.custom[0] as any).p;
  } else if (firstOption.price) {
    displayPrice = firstOption.price;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group [perspective:1000px] h-[450px]"
    >
      <div 
        className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] cursor-default md:group-hover:[transform:rotateY(180deg)] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        
        {/* FRENTE DO CARD */}
        <div 
          onClick={() => setIsFlipped(true)}
          className="absolute inset-0 w-full h-full bg-white rounded-[40px] p-8 shadow-sm border border-brand-ink/5 flex flex-col items-center justify-center text-center [backface-visibility:hidden] z-20 cursor-pointer"
        >
          <div className="w-20 h-20 bg-brand-bg rounded-3xl flex items-center justify-center mb-6">
            {pkg.icon}
          </div>
          <h3 className="text-3xl font-serif text-[#83957a] mb-2">{pkg.category}</h3>
          {pkg.subtitle && (
            <p className="text-brand-ink/40 text-sm italic mb-6">{pkg.subtitle}</p>
          )}
          
          <div className="mt-4">
            <span className="text-sm text-brand-ink/40 block mb-1">Pacotes a partir de</span>
            <span className="text-4xl font-bold text-[#83957a]">{displayPrice}</span>
          </div>

          <div className="mt-auto pt-8 flex items-center gap-2 text-brand-ink/30 text-xs uppercase tracking-widest font-bold">
            <span>Toque para ver detalhes</span>
            <ArrowRight size={14} className="animate-bounce" />
          </div>
        </div>

        {/* VERSO DO CARD */}
        <div 
          onClick={() => setIsFlipped(false)}
          className="absolute inset-0 w-full h-full bg-white rounded-[40px] p-8 shadow-xl border border-brand-ink/5 flex flex-col [transform:rotateY(180deg)] [backface-visibility:hidden] z-10 cursor-pointer"
        >
          <div className="mb-6" onClick={(e) => e.stopPropagation()}>
            <h4 className="text-xl font-serif text-brand-ink mb-1">Detalhes do Plano</h4>
            <div className="h-1 w-12 bg-[#83957a] rounded-full" />
          </div>

          {/* Options */}
          <div className="space-y-4 flex-grow overflow-y-auto pr-2 custom-scrollbar" onClick={(e) => e.stopPropagation()}>
            {pkg.options.map((opt: any, j: number) => (
              <div key={j} className="relative">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#83957a]" />
                  <span className="font-bold text-brand-ink text-sm tracking-wide">{opt.sessions}</span>
                </div>
                
                <div className="grid gap-2 pl-4">
                  {opt.custom ? (
                    opt.custom.map((c: any, k: number) => (
                      <div key={k} className="flex items-center justify-between bg-brand-bg/50 rounded-xl px-4 py-2 hover:bg-brand-bg transition-colors text-xs">
                        <div className="flex items-center gap-2 text-brand-ink/60">
                          <Clock size={12} />
                          <span>{c.d}</span>
                        </div>
                        <span className="font-bold text-[#83957a]">{c.p}</span>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center justify-between bg-brand-bg/50 rounded-xl px-4 py-2 hover:bg-brand-bg transition-colors text-xs">
                      <div className="flex items-center gap-2 text-brand-ink/60">
                        <Clock size={12} />
                        <span>{opt.duration}</span>
                      </div>
                      <span className="font-bold text-[#83957a]">{opt.price}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-brand-ink/5" onClick={(e) => e.stopPropagation()}>
            <a 
              href="https://wa.me/5511993719720"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#83957a] text-white w-full py-4 rounded-2xl font-bold hover:bg-[#6b7a63] transition-all shadow-md group/btn"
            >
              Agendar agora <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default function Planos() {
  const pacotes = [
    {
      category: "Drenagem Linfática",
      subtitle: "Corporal e Pós Operatório",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { sessions: "5 sessões", duration: "1h", price: "R$ 650" },
        { sessions: "10 sessões", duration: "1h", price: "R$ 1.250" }
      ]
    },
    {
      category: "Drenagem Linfática",
      subtitle: "Completa",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { sessions: "5 sessões", duration: "1h30", price: "R$ 900" },
        { sessions: "10 sessões", duration: "1h30", price: "R$ 1.700" }
      ]
    },
    {
      category: "Reiki",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { sessions: "10 sessões", duration: "30 min", price: "R$ 400" },
        { sessions: "10 sessões", duration: "1h", price: "R$ 600" }
      ]
    },
    {
      category: "Ventosaterapia",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { sessions: "5 sessões", duration: "1h", price: "R$ 600" }
      ]
    },
    {
      category: "Massagem Relaxante",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { sessions: "5 sessões", custom: [ { d: "1h", p: "R$ 700" }, { d: "1h30", p: "R$ 950" } ] },
        { sessions: "10 sessões", custom: [ { d: "1h", p: "R$ 1.300" }, { d: "1h30", p: "R$ 1.800" } ] }
      ]
    },
    {
      category: "Massagem Terapêutica",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { sessions: "5 sessões", custom: [ { d: "1h", p: "R$ 700" }, { d: "1h30", p: "R$ 950" } ] },
        { sessions: "10 sessões", custom: [ { d: "1h", p: "R$ 1.300" }, { d: "1h30", p: "R$ 1.800" } ] }
      ]
    },
    {
      category: "Massagem Holística",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { sessions: "5 sessões", duration: "1h", price: "R$ 900" },
        { sessions: "10 sessões", duration: "1h", price: "R$ 1.700" }
      ]
    },
    {
      category: "Reflexologia Podal",
      icon: <Leaf className="text-[#83957a]" size={24} />,
      options: [
        { sessions: "5 sessões", custom: [ { d: "40min", p: "R$ 475" }, { d: "1h", p: "R$ 575" } ] },
        { sessions: "10 sessões", custom: [ { d: "40min", p: "R$ 800" }, { d: "1h", p: "R$ 1.000" } ] }
      ]
    }
  ];

  const daySpa = [
    {
      title: "MANHÃ IMPERIAL",
      description: "ESCALDA PÉS + REFLEXOLOGIA AROMÁTICA",
      features: [
        "Massagem Aromática - 1 hora",
        "Drenagem Facial - 30 minutos",
        "Banquete Imperial (Chá relaxante + Chocolate 70%)"
      ],
      price: "R$ 350,00",
      image: "https://lh3.googleusercontent.com/d/1_Von1QNBLUlLQ7JBjUtrytvMV9XfVb93"
    },
    {
      title: "MANHÃ IMPERIAL KIDS",
      description: "ESCALDA PÉS + REFLEXOLOGIA QUIRODAL",
      features: [
        "Mãos + massagem relaxante",
        "40 MINUTOS",
        "Banquete animado (SUCHÁ COM BISCOITO)"
      ],
      price: "R$ 150,00",
      image: "https://lh3.googleusercontent.com/d/14OCnlV1mS90L1r9AWPi7wXSuK0Njm4fK"
    }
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
        "1 Sessão de Reiki (1 hora)"
      ],
      price: "R$ 1.200,00",
      image: "https://lh3.googleusercontent.com/d/1sp8LJUCmpgR9BqvP93yYrVyJ1mCXl6kh"
    },
    {
      title: "DETOX MENTE E ESPÍRITO",
      sessions: "8 SESSÕES",
      features: [
        "3 Sessões de Regulação Nutricional",
        "2 Sessões de Drenagem Linfática Completa (1h30)",
        "1 Sessão de Massagem Holística (1 hora)",
        "1 Sessão de Massagem com Pindas (1 hora)",
        "1 Sessão de Reiki (1 hora)"
      ],
      price: "R$ 1.200,00",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <>
      <SEO 
        title="Nossos Pacotes e Planos" 
        description="Explore nossos pacotes de massoterapia, day spa, programas integrados e acompanhamento nutricional."
      />

      {/* Hero Header */}
      <section className="pt-32 pb-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="rounded-[40px] overflow-hidden h-64 relative shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2000&auto=format&fit=crop" 
              alt="Pacotes Spanutri Leonira Bittar"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <h1 className="text-white text-5xl md:text-6xl font-serif">Planos e Pacotes</h1>
            </div>
          </div>
        </div>
      </section>

      {/* PACOTES Label */}
      <div className="bg-[#83957a] py-4 text-center">
        <h2 className="text-white text-3xl font-serif tracking-widest uppercase">Pacotes</h2>
      </div>

      {/* PACOTES SECTION */}
      <section className="py-24 bg-[#f5f0e8]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {pacotes.map((pkg: any, i) => (
              <FlipPlanoCard pkg={pkg} index={i} key={i} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
             <a 
              href="https://wa.me/5511993719720"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#83957a] text-white px-10 py-4 rounded-full font-bold hover:bg-[#6b7a63] transition-all shadow-lg"
            >
              Comprar Pacote via WhatsApp
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* DAY SPA Label */}
      <div className="bg-[#83957a] py-4 text-center">
        <h2 className="text-white text-3xl font-serif tracking-widest uppercase">Day Spa</h2>
      </div>

      {/* DAY SPA SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {daySpa.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-[#f9f7f2] rounded-3xl overflow-hidden shadow-xl flex flex-col items-center text-center p-8 border border-brand-ink/5"
              >
                <div className="relative mb-6 group">
                  {/* Meia borda verde */}
                  <div className="absolute -inset-2 border-t-4 border-l-4 border-[#83957a]/40 rounded-full group-hover:rotate-12 transition-transform duration-500" />
                  <div className="w-48 h-48 rounded-full overflow-hidden shadow-inner border-4 border-white relative z-10">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-[#83957a] mb-2">{item.title}</h3>
                <p className="font-bold text-brand-ink mb-6 px-4">{item.description}</p>
                <ul className="space-y-2 mb-8 text-sm text-brand-ink/70 text-left w-full max-w-[280px] xs:max-w-xs mx-auto">
                  {item.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                       <CheckCircle2 size={16} className="text-[#83957a] shrink-0 mt-0.5" /> 
                       <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-[#83957a] text-white px-8 py-2 rounded-md font-bold mb-6">
                  {item.price}
                </div>
                <a 
                  href="https://wa.me/5511993719720"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#83957a] font-bold border-b-2 border-[#83957a] pb-1 hover:opacity-70 transition-opacity"
                >
                  Agendar Agora
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMAS Label */}
      <div className="bg-[#83957a] py-4 text-center">
        <h2 className="text-white text-3xl font-serif tracking-widest uppercase">Programas Integrados</h2>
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
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-[#83957a] mb-2">{item.title}</h3>
                <p className="font-bold text-brand-ink mb-6 uppercase tracking-wider">{item.sessions}</p>
                <ul className="space-y-3 mb-8 text-sm text-brand-ink/70 text-left w-full max-w-xs mx-auto">
                  {item.features.map((f, j) => (
                    <li key={j} className="flex gap-3">
                       <CheckCircle2 size={16} className="text-[#83957a] shrink-0" /> 
                       <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-[#83957a] text-white px-8 py-2 rounded-md font-bold mb-6">
                  {item.price}
                </div>
                <a 
                  href="https://wa.me/5511993719720"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-ink text-white px-10 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                >
                  Garantir Protocolo
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NUTRICIONAL Label */}
      <div className="bg-[#83957a] py-4 text-center">
        <h2 className="text-white text-3xl font-serif tracking-widest uppercase">Acompanhamento Nutricional</h2>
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
            <div className="lg:w-1/2 p-12 flex flex-col justify-center">
              <h3 className="text-4xl font-serif text-[#83957a] mb-4">Acompanhamento Nutricional</h3>
              <p className="font-bold text-brand-ink text-xl mb-6">4 Sessões</p>
              <div className="space-y-6 text-brand-ink/70 text-lg mb-10">
                <p>
                  Aprimore sua saúde com nosso pacote de 4 sessões de acompanhamento nutricional, proporcionando uma evolução completa.
                </p>
                <p>
                  Oferecemos descontos exclusivos para facilitar sua jornada. Incluindo avaliação inicial abrangente e ajustes personalizados.
                </p>
                <p className="italic font-medium">
                  Cada sessão é um passo vital para o seu bem-estar duradouro.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="bg-[#83957a] text-white px-8 py-3 rounded-md font-bold text-xl">
                  R$ 720,00
                </div>
                <a 
                  href="https://wa.me/5511993719720"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-ink font-bold border-b-2 border-brand-ink pb-1 hover:opacity-70 transition-opacity"
                >
                  Falar com especialista
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Quote */}
      <section className="py-20 bg-brand-bg/30">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <p className="text-brand-ink/60 mb-8 leading-relaxed italic text-xl">
            "Entendemos que cada jornada é única. Se nossos pacotes padrão não atendem sua necessidade imediata, entre em contato para criarmos um protocolo exclusivo para você."
          </p>
          <div className="w-12 h-px bg-brand-primary mx-auto mb-6" />
          <p className="font-serif text-2xl">Leonira Bittar</p>
        </div>
      </section>
    </>
  );
}
