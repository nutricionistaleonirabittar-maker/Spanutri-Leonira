import { motion } from "motion/react";
import SEO from "../components/SEO";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  email: z.string().email("E-mail inválido"),
  subject: z.string().min(1, "Assunto é obrigatório"),
  message: z.string().min(10, "Mensagem muito curta"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Agendar() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    alert("Solicitação de agendamento enviada! Entraremos em contato em breve.");
    reset();
  };

  return (
    <>
      <SEO 
        title="Agendar Consulta" 
        description="Fale conosco para agendar sua consulta ou tirar dúvidas sobre nossos tratamentos especializados no Spanutri Leonira Bittar."
      />

      <section className="pt-40 pb-20 bg-brand-bg">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-brand-secondary font-semibold uppercase tracking-widest text-xs mb-4 block">Agendamento</span>
              <h1 className="text-5xl md:text-6xl font-serif mb-8">
                Inicie sua jornada de <span className="italic">cura.</span>
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pb-24 bg-brand-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-10 md:p-16 rounded-[48px] shadow-sm border border-brand-ink/5"
            >
              <h2 className="text-3xl font-serif mb-8">Solicitar Atendimento</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-ink/50 mb-2">Nome Completo</label>
                  <input 
                    {...register("name")}
                    className="w-full bg-brand-bg border border-brand-ink/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors hover:border-brand-primary/50"
                    placeholder="Seu nome"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-ink/50 mb-2">E-mail</label>
                    <input 
                      {...register("email")}
                      className="w-full bg-brand-bg border border-brand-ink/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors hover:border-brand-primary/50"
                      placeholder="email@exemplo.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-ink/50 mb-2">Assunto</label>
                    <select 
                      {...register("subject")}
                      className="w-full bg-brand-bg border border-brand-ink/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors hover:border-brand-primary/50"
                    >
                      <option value="">Selecione...</option>
                      <option value="Agendamento">Agendamento</option>
                      <option value="Dúvidas">Dúvidas</option>
                      <option value="Comercial">Comercial</option>
                    </select>
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-ink/50 mb-2">Mensagem</label>
                  <textarea 
                    {...register("message")}
                    rows={5}
                    className="w-full bg-brand-bg border border-brand-ink/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors hover:border-brand-primary/50"
                    placeholder="Como podemos te ajudar?"
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button 
                  disabled={isSubmitting}
                  className="w-full bg-brand-primary text-white py-5 rounded-3xl font-bold flex items-center justify-center gap-3 hover:bg-brand-secondary transition-all disabled:opacity-50"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                  <Send size={18} />
                </button>
              </form>
            </motion.div>

            {/* Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:pl-10 space-y-12 flex flex-col justify-center"
            >
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-brand-ink/5 flex items-center justify-center text-brand-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-ink uppercase tracking-tight mb-2">Onde Estamos</h4>
                    <p className="text-brand-ink/60 leading-relaxed">
                      Rua José Getúlio, 297<br />Liberdade, São Paulo - SP<br />CEP 01509-001
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-brand-ink/5 flex items-center justify-center text-brand-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-ink uppercase tracking-tight mb-2">Ligue para nós</h4>
                    <p className="text-brand-ink/60 leading-relaxed">
                      (11) 99371-9720<br />WhatsApp disponível 24h
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-brand-ink/5 flex items-center justify-center text-brand-primary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-ink uppercase tracking-tight mb-2">E-mail</h4>
                    <p className="text-brand-ink/60 leading-relaxed">
                      spanutrileonirabittar@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-brand-ink/5 flex items-center justify-center text-brand-primary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-ink uppercase tracking-tight mb-2">Horário de Atendimento</h4>
                    <p className="text-brand-ink/60 leading-relaxed">
                      Segunda a Sexta: 08:00 - 20:00<br />Sábados: 09:00 - 16:00
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Holder */}
              <div className="space-y-6">
                <div className="aspect-video w-full rounded-[40px] overflow-hidden shadow-sm border border-brand-ink/5 font-bold">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0104546301873!2d-46.6348401!3d-23.568068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce599f7038d895%3A0xd4b41f998ca935c6!2sR.%20Jos%C3%A9%20Get%C3%BAlio%2C%20297%20-%20Liberdade%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001509-001!5e0!3m2!1spt-BR!2sbr!4v1778851992867!5m2!1spt-BR!2sbr" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <a 
                  href="https://www.google.com/maps?cid=15326910176198997446&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=pt-BR&source=embed"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-16 bg-white border border-brand-ink/10 rounded-3xl flex items-center justify-center gap-3 font-bold text-brand-primary hover:bg-brand-primary hover:text-white transition-all group"
                >
                  <MapPin size={20} className="group-hover:scale-110 transition-transform" />
                  Ver no Google Maps
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
