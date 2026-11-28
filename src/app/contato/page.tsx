import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { FinalCtaAndFormSection } from "@/components/sections/FinalCtaAndFormSection";
import { UnitsSection } from "@/components/sections/UnitsSection";

export const metadata: Metadata = {
  title: "Contato e Adesão",
  description:
    "Solicite contato ou fale pelo WhatsApp com o Grupo Uniclan em Assis, Bauru, Chavantes, Ourinhos e Santa Cruz do Rio Pardo.",
};

export default function ContatoPage() {
  return (
    <>
      <PageBanner
        eyebrow="Atendimento Comercial"
        title="Fale com o Grupo Uniclan e"
        highlight="comece hoje mesmo"
        description="Preencha o formulário de interesse abaixo ou escolha a unidade mais próxima para iniciar seu atendimento."
        breadcrumbLabel="Contato"
      />
      <FinalCtaAndFormSection />
      <UnitsSection />
    </>
  );
}
