import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollLineMotif } from "@/components/motion/ScrollLineMotif";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const metadata: Metadata = {
  title: "Avaliações e Depoimentos",
  description:
    "Confira avaliações e depoimentos de famílias atendidas pelo Grupo Uniclan em Assis, Bauru, Chavantes, Ourinhos e Santa Cruz do Rio Pardo.",
};

export default function AvaliacoesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Experiência Real"
        title="Avaliações sobre o"
        highlight="Grupo Uniclan"
        description="Veja o que famílias das cinco cidades da região relatam sobre acolhimento, facilidade no agendamento e variedade de serviços."
        breadcrumbLabel="Avaliações"
      />
      <TestimonialsSection mode="full" />
      <ScrollLineMotif
        variant="uniclan-heart"
        className="bg-gradient-to-b from-white to-uniclan-ivory"
      />
      <DifferentialsSection />
      <FinalCtaAndFormSection />
    </>
  );
}
