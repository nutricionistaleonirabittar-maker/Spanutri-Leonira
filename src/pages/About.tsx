import { motion } from "motion/react";
import SEO from "../components/SEO";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <>
      <SEO 
        title="Sobre Nós" 
        description="Conheça a história de Leonira Bittar e a missão da nossa Spanutri Leonira Bittar em promover saúde e bem-estar integral."
      />

      <section className="relative h-[30vh] min-h-[250px] bg-brand-ink">
        <img 
          src="https://lh3.googleusercontent.com/d/1E2pFtAi41sgzSys6Cgi6sAVNVi7xpZ6o" 
          alt="Banner"
          className="w-full h-full object-cover opacity-50 grayscale-[20%]"
          referrerPolicy="no-referrer"
        />
      </section>

      <section className="bg-[#f2efe9]">
        <div className="bg-[#83957a] py-8 text-center">
          <h1 className="text-white text-4xl font-serif">Sobre</h1>
        </div>
        
        <div className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto space-y-10 text-center text-brand-ink/80 text-xl leading-relaxed">
              <p>
                Bem-vindo (a) à Spanutri Leonira Bittar, oásis de bem-estar no coração de São Paulo! Com mais de 20 modalidades de massagem e técnicas de relaxamento à sua disposição, nosso espaço é dedicado ao seu relaxamento e a sua saúde holística.
              </p>
              <p>
                Oferecemos serviços de Massoterapia e Nutrição Integrada, combinando o poder terapêutico das massagens com orientação nutricional especializada.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#83957a]/90 py-12 text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-white text-2xl md:text-3xl font-serif italic mb-2 tracking-tight">
              A massagem libera endorfinas, os "hormônios da felicidade",
            </h2>
            <p className="text-white/80 uppercase tracking-[0.3em] text-xs font-semibold">
              trazendo alegria e relaxamento para sua vida.
            </p>
          </div>
        </div>

        <section className="py-24 bg-white/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif text-brand-ink">Onde Estamos</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="h-96 w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0104546301873!2d-46.6348401!3d-23.568068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce599f7038d895%3A0xd4b41f998ca935c6!2sR.%20Jos%C3%A9%20Get%C3%BAlio%2C%20297%20-%20Liberdade%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001509-001!5e0!3m2!1spt-BR!2sbr!4v1778862474552!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-ink/5">
                  <h3 className="text-2xl font-serif mb-4 text-brand-primary">Nosso Endereço</h3>
                  <p className="text-brand-ink/70 text-xl leading-relaxed">
                    Rua José Getúlio, 297 - Liberdade,<br />
                    São Paulo - SP, 01509-001
                  </p>
                  <div className="mt-8 pt-8 border-t border-brand-ink/5">
                    <p className="text-brand-ink/50 text-sm uppercase tracking-widest font-semibold mb-2">Localização Privilegiada</p>
                    <p className="text-brand-ink/70 leading-relaxed">
                      Estamos estrategicamente localizados para atender moradores da Liberdade, Aclimação, Cambuci, Paraíso e Vila Mariana com máxima facilidade.
                    </p>
                  </div>
                  <div className="mt-8">
                    <a 
                      href="https://www.google.com/maps/dir//Rua+Jos%C3%A9+Get%C3%BAlio,+297+-+Liberdade,+S%C3%A3o+Paulo+-+SP"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#83957a] text-white px-8 py-3 rounded-full font-bold hover:bg-[#6b7a63] transition-all shadow-md group"
                    >
                      Como chegar
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-[#83957a]/90 py-12 text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-white text-2xl md:text-3xl font-serif italic mb-2 tracking-tight">
              A massoterapia ajuda a equilibrar corpo e mente,
            </h2>
            <p className="text-white/80 uppercase tracking-[0.3em] text-xs font-semibold">
              proporcionando uma sensação de bem-estar duradoura.
            </p>
          </div>
        </div>

        <div className="py-32">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="flex justify-center">
                <div className="relative">
                  {/* Decorative Half Border */}
                  <div className="absolute -inset-4 border-t-8 border-l-8 border-[#83957a]/40 rounded-full animate-pulse" />
                  <div className="absolute -inset-2 border-b-4 border-r-4 border-[#83957a]/20 rounded-full" />
                  
                  <div className="w-64 h-64 md:w-[400px] md:h-[400px] rounded-full overflow-hidden shadow-2xl border-[15px] border-white relative z-10 transition-transform hover:scale-105 duration-500">
                    <img 
                      src="https://lh3.googleusercontent.com/d/1HGlXCbdzhlEzkoF39et-8ANI1-3a935c" 
                      alt="Spanutri Leonira Bittar"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-4xl font-serif text-brand-ink mb-2">Spanutri Leonira Bittar</h3>
                <p className="text-brand-primary text-lg font-medium mb-8 uppercase tracking-widest text-[#83957a]">Descubra aqui a harmonia entre corpo e mente.</p>
                <div className="space-y-8 text-brand-ink/70 text-xl leading-relaxed font-light">
                  <p>
                    Se você busca alívio do estresse, tratamentos revitalizantes ou orientação nutricional para uma vida mais saudável, estamos aqui para cuidar de você.
                  </p>
                  <p className="font-semibold italic text-brand-ink">
                    Agende sua sessão e comece sua jornada de bem-estar hoje mesmo!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#83957a] py-8 text-center">
          <div className="container mx-auto px-6">
            <a 
              href="https://wa.me/5511993719720"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-white/40 px-16 py-3 rounded-md text-white hover:bg-white/10 transition-all font-bold uppercase tracking-widest text-sm"
            >
              Agendar
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
