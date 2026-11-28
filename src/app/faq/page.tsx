import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";

export const metadata: Metadata = {
  title: "Perguntas Frequentes (FAQ)",
  description:
    "Tire suas dúvidas sobre o que é o Grupo Uniclan, serviços disponíveis, especialidades, adesão, agendamento e unidades.",
};

export default function FaqPage() {
  return (
    <>
      <PageBanner
        eyebrow="Central de Dúvidas"
        title="Tire suas dúvidas sobre o"
        highlight="Grupo Uniclan"
        description="Respostas claras sobre serviços, especialidades médicas, processo de adesão e agendamento nas unidades."
        breadcrumbLabel="Perguntas Frequentes"
      />
      <FaqSection isFullPage />
      <FinalCtaAndFormSection />
    </>
  );
}
