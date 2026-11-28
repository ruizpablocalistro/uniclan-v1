import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollLineMotif } from "@/components/motion/ScrollLineMotif";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SpecialtiesSection } from "@/components/sections/SpecialtiesSection";

export const metadata: Metadata = {
  title: "Especialidades Médicas",
  description:
    "Mais de 20 especialidades médicas divulgadas pelo Grupo Uniclan: Clínico Geral, Cardiologista, Ortopedista, Dermatologista, Oftalmologista, Pediatra e muito mais.",
};

export default function EspecialidadesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Atendimento Especializado"
        title="Mais de 20 especialidades"
        highlight="para cuidar de você!"
        description="Consulte as principais áreas médicas disponíveis e confira com nossa equipe a agenda atualizada na unidade mais próxima."
        breadcrumbLabel="Especialidades"
      />
      <SpecialtiesSection isFullPage />
      <ScrollLineMotif
        variant="stethoscope-heart"
        className="bg-gradient-to-b from-uniclan-ivory to-white"
      />
      <ServicesSection />
      <FinalCtaAndFormSection />
    </>
  );
}
