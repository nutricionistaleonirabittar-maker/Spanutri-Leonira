import { Link } from "react-router-dom";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-ink text-brand-bg pt-20 pb-[100px] min-[769px]:pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img 
                src="/logo.png" 
                alt="Spanutri Leonira Bittar Logo" 
                className="h-12 w-auto brightness-0 invert"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement?.querySelector('.fallback-logo')?.classList.remove('hidden');
                }}
              />
              <div className="flex flex-col fallback-logo hidden">
                <span className="text-xl font-serif font-semibold tracking-tight text-white">
                  Spanutri
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-brand-secondary -mt-1">
                  Leonira Bittar
                </span>
              </div>
            </Link>
            <p className="text-brand-bg/60 text-sm leading-relaxed max-w-xs">
              Especialista em alívio de dores musculares e saúde nutricional. 
              Transformando vidas através do equilíbrio entre corpo e mente.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Menu</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/sobre" className="text-sm text-brand-bg/60 hover:text-brand-secondary transition-colors">Sobre Nós</Link>
              <Link to="/modalidades" className="text-sm text-brand-bg/60 hover:text-brand-secondary transition-colors">Modalidades</Link>
              <Link to="/planos" className="text-sm text-brand-bg/60 hover:text-brand-secondary transition-colors">Planos</Link>
              <Link to="/agendar" className="text-sm text-brand-bg/60 hover:text-brand-secondary transition-colors">Agendar</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Contato</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 text-sm text-brand-bg/60">
                <MapPin size={18} className="text-brand-secondary shrink-0" />
                <span>Rua José Getúlio, 297<br />Liberdade, São Paulo - SP</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-brand-bg/60">
                <Phone size={18} className="text-brand-secondary" />
                <span>(11) 99371-9720</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-brand-bg/60">
                <Mail size={18} className="text-brand-secondary" />
                <span>spanutrileonirabittar@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-brand-bg/10 flex flex-col min-[769px]:flex-row justify-between items-center gap-5 text-xs text-brand-bg/65 font-medium tracking-wider uppercase text-center min-[769px]:text-left">
          <div className="flex flex-col gap-2.5">
            <p>© {currentYear} Spanutri Leonira Bittar. Todos os direitos reservados.</p>
            <p className="text-[11px] normal-case tracking-wide text-brand-bg/60">
              Desenvolvido por{" "}
              <a
                href="https://wa.me/5511954773446?text=Ol%C3%A1!%20Vi%20o%20site%20da%20Spanutri%20Leonira%20Bittar%20e%20gostaria%20de%20saber%20como%20ter%20um%20site%20assim%20para%20o%20meu%20neg%C3%B3cio."
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold tracking-wider uppercase text-brand-secondary hover:text-white underline underline-offset-4 decoration-brand-secondary/50 transition-colors"
              >
                IDEAPHICS
              </a>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-6">
            <Link to="/privacidade" className="py-1 hover:text-brand-secondary transition-colors">
              Política de Privacidade
            </Link>
            <Link to="/termos" className="py-1 hover:text-brand-secondary transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
