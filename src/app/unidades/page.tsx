import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";
import { UnitsSection } from "@/components/sections/UnitsSection";

export const metadata: Metadata = {
  title: "Nossas Unidades",
  description:
    "Endereços, telefones clicáveis, WhatsApp e Google Maps das unidades Grupo Uniclan em Assis, Bauru, Chavantes, Ourinhos e Santa Cruz do Rio Pardo.",
};

export default function UnidadesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Presença Regional"
        title="Sempre tem uma Uniclan"
        highlight="perto de você!"
        description="Selecione sua cidade no mapa regional para conferir endereço completo, telefones de atendimento, rota no Google Maps e WhatsApp."
        breadcrumbLabel="Unidades"
      />
      <UnitsSection />
      <FinalCtaAndFormSection />
    </>
  );
}
