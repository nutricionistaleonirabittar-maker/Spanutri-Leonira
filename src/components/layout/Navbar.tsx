import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Início", path: "/" },
  { name: "Sobre", path: "/sobre" },
  { name: "Modalidades", path: "/modalidades" },
  { name: "Planos", path: "/planos" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-brand-bg/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="Spanutri Leonira Bittar Logo" 
            className="h-12 md:h-16 w-auto"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).parentElement?.querySelector('.fallback-logo')?.classList.remove('hidden');
            }}
          />
          <div className="flex flex-col fallback-logo hidden">
            <span className="text-xl font-serif font-semibold tracking-tight text-brand-primary">
              Spanutri
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-brand-secondary -mt-1">
              Leonira Bittar
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-brand-secondary ${
                location.pathname === link.path ? "text-brand-primary" : "text-brand-ink/70"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/5511993719720"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-brand-primary text-white px-5 py-2.5 rounded-full text-sm font-medium transition-transform hover:scale-105 active:scale-95"
          >
            <Phone size={14} />
            Agendar
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden w-11 h-11 rounded-xl bg-white/85 hover:bg-white active:scale-95 text-brand-primary hover:text-brand-secondary border border-brand-primary/15 shadow-sm flex items-center justify-center transition-all duration-200 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 w-full bg-brand-bg shadow-xl border-t border-brand-primary/10 flex flex-col p-6 gap-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-lg font-serif font-medium ${
                location.pathname === link.path ? "text-brand-primary" : "text-brand-ink/70"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/5511993719720"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-primary text-white text-center py-3 rounded-xl font-medium mt-2"
          >
            Agendar via WhatsApp
          </a>
        </motion.div>
      )}
    </nav>
  );
}
