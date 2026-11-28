import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollLineMotif } from "@/components/motion/ScrollLineMotif";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Serviços e Benefícios",
  description:
    "Consultas médicas, odontologia, exames laboratoriais, cardiológicos e de imagem, fisioterapia, psicologia, hidroginástica, procedimentos estéticos e assistência funeral.",
};

export default function ServicosPage() {
  return (
    <>
      <PageBanner
        eyebrow="Nossos Serviços"
        title="Tudo o que sua saúde precisa"
        highlight="em um só lugar!"
        description="Explore todas as categorias de atendimento e benefícios disponíveis pelo Grupo Uniclan para cuidar da saúde física, emocional e bucal da sua família."
        breadcrumbLabel="Serviços"
      />
      <ServicesSection isFullPage />
      <ScrollLineMotif variant="three-nodes" className="bg-white" />
      <HowItWorksSection />
      <FinalCtaAndFormSection />
    </>
  );
}
