import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
}

export default function SEO({ 
  title, 
  description, 
  canonical = "https://www.spanutrileonirabittar.com.br/", 
  ogType = "website",
  ogImage = "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&h=630&auto=format&fit=crop"
}: SEOProps) {
  const fullTitle = `${title} | Spanutri Leonira Bittar`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HealthAndBeautyBusiness",
          "name": "Spanutri Leonira Bittar",
          "image": ogImage,
          "description": description,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Rua José Getúlio, 297",
            "addressLocality": "São Paulo",
            "addressRegion": "SP",
            "postalCode": "01509-001",
            "addressCountry": "BR"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": -23.5505,
            "longitude": -46.6333
          },
          "url": canonical,
          "telephone": "+5511993719720"
        })}
      </script>
    </Helmet>
  );
}
