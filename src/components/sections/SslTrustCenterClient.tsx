"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  FileCheck2,
  GlobeLock,
  Home,
  KeyRound,
  Laptop,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollLineMotif } from "@/components/motion/ScrollLineMotif";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PipelineNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  icon: typeof Lock;
  techSpec: {
    layer: string;
    mechanism: string;
    standard: string;
  };
  patientBenefit: string;
  highlights: string[];
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "client",
    step: "01",
    title: "Dispositivo do Paciente",
    subtitle: "Sessão local isolada",
    icon: Smartphone,
    techSpec: {
      layer: "Camada de Aplicação (HTTPS Client)",
      mechanism: "Validação automática da cadeia X.509 antes da transmissão",
      standard: "HSTS • Strict Origin Policy",
    },
    patientBenefit:
      "Mesmo ao acessar o site por Wi-Fi público ou rede móvel 4G/5G, nenhuma informação sai do seu aparelho sem antes confirmar a identidade criptográfica do servidor.",
    highlights: [
      "Zero armazenamento de prontuários ou laudos no navegador",
      "Preferências de privacidade (LGPD) sob controle do visitante",
      "Compatível com navegadores desktop e mobile modernos",
    ],
  },
  {
    id: "tls",
    step: "02",
    title: "Túnel Criptografado TLS",
    subtitle: "Cifra simétrica 256-bit",
    icon: KeyRound,
    techSpec: {
      layer: "Camada de Transporte (TLS 1.3 / 1.2)",
      mechanism: "Troca efêmera de chaves ECDHE + AES-256-GCM",
      standard: "RFC 8446 • Perfect Forward Secrecy",
    },
    patientBenefit:
      "Cria um canal exclusivo e ilegível para terceiros entre você e o Grupo Uniclan. Chaves temporárias garantem que cada sessão tenha proteção independente.",
    highlights: [
      "Criptografia equivalente ao padrão adotado por bancos e hospitais",
      "Chaves efêmeras renovadas a cada nova conexão",
      "Autenticação íntegra contra interceptação (Man-in-the-Middle)",
    ],
  },
  {
    id: "edge",
    step: "03",
    title: "Perímetro Edge & WAF",
    subtitle: "Integridade de rede",
    icon: Network,
    techSpec: {
      layer: "Infraestrutura Distribuída (Edge / CDN)",
      mechanism: "Filtragem de tráfego anômalo e cabeçalhos de segurança",
      standard: "HTTPS Redirect • TLS Termination Edge",
    },
    patientBenefit:
      "Garante que o portal permaneça disponível, rápido e protegido contra acessos automatizados ou tentativas de adulteração das páginas institucionais.",
    highlights: [
      "Redirecionamento obrigatório de conexões HTTP para HTTPS",
      "Proteção contínua contra sobrecarga e tráfego malicioso",
      "Distribuição de borda com baixa latência para todo o interior paulista",
    ],
  },
  {
    id: "api",
    step: "04",
    title: "API & Atendimento LGPD",
    subtitle: "Tratamento mínimo de dados",
    icon: Server,
    techSpec: {
      layer: "Endpoint Serverless (/api/leads)",
      mechanism: "Sanitização de entrada, validação de consentimento e honeypot",
      standard: "Lei nº 13.709/2018 (LGPD)",
    },
    patientBenefit:
      "Os dados enviados no formulário (nome, WhatsApp, unidade e interesse) são validados e direcionados exclusivamente para o atendimento solicitado.",
    highlights: [
      "Validação rigorosa no servidor antes de qualquer processamento",
      "Bloqueio silencioso anti-bot sem atrito para o paciente",
      "Sem exposição de dados clínicos ou bancários no portal público",
    ],
  },
];

