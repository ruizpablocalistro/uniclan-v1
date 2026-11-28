import { FAQS, SITE_CONFIG, UNITS } from "@/data/uniclan";

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    slogan: SITE_CONFIG.slogan,
    description:
      "Grupo Uniclan: consultas médicas, odontologia, exames laboratoriais, cardiológicos e de imagem, fisioterapia, psicologia, hidroginástica e benefícios de saúde para toda a família no interior paulista.",
    areaServed: UNITS.map((u) => ({
      "@type": "City",
      name: `${u.city} - ${u.state}`,
    })),
    sameAs: [SITE_CONFIG.social.instagram, SITE_CONFIG.social.facebook],
    subOrganization: UNITS.map((u) => ({
      "@type": "MedicalClinic",
      name: `Grupo Uniclan — Unidade ${u.city}`,
      telephone: `+55${u.phones[0].replace(/\D/g, "")}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: u.address,
        addressLocality: u.city,
        addressRegion: u.state,
        addressCountry: "BR",
      },
      hasMap: u.mapsUrl,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
