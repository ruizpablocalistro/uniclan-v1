import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollLineMotif } from "@/components/motion/ScrollLineMotif";
import { AboutSection } from "@/components/sections/AboutSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const metadata: Metadata = {
  title: "Sobre o Grupo Uniclan",
  description:
    "Conheça o compromisso do Grupo Uniclan em oferecer saúde acessível, atendimento humanizado, diversas especialidades e presença regional no interior paulista.",
};

export default function SobrePage() {
  return (
    <>
      <PageBanner
        eyebrow="Institucional"
        title="Saúde pra toda família."
        highlight="Esse é o nosso compromisso!"
        description="Conheça como o Grupo Uniclan aproxima consultas, exames, odontologia e benefícios para oferecer praticidade e cuidado contínuo em cinco cidades."
        breadcrumbLabel="Sobre"
      />
      <AboutSection />
      <ScrollLineMotif variant="care-flower" className="bg-uniclan-ivory/60" />
      <DifferentialsSection />
      <TestimonialsSection mode="preview" />
      <FinalCtaAndFormSection />
    </>
  );
}