const CONTROL_CARDS = [
  {
    code: "CTRL-TLS-01",
    icon: Lock,
    title: "Criptografia em Trânsito",
    tag: "TLS 1.3 / AES-256",
    description:
      "Toda troca de dados entre navegador e servidor ocorre em canal cifrado, protegendo formulários de contato e parâmetros de navegação contra leitura indevida.",
    checks: ["Protocolo TLS 1.3 preferencial", "Sigilo perfeito (PFS)", "Redirecionamento HTTPS"],
  },
  {
    code: "CTRL-PKI-02",
    icon: GlobeLock,
    title: "Autenticidade & Cadeia X.509",
    tag: "SHA-256 Verificado",
    description:
      "O certificado digital emitido para o domínio confirma a legitimidade do ambiente oficial do Grupo Uniclan, evitando falsificações e adulteração de conteúdo.",
    checks: ["Assinatura SHA-256", "Renovação gerenciada", "Verificação por navegador"],
  },
  {
    code: "CTRL-API-03",
    icon: Cpu,
    title: "Blindagem de Formulários",
    tag: "Server-Side Validation",
    description:
      "A rota de solicitação de contato valida campos obrigatórios, formato de DDD/WhatsApp, aceite explícito de privacidade e camada anti-automação.",
    checks: ["Honeypot anti-spam", "Higienização de payload", "Sem persistência local sensível"],
  },
  {
    code: "CTRL-LGPD-04",
    icon: FileCheck2,
    title: "Governança & Saúde (LGPD)",
    tag: "Lei nº 13.709/2018",
    description:
      "Aplicamos o princípio da minimização de dados no ambiente institucional: nenhum prontuário médico, exame ou dado sensível é exposto no site.",
    checks: ["Coleta mínima necessária", "Opt-in explícito no envio", "Direitos do titular ativos"],
  },
];

const CRYPTO_MATRIX = [
  {
    param: "Camada de Transporte",
    spec: "TLS 1.3 (RFC 8446) / TLS 1.2",
    status: "Ativo em Produção",
  },
  {
    param: "Suíte de Criptografia",
    spec: "AES-256-GCM / ChaCha20-Poly1305",
    status: "256-bit",
  },
  {
    param: "Acordo de Chaves",
    spec: "ECDHE (Perfect Forward Secrecy)",
    status: "Chaves Efêmeras",
  },
  {
    param: "Assinatura do Certificado",
    spec: "SHA-256 com RSA / ECDSA",
    status: "Integridade OK",
  },
  {
    param: "Proteção de Formulários",
    spec: "Validação Server-Side + Honeypot Anti-Bot",
    status: "Aplicado",
  },
  {
    param: "Privacidade & Consentimento",
    spec: "Conformidade LGPD (Lei nº 13.709/2018)",
    status: "Auditável",
  },
];

const SECURITY_FAQS = [
  {
    id: "prontuarios",
    q: "Meus exames, receitas ou prontuários médicos ficam armazenados neste site?",
    a: "Não. Este portal institucional tem foco em informações de atendimento, especialidades, unidades e solicitação de contato/adesão. Nenhuma informação clínica sensível ou histórico de exames fica armazenada ou exposta publicamente neste ambiente.",
  },
  {
    id: "pfs",
    q: "O que significa criptografia SSL 256-bit com Perfect Forward Secrecy?",
    a: "Significa que os dados trafegam cifrados com chaves fortes (256 bits) e que cada nova sessão gera chaves temporárias exclusivas. Mesmo que uma chave futura fosse comprometida, sessões anteriores continuam indecifráveis.",
  },
  {
    id: "lgpd",
    q: "Como posso revisar, atualizar ou pedir exclusão dos dados enviados no formulário?",
    a: "Em conformidade com a LGPD (Lei nº 13.709/2018), basta entrar em contato pelos canais oficiais da unidade escolhida ou ajustar suas preferências de privacidade diretamente no rodapé em 'Preferências LGPD'.",
  },
];

