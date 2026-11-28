import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollLineMotif } from "@/components/motion/ScrollLineMotif";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";

export const metadata: Metadata = {
  title: "Como Funciona",
  description:
    "Entenda em 3 passos simples como entrar em contato, fazer sua adesão e utilizar os benefícios do Grupo Uniclan.",
};

export default function ComoFuncionaPage() {
  return (
    <>
      <PageBanner
        eyebrow="Adesão Simplificada"
        title="Fazer parte do Grupo Uniclan"
        highlight="é simples!"
        description="Do primeiro atendimento até a utilização dos serviços médicos, exames e odontologia, tudo funciona com transparência e agilidade."
        breadcrumbLabel="Como Funciona"
      />
      <HowItWorksSection />
      <DifferentialsSection />
      <ScrollLineMotif variant="three-nodes" className="bg-white" />
      <FaqSection isFullPage />
      <FinalCtaAndFormSection />
    </>
  );
}
