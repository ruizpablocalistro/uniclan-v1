import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos e condições de uso do site institucional do Grupo Uniclan.",
};

export default function TermsOfUsePage() {
  return (
    <div className="bg-uniclan-ivory py-14 sm:py-20">
      <div className="container max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-uniclan-red hover:text-uniclan-red-dark mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para a página inicial
        </Link>

        <article className="rounded-3xl border border-uniclan-hairline bg-white p-7 sm:p-12 shadow-soft space-y-6">
          <header className="space-y-2 border-b border-uniclan-hairline pb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-uniclan-red">
              Informações Legais
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-uniclan-ink">
              Termos de Uso
            </h1>
            <p className="text-sm text-uniclan-slate">
              Grupo Uniclan — Saúde pra toda família
            </p>
          </header>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-uniclan-slate">
            <h2 className="font-display text-xl font-bold text-uniclan-ink">
              1. Natureza Informativa do Site
            </h2>
            <p>
              Este site tem caráter informativo e comercial para apresentar o
              Grupo Uniclan, seus benefícios, serviços, especialidades
              divulgadas e canais de atendimento em suas cinco unidades regionais.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-uniclan-slate">
            <h2 className="font-display text-xl font-bold text-uniclan-ink">
              2. Disponibilidade de Serviços e Especialidades
            </h2>
            <p>
              A disponibilidade de consultas, exames, especialidades médicas e
              demais benefícios pode variar conforme a estrutura de cada
              unidade, agenda profissional e condições contratuais vigentes no
              momento da adesão ou do agendamento.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-uniclan-slate">
            <h2 className="font-display text-xl font-bold text-uniclan-ink">
              3. Canais Oficiais de Contato
            </h2>
            <p>
              Orientações sobre adesão, condições específicas e marcação de
              atendimentos devem ser confirmadas diretamente pelos telefones e
              canais oficiais informados na seção de unidades deste site.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
