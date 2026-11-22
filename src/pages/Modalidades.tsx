import { useState } from "react";
import { motion } from "motion/react";
import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Sprout } from "lucide-react";
import {
  MODALIDADE_SECTIONS,
  MODALIDADES_POR_ID,
  Modality,
} from "../data/modalidades";
import ModalityTitle from "../components/ModalityTitle";

interface FlipModalityCardProps {
  title: string;
  description: string;
  modalities: Modality[];
  bgColor?: string;
  key?: any;
}

const FlipModalityCard = ({ title, description, modalities, bgColor = "bg-white" }: FlipModalityCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="group [perspective:1000px] h-[480px]">
      <div 
        className={`relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] cursor-default md:group-hover:[transform:rotateY(180deg)] ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        
        {/* Front */}
        <div 
          onClick={() => setIsFlipped(true)}
          className={`absolute inset-0 w-full h-full ${bgColor} rounded-[40px] p-10 shadow-sm border border-brand-ink/5 flex flex-col items-center justify-center text-center [backface-visibility:hidden] z-20 cursor-pointer`}
        >
          {/* Icon Circle */}
          <div className="w-20 h-20 bg-[#83957a] rounded-full flex items-center justify-center shadow-md mb-8 border-4 border-white/20 group-hover:scale-110 transition-transform duration-500">
            <Sprout size={32} className="text-white" />
          </div>

          <h3 className="text-3xl font-serif text-[#83957a] mb-6 leading-tight tracking-tight drop-shadow-sm font-medium">{title}</h3>
          
          <p className="text-[13px] text-brand-ink/60 leading-relaxed italic max-w-[320px] mx-auto mb-8">
            {description}
          </p>
          
          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/50 border border-brand-ink/5 shadow-sm text-brand-ink/50 text-[10px] uppercase tracking-[0.2em] font-bold group/info hover:bg-white hover:text-[#83957a] transition-all">
              <span>Conhecer os serviços</span>
              <div className="w-7 h-7 rounded-full bg-[#83957a]/10 flex items-center justify-center group-hover/info:bg-[#83957a]/20 transition-colors">
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div 
          onClick={() => setIsFlipped(false)}
          className="absolute inset-0 w-full h-full bg-white rounded-[40px] p-10 shadow-xl border border-brand-ink/5 flex flex-col [transform:rotateY(180deg)] [backface-visibility:hidden] z-10 cursor-pointer"
        >
          <div className="mb-8 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <div>
              <h4 className="text-xl font-serif text-brand-ink mb-2">Serviços Oferecidos</h4>
              <div className="h-1.5 w-16 bg-[#83957a] rounded-full" />
            </div>
            <div className="w-12 h-12 bg-brand-bg/20 rounded-2xl flex items-center justify-center text-[#83957a]">
              <Clock size={20} />
            </div>
          </div>
          
          <div className="space-y-4 flex-grow overflow-y-auto pr-2 custom-scrollbar" onClick={(e) => e.stopPropagation()}>
            {modalities.map((m, i) => (
              <div key={i} className="pb-3 border-b border-brand-ink/10 last:border-0 last:pb-0">
                <h5 className="font-serif text-base text-brand-ink mb-2">
                  <ModalityTitle name={m.name} />
                </h5>
                <div className="space-y-1.5">
                  {m.prices.map((p, j) => (
                    <div key={j} className="flex justify-between items-center bg-brand-bg/30 px-3 py-1.5 rounded-lg text-[10px] font-bold">
                      <div className="flex items-center gap-1.5 text-brand-ink/60">
                        <Clock size={10} />
                        <span>{p.time}</span>
                      </div>
                      <span className="text-[#83957a]">{p.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-brand-ink/5" onClick={(e) => e.stopPropagation()}>
             <Link 
                to="/agendar"
                className="flex items-center justify-center gap-2 bg-[#83957a] text-white w-full py-3 rounded-2xl font-bold hover:bg-[#6b7a63] transition-all shadow-md group/btn text-sm"
              >
                Agendar agora <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default function Modalidades() {
  const { section1, section2, section3, section4 } = MODALIDADE_SECTIONS;
  const atendimentoNutricional = MODALIDADES_POR_ID["atendimento-nutricional"];
  return (
    <>
      <SEO 
        title="Modalidades" 
        description="Explore nossas modalidades de massoterapia, nutrição funcional e programas de wellness personalizados no Spanutri Leonira Bittar."
      />

      <section className="pt-32 pb-12 bg-white">
        <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-serif text-brand-primary mb-4">Modalidades</h1>
            <div className="h-1 w-20 bg-brand-secondary mx-auto mb-12" />
        </div>
      </section>      {/* Section 1: Light Greenish */}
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
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Dark Green */}
      <section className="py-20 bg-[#8BA68D]/60 overflow-x-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {section4.map((item, i) => (
              <FlipModalityCard 
                key={i}
                title={item.title}
                description={item.description}
                modalities={item.modalities}
                bgColor="bg-[#EAE8E0]"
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
                    <h2 className="text-4xl font-serif text-brand-ink mb-8">Atendimento Nutricional</h2>
                    <div className="space-y-6 text-brand-ink/80 leading-relaxed text-lg">
                        <p>Você merece uma abordagem nutricional única e holística, adaptada às suas necessidades individuais.</p>
                        <p>Aqui no <span className="font-bold">Spanutri Leonira Bittar</span>, estamos comprometidos em cuidar de todos os aspectos da sua saúde: física, mental, emocional e até mesmo astral.</p>
                        <p>Imagine alcançar um estado de <span className="font-bold">bem-estar completo</span>, onde todos os caminhos do seu corpo se unam para melhorar a sua saúde de maneira significativa.</p>
                        <p>Nossa abordagem inclui <span className="font-bold">avaliações clínicas, exames laboratoriais, análises da sua rotina alimentar e de vida.</span> Você receberá <span className="font-bold">orientações de comportamento alimentar, planos alimentares sob medida e, quando necessário, prescrições de suplementação</span> para otimizar a sua saúde.</p>
                    </div>
                    {atendimentoNutricional && (
                      <div className="mt-8 space-y-2 max-w-xs">
                        {atendimentoNutricional.prices.map((p, j) => (
                          <div key={j} className="flex justify-between items-center bg-white/80 px-4 py-2.5 rounded-lg text-xs font-bold border border-brand-ink/5">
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
    </>
  );
}
