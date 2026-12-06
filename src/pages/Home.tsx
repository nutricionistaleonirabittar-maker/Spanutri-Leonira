import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import SEO from "../components/SEO";
import { ArrowRight, CheckCircle2, ChevronDown, Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { 
      q: "Como aliviar dores musculares persistentes?", 
      a: "Dores persistentes geralmente indicam processos inflamatórios ou tensões acumuladas. Nossa abordagem usa massoterapia clínica para desativar pontos de gatilho e nutrição anti-inflamatória para tratar a causa sistêmica." 
    },
    { 
      q: "O estresse pode realmente causar dores físicas?", 
      a: "Sim, o estresse crônico libera cortisol que mantém os músculos em estado de alerta, causando contraturas dolorosas no pescoço, costas e ombros." 
    },
    { 
      q: "Qual a importância da nutrição no bem-estar emocional?", 
      a: "90% da serotonina (hormônio do bem-estar) é produzida no intestino. Uma dieta equilibrada é fundamental para regulação do humor e controle da ansiedade." 
    },
    { 
      q: "Quanto tempo dura um protocolo completo?", 
      a: "Cada caso é único, mas em média nossos protocolos de reequilíbrio duram de 4 a 8 semanas, com melhorias significativas já na primeira sessão." 
    }
  ];

  return (
    <>
      <SEO 
        title="Bem-Estar em Equilíbrio" 
        description="Spanutri Leonira Bittar: Redução de estresse, alívio de dores musculares e saúde nutricional. Transforme sua qualidade de vida hoje."
      />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] md:h-[80vh] flex items-start pt-24 sm:pt-28 md:pt-28 pb-20 overflow-hidden">
        {/* Background Image - Sharp and Clear */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/d/1E2pFtAi41sgzSys6Cgi6sAVNVi7xpZ6o" 
            alt="Leonira Bittar"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/65 md:from-black/45 md:via-black/10 md:to-black/35" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-white text-center md:text-left">
          <div className="max-w-3xl lg:max-w-4xl w-full mx-auto md:mx-0">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-balance drop-shadow-md">
                O equilíbrio perfeito entre <span className="italic">saúde e relaxamento.</span>
              </h1>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Philosophy / About Summary */}
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-[40px] overflow-hidden aspect-square relative z-20 shadow-2xl"
              >
                <img 
                  src="https://lh3.googleusercontent.com/d/1H26i-nkPuPguvQL-DlEmKfyMUtIlV0AW" 
                  alt="Nossa Filosofia - Leonira Bittar"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              {/* Decorative elements */}
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-secondary/10 rounded-full blur-3xl z-10" />
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl z-10" />
            </div>

            <div>
              <span className="text-brand-secondary font-semibold uppercase tracking-widest text-xs mb-4 block">Nossa Filosofia</span>
              <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
                Mais do que um spa, um <span className="italic">espaço de cura</span> e redescoberta.
              </h2>
              <p className="text-brand-ink/70 text-lg mb-8 leading-relaxed">
                No Spanutri Leonira Bittar, entendemos que as dores no corpo são reflexos diretos do cansaço mental e nutricional. Nossa metodologia integra técnicas de relaxamento profundo com suporte nutricional para garantir resultados duradouros.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Foco no alívio de dores musculares crônicas",
                  "Protocolos exclusivos para redução de estresse",
                  "Atendimento nutricional humanizado",
                  "Ambiente premium e acolhedor"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-brand-ink/80 font-medium">
                    <CheckCircle2 size={20} className="text-brand-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to="/sobre"
                className="inline-flex items-center gap-2 text-brand-primary font-bold border-b-2 border-brand-primary pb-1 hover:text-brand-secondary hover:border-brand-secondary transition-all"
              >
                Conheça nossa história
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Overlay */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl mb-6">Nossas Especialidades</h2>
            <p className="text-brand-ink/60">Soluções integradas para sua saúde física e mental, pensadas para o seu estilo de vida.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Terapias Manuais",
                desc: "Tratamentos focados em dores musculares e tensões profundas.",
                img: "https://lh3.googleusercontent.com/d/1E2pFtAi41sgzSys6Cgi6sAVNVi7xpZ6o",
                tag: "Relaxamento"
              },
              {
                title: "Atendimento Nutricional",
                desc: "Planos alimentares que nutrem o corpo e combatem a inflamação.",
                img: "https://lh3.googleusercontent.com/d/1Fe9gY6dIgcahltag1X75sHVxBHoxn_uc",
                tag: "Saúde"
              },
              {
                title: "Wellness Corporativo",
                desc: "Programas exclusivos para profissionais com alta carga de estresse.",
                img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
                tag: "Produtividade"
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative h-[450px] rounded-[32px] overflow-hidden shadow-lg"
              >
                <img 
                  src={service.img} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/80 via-brand-ink/10 to-brand-ink/85" />
                <div className="absolute inset-0 p-7 sm:p-8 flex flex-col justify-between text-white">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-secondary mb-2 block">
                      {service.tag}
                    </span>
                    <h3 className="text-2xl leading-snug mb-2">{service.title}</h3>
                    <p className="text-sm text-white/80 line-clamp-2 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                      {service.desc}
                    </p>
                  </div>
                  <div className="pt-4">
                    <Link
                      to="/modalidades"
                      className="inline-flex items-center gap-2 text-white text-sm font-semibold hover:text-brand-secondary transition-colors"
                    >
                      Ver detalhes
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-bg">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-[26px] min-[375px]:text-3xl sm:text-4xl mb-6 whitespace-nowrap">O que dizem sobre nós</h2>
              <p className="text-brand-ink/60">A verdadeira mudança acontece de dentro para fora. Veja como transformamos a vida de quem confia em nosso trabalho.</p>
            </div>
            <div className="flex gap-4 mb-4">
              <div className="bg-brand-secondary text-brand-ink p-4 rounded-full flex items-center gap-2">
                <Star fill="currentColor" size={20} />
                <span className="font-bold">5/5</span>
                <span className="text-xs opacity-70">(+300 avaliações)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Ericlécia Santos",
                role: "Avaliação no Google",
                text: "Só elogios! Leonira conseguiu entender exatamente o que eu precisava, e a massagem foi incrível. O espaço é super acolhedor.",
              },
              {
                name: "Natália Almeida",
                role: "Avaliação no Google",
                text: "Profissional excelente, massagem totalmente bem feita, assim como o atendimento. Recomendo demais!",
              },
              {
                name: "Carolina Ballura",
                role: "Avaliação no Google",
                text: "A Lê é maravilhosa, cheguei cheia de dores e saí leve! Além disso, ela é super simpática!",
              }
            ].map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-[32px] shadow-sm border border-brand-ink/5">
                <div className="flex gap-1 text-brand-secondary mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-brand-ink/80 italic text-lg mb-8 leading-relaxed">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-secondary/20 rounded-full flex items-center justify-center text-brand-primary font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-ink">{t.name}</h4>
                    <span className="text-xs text-brand-ink/50 uppercase tracking-widest">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ / AI-Driven Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <h2 className="text-4xl mb-6">Dúvidas Frequentes</h2>
              <p className="text-brand-ink/60 mb-8">
                Entenda como cuidamos do seu bem-estar e por que o estresse pode ser o gatilho das suas dores.
              </p>
              <div className="p-8 bg-brand-primary/5 rounded-[32px] border border-brand-primary/10">
                <h4 className="font-bold mb-4 text-brand-primary">Precisa de ajuda rápida?</h4>
                <p className="text-sm text-brand-ink/70 mb-6">Nossa consultora virtual pode tirar suas dúvidas agora via WhatsApp.</p>
                <a href="https://wa.me/5511993719720" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-brand-primary font-bold">
                  Falar com especialista <ArrowRight size={18} />
                </a>
              </div>
            </div>
            
            <div className="lg:w-2/3 space-y-4">
              {faqs.map((faq, i) => (
                <div 
                  key={i} 
                  className={`border border-brand-ink/5 rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === i ? "bg-brand-bg shadow-sm" : "bg-white"}`}
                >
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex justify-between items-center p-6 text-left"
                  >
                    <h3 className="text-lg md:text-xl font-serif pr-8 text-brand-ink">{faq.q}</h3>
                    <ChevronDown 
                      className={`text-brand-secondary transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} 
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 text-brand-ink/70 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-brand-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://lh3.googleusercontent.com/d/1E2pFtAi41sgzSys6Cgi6sAVNVi7xpZ6o" alt="bg" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-6xl mb-8 leading-tight max-w-4xl mx-auto">
            Recupere sua vitalidade e <span className="italic">transforme sua rotina.</span>
          </h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Agende sua avaliação personalizada e dê o primeiro passo para uma vida sem dores e com mais energia.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href="https://wa.me/5511993719720"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-secondary text-brand-ink px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform"
            >
              Falar com Leonira no WhatsApp
            </a>
            <a 
              href="https://www.google.com/maps/dir//Rua+Jos%C3%A9+Get%C3%BAlio,+297+-+Liberdade,+S%C3%A3o+Paulo+-+SP"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/30 bg-white/10 backdrop-blur-md px-12 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all cursor-pointer"
            >
              Ver Localização
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