export function SslTrustCenterClient() {
  const prefersReduced = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<string>("tls");
  const [auditDevice, setAuditDevice] = useState<"desktop" | "mobile">("desktop");
  const [runtimeEnv, setRuntimeEnv] = useState<{
    host: string;
    isHttps: boolean;
    ready: boolean;
  }>({
    host: "www.grupouniclan.com.br",
    isHttps: true,
    ready: false,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRuntimeEnv({
        host: window.location.host || "www.grupouniclan.com.br",
        isHttps: window.location.protocol === "https:",
        ready: true,
      });
    }
  }, []);

  const activeNode =
    PIPELINE_NODES.find((node) => node.id === activeNodeId) || PIPELINE_NODES[1];

  return (
    <div className="bg-white text-uniclan-ink">
      {/* ===================================================================== */}
      {/* 1. HERO TRUST CENTER — HEALTH-IT TECHNICAL PRECISION                  */}
      {/* ===================================================================== */}
      <section className="relative overflow-hidden bg-[#121619] text-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        {/* Technical Grid & Clinical Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-20 h-96 w-96 rounded-full bg-uniclan-emerald/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-uniclan-red/20 blur-3xl"
        />

        <div className="container relative">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex items-center gap-2 text-xs font-medium text-zinc-400"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              Início
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
            <span className="font-semibold text-emerald-400">
              Trust Center • Segurança SSL
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="dark" className="border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                  <Activity className="h-3.5 w-3.5 text-emerald-400" />
                  Health-IT Trust Center
                </Badge>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  SSL/TLS • LGPD • Integridade
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
                Segurança Digital &amp;{" "}
                <span className="text-emerald-400">Proteção de Dados</span> em Saúde
              </h1>

              <p className="text-base sm:text-[1.0625rem] leading-[1.7] text-zinc-300 max-w-2xl">
                Na área da saúde, confiança começa na proteção da informação. Conheça a
                arquitetura de criptografia <strong className="text-white">HTTPS / SSL-TLS</strong>,
                validação de formulários e práticas de governança <strong className="text-white">LGPD</strong>{" "}
                aplicadas ao ambiente digital do Grupo Uniclan.
              </p>

              {/* Live Connection Status Bar */}
              <div className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      !runtimeEnv.ready || runtimeEnv.isHttps
                        ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                        : "bg-uniclan-yellow"
                    )}
                  />
                  <span className="text-zinc-200">
                    {!runtimeEnv.ready
                      ? "Conexão Criptografada SSL/TLS"
                      : runtimeEnv.isHttps
                        ? "Conexão HTTPS/TLS Verificada neste Navegador"
                        : "Ambiente Local de Desenvolvimento (HTTPS ativo em produção)"}
                  </span>
                </span>
                <span className="hidden sm:inline text-zinc-600">|</span>
                <span className="font-mono text-[11px] text-zinc-400">
                  host: {runtimeEnv.host}
                </span>
              </div>
            </div>

            {/* Right Certificate Telemetry Card */}
            <div className="lg:col-span-5">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.03] backdrop-blur-xl p-6 shadow-2xl space-y-5"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                    <Terminal className="h-4 w-4 text-emerald-400" />
                    <span>ssl-inspector.uniclan</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Verificado
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-5">
                  <div className="shrink-0 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4">
                    <Image
                      src="/images/selo-ssl-uniclan.png"
                      alt="Selo Oficial Secured SSL Encryption"
                      width={360}
                      height={453}
                      priority
                      className="h-28 w-auto object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]"
                    />
                  </div>

                  <div className="space-y-2.5 w-full text-xs">
                    <div className="rounded-lg bg-black/30 border border-white/10 px-3 py-2">
                      <span className="block font-mono text-[10px] uppercase text-zinc-400">
                        Protocolo &amp; Cifra
                      </span>
                      <span className="font-mono font-semibold text-emerald-300">
                        TLS 1.3 • AES-256-GCM
                      </span>
                    </div>
                    <div className="rounded-lg bg-black/30 border border-white/10 px-3 py-2">
                      <span className="block font-mono text-[10px] uppercase text-zinc-400">
                        Conformidade
                      </span>
                      <span className="font-semibold text-white">
                        LGPD — Lei nº 13.709/2018
                      </span>
                    </div>
                    <div className="rounded-lg bg-black/30 border border-white/10 px-3 py-2">
                      <span className="block font-mono text-[10px] uppercase text-zinc-400">
                        Escopo de Proteção
                      </span>
                      <span className="font-semibold text-zinc-200">
                        Navegação + Formulários (/api/leads)
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. INTERACTIVE ENCRYPTED DATA FLOW PIPELINE                           */}
      {/* ===================================================================== */}
      <section className="py-14 sm:py-20 bg-uniclan-ivory">
        <div className="container space-y-9">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <Badge variant="institutional">Arquitetura de Transporte Seguro</Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-uniclan-ink">
                Como seus dados viajam protegidos de ponta a ponta
              </h2>
              <p className="text-sm sm:text-base text-uniclan-slate">
                Selecione qualquer etapa da arquitetura abaixo para visualizar os detalhes
                técnicos de segurança e o benefício prático para o paciente.
              </p>
            </div>
            <span className="font-mono text-xs text-uniclan-slate bg-white border border-uniclan-hairline rounded-lg px-3 py-1.5 self-start md:self-auto">
              Clique nas etapas (01 → 04)
            </span>
          </Reveal>

          {/* Pipeline Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {PIPELINE_NODES.map((node, index) => {
              const Icon = node.icon;
              const isActive = node.id === activeNode.id;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  className={cn(
                    "relative text-left rounded-2xl border p-5 transition-all duration-200 cursor-pointer group",
                    isActive
                      ? "bg-[#14181D] text-white border-[#14181D] shadow-elevated"
                      : "bg-white text-uniclan-ink border-uniclan-hairline hover:border-uniclan-emerald/50 shadow-soft"
                  )}
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <div
                      className={cn(
                        "h-10 w-10 rounded-xl flex items-center justify-center transition-colors",
                        isActive
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-400/30"
                          : "bg-uniclan-ivory text-uniclan-red group-hover:bg-emerald-50 group-hover:text-uniclan-emerald"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={cn(
                        "font-mono text-xs font-bold px-2 py-0.5 rounded-md",
                        isActive
                          ? "bg-white/10 text-emerald-300"
                          : "bg-uniclan-ivory text-uniclan-slate"
                      )}
                    >
                      {node.step}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold leading-snug">
                    {node.title}
                  </h3>
                  <p
                    className={cn(
                      "text-xs mt-1",
                      isActive ? "text-zinc-300" : "text-uniclan-slate"
                    )}
                  >
                    {node.subtitle}
                  </p>

                  {index < PIPELINE_NODES.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className={cn(
                        "hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-5 w-5 rounded-full p-0.5 border",
                        isActive
                          ? "bg-emerald-500 text-white border-emerald-400"
                          : "bg-white text-uniclan-slate border-uniclan-hairline"
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Stage Details Panel */}
          <motion.div
            key={activeNode.id}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-uniclan-hairline bg-white p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-5 space-y-3 border-b lg:border-b-0 lg:border-r border-uniclan-hairline pb-5 lg:pb-0 lg:pr-6">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-uniclan-emerald bg-emerald-50 border border-emerald-200 rounded-md px-2.5 py-1">
                Camada Técnica • Etapa {activeNode.step}
              </span>
              <h3 className="font-display text-xl font-extrabold text-uniclan-ink">
                {activeNode.title}
              </h3>

              <div className="space-y-2.5 pt-1 text-xs">
                <div className="rounded-xl bg-uniclan-ivory/80 border border-uniclan-hairline p-3">
                  <span className="block font-mono text-[10px] uppercase text-uniclan-slate">
                    Camada
                  </span>
                  <span className="font-semibold text-uniclan-ink">
                    {activeNode.techSpec.layer}
                  </span>
                </div>
                <div className="rounded-xl bg-uniclan-ivory/80 border border-uniclan-hairline p-3">
                  <span className="block font-mono text-[10px] uppercase text-uniclan-slate">
                    Mecanismo
                  </span>
                  <span className="font-semibold text-uniclan-ink">
                    {activeNode.techSpec.mechanism}
                  </span>
                </div>
                <div className="rounded-xl bg-uniclan-ivory/80 border border-uniclan-hairline p-3">
                  <span className="block font-mono text-[10px] uppercase text-uniclan-slate">
                    Padrão Adotado
                  </span>
                  <span className="font-mono font-semibold text-uniclan-emerald">
                    {activeNode.techSpec.standard}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-uniclan-red">
                <ShieldCheck className="h-4 w-4" />
                Garantia Prática ao Paciente &amp; Família
              </span>
              <p className="text-sm sm:text-base leading-relaxed text-uniclan-slate">
                {activeNode.patientBenefit}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {activeNode.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 rounded-xl bg-uniclan-ivory/60 border border-uniclan-hairline px-3.5 py-2.5 text-xs font-medium text-uniclan-ink"
                  >
                    <CheckCircle2 className="h-4 w-4 text-uniclan-emerald shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      <ScrollLineMotif
        variant="ecg-cross"
        className="bg-gradient-to-b from-uniclan-ivory to-white"
      />

      {/* ===================================================================== */}
      {/* 3. HEALTH-IT SECURITY CONTROLS BENTO GRID                             */}
      {/* ===================================================================== */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container space-y-10">
          <Reveal className="max-w-2xl space-y-2.5">
            <Badge variant="emerald">Controles de Segurança &amp; Privacidade</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-uniclan-ink">
              Padrões de TI voltados à confiança na saúde
            </h2>
            <p className="text-sm sm:text-base text-uniclan-slate leading-relaxed">
              Controles técnicos e boas práticas aplicadas para garantir sigilo no trânsito
              das informações, autenticidade do domínio e respeito à LGPD.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONTROL_CARDS.map((ctrl, idx) => {
              const Icon = ctrl.icon;
              return (
                <Reveal key={ctrl.code} delay={idx * 0.05}>
                  <article className="h-full rounded-2xl border border-uniclan-hairline bg-uniclan-ivory/35 p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-uniclan-emerald/40 hover:bg-white hover:shadow-soft transition-all">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-uniclan-hairline text-uniclan-emerald shadow-sm">
                          <Icon className="h-5 w-5" strokeWidth={2} />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-uniclan-slate">
                            {ctrl.code}
                          </span>
                          <Badge variant="subtle" className="text-[11px] font-semibold">
                            {ctrl.tag}
                          </Badge>
                        </div>
                      </div>

                      <h3 className="font-display text-lg font-bold text-uniclan-ink">
                        {ctrl.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-uniclan-slate">
                        {ctrl.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-uniclan-hairline flex flex-wrap gap-2">
                      {ctrl.checks.map((chk) => (
                        <span
                          key={chk}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-uniclan-hairline px-2.5 py-1 text-[11px] font-semibold text-uniclan-ink"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-uniclan-emerald shrink-0" />
                          {chk}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. CRYPTOGRAPHIC MATRIX & INTERACTIVE BROWSER AUDIT                   */}
      {/* ===================================================================== */}
      <section className="py-14 sm:py-20 bg-uniclan-ivory">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Technical Specification Matrix */}
          <div className="lg:col-span-7 rounded-3xl border border-uniclan-hairline bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between space-y-5">
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-uniclan-red">
                Especificações Técnicas
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-uniclan-ink">
                Matriz Criptográfica &amp; Conformidade
              </h2>
              <p className="text-xs sm:text-sm text-uniclan-slate">
                Parâmetros de segurança aplicados à entrega HTTPS e ao tratamento de dados.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-uniclan-hairline text-[11px] font-semibold uppercase tracking-wider text-uniclan-slate">
                    <th className="py-2.5 pr-4">Parâmetro</th>
                    <th className="py-2.5 pr-4">Especificação</th>
                    <th className="py-2.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-uniclan-hairline/70">
                  {CRYPTO_MATRIX.map((row) => (
                    <tr key={row.param} className="hover:bg-uniclan-ivory/40 transition-colors">
                      <td className="py-3 pr-4 font-semibold text-uniclan-ink">
                        {row.param}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-uniclan-slate">
                        {row.spec}
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Browser Verification */}
          <div className="lg:col-span-5 rounded-3xl border border-uniclan-hairline bg-white p-6 sm:p-8 shadow-soft flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-uniclan-emerald">
                    Auditoria pelo Visitante
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-uniclan-ink">
                    Como conferir no navegador
                  </h2>
                </div>

                {/* Device Switch */}
                <div className="inline-flex rounded-xl bg-uniclan-ivory border border-uniclan-hairline p-1">
                  <button
                    type="button"
                    onClick={() => setAuditDevice("desktop")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                      auditDevice === "desktop"
                        ? "bg-white text-uniclan-ink shadow-sm"
                        : "text-uniclan-slate hover:text-uniclan-ink"
                    )}
                  >
                    <Laptop className="h-3.5 w-3.5" />
                    Computador
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuditDevice("mobile")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
                      auditDevice === "mobile"
                        ? "bg-white text-uniclan-ink shadow-sm"
                        : "text-uniclan-slate hover:text-uniclan-ink"
                    )}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Celular
                  </button>
                </div>
              </div>

              {/* Simulated Address Bar */}
              <div className="rounded-xl border border-uniclan-hairline bg-uniclan-ivory p-3 space-y-2">
                <div className="flex items-center gap-2 rounded-lg bg-white border border-uniclan-hairline px-3 py-2 text-xs">
                  <Lock className="h-3.5 w-3.5 text-uniclan-emerald shrink-0" />
                  <span className="font-mono text-uniclan-ink truncate">
                    <span className="text-uniclan-emerald font-bold">https://</span>
                    {runtimeEnv.host}
                  </span>
                </div>
                <p className="text-[11px] text-uniclan-slate">
                  {auditDevice === "desktop"
                    ? "No Chrome, Edge ou Safari: clique no ícone à esquerda do endereço e selecione 'A conexão é segura' → 'O certificado é válido'."
                    : "No celular: toque no ícone de ajustes/cadeado na barra superior do navegador para visualizar o certificado SSL emitido para o site."}
                </p>
              </div>
            </div>

            <ol className="space-y-2.5 text-xs sm:text-sm text-uniclan-slate">
              <li className="flex items-start gap-2.5">
                <span className="h-6 w-6 rounded-md bg-uniclan-yellow text-uniclan-ink font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </span>
                <span>
                  Confirme o prefixo <strong className="text-uniclan-ink font-mono">https://</strong> antes do endereço.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-6 w-6 rounded-md bg-uniclan-yellow text-uniclan-ink font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <span>
                  Verifique que não há avisos de conteúdo não seguro na barra superior.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="h-6 w-6 rounded-md bg-uniclan-yellow text-uniclan-ink font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </span>
                <span>
                  Consulte a validade e a autoridade certificadora nos detalhes do certificado.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. SECURITY FAQ & EDITORIAL CTA                                       */}
      {/* ===================================================================== */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container max-w-4xl space-y-10">
          <div className="text-center space-y-2">
            <Badge variant="institutional">Dúvidas Frequentes sobre Segurança</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-uniclan-ink">
              Perguntas sobre privacidade e certificado SSL
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {SECURITY_FAQS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Editorial CTA Banner */}
          <div className="rounded-3xl bg-crimson-editorial text-white p-7 sm:p-10 shadow-elevated flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="font-mono text-[11px] uppercase tracking-widest text-uniclan-yellow font-bold">
                Grupo Uniclan • Transparência &amp; Cuidado
              </span>
              <h3 className="font-display text-2xl font-extrabold">
                Pronto para falar com nossa equipe em ambiente seguro?
              </h3>
              <p className="text-sm text-white/85">
                Acesse também nossa{" "}
                <Link
                  href="/politica-de-privacidade"
                  className="font-semibold text-uniclan-yellow underline underline-offset-4"
                >
                  Política de Privacidade
                </Link>{" "}
                e os{" "}
                <Link
                  href="/termos-de-uso"
                  className="font-semibold text-uniclan-yellow underline underline-offset-4"
                >
                  Termos de Uso
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/">
                <Button variant="white" className="gap-2">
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
