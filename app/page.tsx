import { LandingPage } from "@/components/LandingPage";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Vini Alves — Consultoria Estratégica & Growth",
  description:
    "Consultoria estratégica para transformar Instagram + WhatsApp em um canal previsível de clientes.",
  url: "https://example.com",
  areaServed: "BR",
  knowsAbout: ["Estratégia", "Growth", "Instagram", "WhatsApp"],
  provider: {
    "@type": "Person",
    name: "Vini Alves"
  }
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
    </>
  );
}
