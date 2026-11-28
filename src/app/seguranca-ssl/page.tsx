import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  FileCheck2,
  Lock,
  Server,
  ShieldCheck,
} from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollLineMotif } from "@/components/motion/ScrollLineMotif";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Segurança Digital & Certificado SSL",
  description:
    "Saiba como o Grupo Uniclan protege sua navegação e seus dados com criptografia SSL/TLS (HTTPS), validação de autenticidade e conformidade com a LGPD.",
};

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: "Criptografia de Ponta a Ponta (HTTPS / TLS)",
    description:
      "Toda comunicação entre o seu navegador e os servidores do site trafega cifrada por protocolo TLS moderno, impedindo a leitura ou interceptação das informações em trânsito.",
  },
  {
    icon: ShieldCheck,
    title: "Proteção no Envio de Formulários",
    description:
      "Os dados preenchidos em nossos formulários de contato e solicitação de adesão são transmitidos em canal seguro, com validação técnica e proteção contra envios automatizados.",
  },
  {
    icon: Server,
    title: "Autenticidade e Integridade do Domínio",
    description:
      "O certificado digital SSL garante que você está acessando o ambiente oficial do Grupo Uniclan, assegurando que o conteúdo exibido não sofreu alterações indevidas.",
  },
  {
    icon: FileCheck2,
    title: "Conformidade com a LGPD",
    description:
      "Adotamos o princípio da coleta mínima de dados: solicitamos apenas as informações necessárias para o atendimento das unidades e respeitamos todos os direitos previstos na Lei nº 13.709/2018.",
  },
];

const VERIFICATION_STEPS = [
  {
    step: "01",
    title: "Confira o cadeado na barra do navegador",
    text: "Ao lado do endereço do site, o navegador exibe o ícone de cadeado ou indicador de conexão segura, confirmando que o certificado SSL/TLS está ativo.",
  },
  {
    step: "02",
    title: "Verifique o prefixo HTTPS",
    text: "O endereço oficial inicia sempre com https://, sinalizando que toda a navegação utiliza camada de criptografia ativa.",
  },
  {
    step: "03",
    title: "Inspecione os detalhes do certificado",
    text: "Clicando no ícone de segurança da barra de endereços, você pode visualizar a validade e a autoridade certificadora responsável pela emissão.",
  },
];

export default function SslSecurityPage() {
  return (
    <div className="bg-white">
      <PageBanner
        eyebrow="Segurança Digital • HTTPS & LGPD"
        title="Navegação Protegida por"
        highlight="Certificado SSL"
        description="Transparência e proteção para você e sua família: conheça as camadas de criptografia, integridade e privacidade que protegem seu acesso ao site do Grupo Uniclan."
        breadcrumbLabel="Segurança SSL"
      />

      {/* Resumo Visual com Selo Oficial */}
      <section className="py-12 sm:py-16 bg-uniclan-ivory">
        <div className="container">
          <Reveal>
            <div className="rounded-3xl border border-uniclan-hairline bg-white p-6 sm:p-10 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex flex-col items-center text-center space-y-3">
                <div className="relative rounded-2xl bg-uniclan-ivory/70 border border-uniclan-hairline px-8 py-6">
                  <Image
                    src="/images/selo-ssl-uniclan.png"
                    alt="Selo Oficial Secured SSL Encryption"
                    width={360}
                    height={453}
                    priority
                    className="h-36 sm:h-40 w-auto object-contain mx-auto drop-shadow-sm"
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Conexão Criptografada Ativa
                </span>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-2">
                  <Badge variant="institutional">Padrão Internacional de Segurança</Badge>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-uniclan-ink leading-tight">
                    O que significa o selo{" "}
                    <span className="text-uniclan-red">Secured SSL Encryption</span>?
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-uniclan-slate">
                    O protocolo <strong>SSL/TLS (Secure Sockets Layer / Transport Layer Security)</strong>{" "}
                    cria um túnel criptografado entre o dispositivo do visitante e o servidor do site.
                    Assim, informações pessoais enviadas em formulários de contato e dados de sessão
                    permanecem protegidos contra interceptação ou leitura não autorizada.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {[
                    { label: "Protocolo", value: "HTTPS / TLS 1.3" },
                    { label: "Criptografia", value: "256-bit SSL" },
                    { label: "Autenticação", value: "Domínio Verificado" },
                    { label: "Privacidade", value: "Conformidade LGPD" },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-2xl border border-uniclan-hairline bg-uniclan-ivory/60 p-3.5"
                    >
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-uniclan-slate">
                        {spec.label}
                      </span>
                      <span className="mt-1 block font-display text-sm font-extrabold text-uniclan-ink">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ScrollLineMotif variant="ecg-cross" className="bg-gradient-to-b from-uniclan-ivory to-white" />

      {/* 4 Pilares de Proteção */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container space-y-10">
          <Reveal className="max-w-2xl space-y-3">
            <Badge variant="institutional">Camadas de Proteção</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-uniclan-ink">
              Como protegemos seus dados em cada etapa
            </h2>
            <p className="text-sm sm:text-base text-uniclan-slate leading-relaxed">
              Além do certificado SSL/TLS ativo, aplicamos boas práticas de engenharia web para
              oferecer uma experiência rápida, confiável e segura em todas as unidades.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECURITY_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-uniclan-hairline bg-uniclan-ivory/45 p-6 sm:p-7 space-y-3 hover:border-uniclan-red/30 transition-colors">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-uniclan-red-tint text-uniclan-red">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <h3 className="font-display text-lg font-bold text-uniclan-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-uniclan-slate">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Como o visitante pode conferir no navegador */}
      <section className="py-14 sm:py-18 bg-uniclan-ivory">
        <div className="container space-y-8">
          <Reveal className="max-w-2xl space-y-2">
            <Badge variant="institutional">Verificação Rápida</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-uniclan-ink">
              Como confirmar a segurança no seu navegador
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VERIFICATION_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-uniclan-hairline bg-white p-6 shadow-soft space-y-2.5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-uniclan-yellow text-xs font-extrabold text-uniclan-ink">
                  {s.step}
                </span>
                <h3 className="font-display text-base font-bold text-uniclan-ink">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-uniclan-slate">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-uniclan-hairline bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-soft">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-uniclan-ink">
                Quer saber mais sobre privacidade ou falar com nossa equipe?
              </h3>
              <p className="text-sm text-uniclan-slate">
                Consulte também nossa{" "}
                <Link
                  href="/politica-de-privacidade"
                  className="font-semibold text-uniclan-red hover:underline"
                >
                  Política de Privacidade
                </Link>{" "}
                e os{" "}
                <Link
                  href="/termos-de-uso"
                  className="font-semibold text-uniclan-red hover:underline"
                >
                  Termos de Uso
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/">
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Voltar ao Início
                </Button>
              </Link>
              <Link href="/contato">
                <Button variant="cta">Atendimento Seguro</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
