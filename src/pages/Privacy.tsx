import SEO from "../components/SEO";

export default function Privacy() {
  return (
    <>
      <SEO 
        title="Privacidade" 
        description="Política de Privacidade e Proteção de Dados - Spanutri Leonira Bittar."
      />

      <section className="pt-40 pb-24 bg-brand-bg">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-5xl font-serif mb-12">Política de Privacidade</h1>
          
          <div className="prose prose-brand-ink max-w-none space-y-8 text-brand-ink/70 leading-relaxed">
            <p>
              A sua privacidade é importante para nós. É política do Spanutri Leonira Bittar respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site.
            </p>

            <h2 className="text-2xl font-serif text-brand-ink mt-12 mb-4">1. Coleta de Informações</h2>
            <p>
              Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
            </p>

            <h2 className="text-2xl font-serif text-brand-ink mt-12 mb-4">2. Uso de Dados</h2>
            <p>
              Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei. Os dados coletados através dos formulários de contato são utilizados exclusivamente para o agendamento de consultas e esclarecimento de dúvidas.
            </p>

            <h2 className="text-2xl font-serif text-brand-ink mt-12 mb-4">3. LGPD</h2>
            <p>
              Em conformidade com a Lei Geral de Proteção de Dados (LGPD), você tem o direito de acessar, corrigir ou excluir seus dados pessoais a qualquer momento. Entre em contato conosco via e-mail para exercer esses direitos.
            </p>

            <h2 className="text-2xl font-serif text-brand-ink mt-12 mb-4">4. Cookies</h2>
            <p>
              Utilizamos cookies para melhorar sua experiência de navegação e entender como você utiliza nosso site. Você pode desativar os cookies nas configurações do seu navegador, embora isso possa afetar algumas funcionalidades.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
