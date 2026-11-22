import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SEO from "../components/SEO";

export default function Terms() {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <SEO
        title="Termos de Uso"
        description="Termos de Uso e Condições Gerais da Spanutri Leonira Bittar."
      />

      <section className="pt-32 sm:pt-40 pb-24 bg-brand-bg min-h-screen">
        <div className="container mx-auto px-6 max-w-4xl">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink/75 hover:text-brand-ink transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Voltar</span>
          </button>

          <h1 className="text-4xl sm:text-5xl font-serif mb-10 text-brand-ink">
            Termos de Uso
          </h1>

          <div className="prose prose-brand-ink max-w-none space-y-8 text-brand-ink/75 leading-relaxed">
            <p>
              Bem-vindo ao site oficial da <strong>Spanutri Leonira Bittar</strong>. Ao acessar e utilizar esta plataforma, você concorda com as condições descritas nestes Termos de Uso, elaborados para garantir transparência, clareza e segurança em sua navegação e solicitação de atendimento.
            </p>

            <div>
              <h2 className="text-2xl font-serif text-brand-ink mt-10 mb-3">
                1. Natureza Informativa e de Pré-Agendamento
              </h2>
              <p>
                O conteúdo disponibilizado neste site, incluindo descrições de terapias manuais, planos nutricionais e o guia interativo de pré-atendimento, possui caráter exclusivamente informativo, educativo e orientativo. As sugestões apresentadas pela ferramenta têm o objetivo de auxiliar no pré-agendamento e não substituem, em nenhuma hipótese, a avaliação presencial, o diagnóstico clínico ou a orientação profissional individualizada.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif text-brand-ink mt-10 mb-3">
                2. Regras de Agendamento e Atendimentos Individuais
              </h2>
              <p>
                Todos os atendimentos realizados na clínica são estritamente individuais e personalizados para uma única pessoa por horário reservado, garantindo cuidado integral, privacidade e qualidade técnica. O envio de informações pelo formulário ou pelo guia interativo para o WhatsApp caracteriza uma solicitação de pré-agendamento, ficando a confirmação definitiva condicionada à disponibilidade de agenda e à validação direta com a profissional, especialmente em casos com condições de saúde ou restrições específicas.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif text-brand-ink mt-10 mb-3">
                3. Uso Adequado da Plataforma
              </h2>
              <p>
                O usuário compromete-se a utilizar o site de maneira ética, lícita e de boa-fé, fornecendo informações verdadeiras ao solicitar um atendimento ou relatar eventuais restrições físicas e clínicas. É vedada qualquer prática que comprometa a segurança, a estabilidade ou a integridade da plataforma, bem como o uso automatizado para coleta de dados ou envio de mensagens abusivas aos canais de contato disponibilizados.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-serif text-brand-ink mt-10 mb-3">
                4. Direitos Autorais e Propriedade Intelectual
              </h2>
              <p>
                Todos os elementos presentes neste site — incluindo textos, metodologia descrita, identidade visual, logotipos, fotografias, estrutura de navegação e recursos do funil interativo — são de propriedade exclusiva da Spanutri Leonira Bittar ou utilizados mediante autorização legal, estando protegidos pela legislação vigente de direitos autorais e propriedade intelectual. É proibida a reprodução, modificação, distribuição ou utilização comercial de qualquer conteúdo sem autorização prévia e expressa por escrito.
              </p>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-brand-ink/10">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 bg-brand-primary hover:opacity-90 text-white px-6 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer shadow-sm"
            >
              <ArrowLeft size={16} />
              <span>Voltar</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
