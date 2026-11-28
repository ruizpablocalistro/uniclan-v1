import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade e tratamento de dados pessoais (LGPD) do Grupo Uniclan.",
};

export default function PrivacyPolicyPage() {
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
              LGPD • Transparência
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-uniclan-ink">
              Política de Privacidade
            </h1>
            <p className="text-sm text-uniclan-slate">
              Grupo Uniclan — Saúde pra toda família
            </p>
          </header>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-uniclan-slate">
            <h2 className="font-display text-xl font-bold text-uniclan-ink">
              1. Coleta e Finalidade dos Dados
            </h2>
            <p>
              Ao preencher o formulário de interesse neste site, o Grupo Uniclan
              coleta apenas as informações estritamente necessárias para entrar em
              contato com você: nome completo, telefone/WhatsApp, cidade de
              preferência e assunto de interesse.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-uniclan-slate">
            <h2 className="font-display text-xl font-bold text-uniclan-ink">
              2. Uso das Informações e Compartilhamento
            </h2>
            <p>
              Os dados enviados são utilizados exclusivamente pela equipe de
              atendimento das unidades do Grupo Uniclan (Assis, Bauru,
              Chavantes, Ourinhos e Santa Cruz do Rio Pardo) para prestar
              orientações sobre benefícios, especialidades e adesão. Não
              comercializamos nem compartilhamos seus dados com terceiros alheios
              ao atendimento solicitado.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-uniclan-slate">
            <h2 className="font-display text-xl font-bold text-uniclan-ink">
              3. Cookies e Métricas de Navegação
            </h2>
            <p>
              Este site pode utilizar ferramentas de análise (como Google
              Analytics 4, Google Tag Manager e Meta Pixel) para compreender o
              desempenho das páginas e melhorar a experiência dos visitantes, em
              conformidade com a Lei Geral de Proteção de Dados (Lei nº
              13.709/2018).
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-uniclan-slate">
            <h2 className="font-display text-xl font-bold text-uniclan-ink">
              4. Direitos do Titular
            </h2>
            <p>
              Você pode solicitar a confirmação, atualização ou exclusão de seus
              dados de contato a qualquer momento por meio dos canais oficiais de
              atendimento de nossas unidades.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
