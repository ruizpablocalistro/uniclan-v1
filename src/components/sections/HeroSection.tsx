"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { HERO_METRICS } from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";

const METRIC_ICONS = [Stethoscope, MapPin, HeartPulse] as const;

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-clinical-mesh pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      {/* Atmosfera sutil ao fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-uniclan-red/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full bg-uniclan-yellow/[0.08] blur-3xl"
      />

      <div className="container relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Editorial & Conversão */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Card institucional moderno na área da saúde */}
            <div className="inline-flex max-w-full items-center gap-3.5 rounded-2xl border border-white/90 bg-white/85 backdrop-blur-md px-4 py-3 shadow-soft ring-1 ring-uniclan-hairline/70">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-crimson-editorial text-white shadow-sm">
                <HeartPulse className="h-5 w-5" strokeWidth={1.9} />
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-uniclan-yellow"
                />
              </div>

              <div className="min-w-0 space-y-0.5">
                <p className="font-display text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.09em] text-uniclan-red truncate">
                  Grupo Uniclan • Saúde pra toda família
                </p>
                <p className="flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-uniclan-slate">
                  <MapPin
                    className="h-3.5 w-3.5 text-uniclan-emerald shrink-0"
                    strokeWidth={2}
                  />
                  <span>Cuidado integrado em 5 cidades no interior paulista</span>
                </p>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-[2rem] sm:text-[2.55rem] lg:text-[2.9rem] xl:text-[3.15rem] font-bold leading-[1.2] tracking-[-0.02em] text-uniclan-ink"
            >
              Sua família merece{" "}
              <span className="relative inline-block pb-1.5 text-uniclan-red font-extrabold">
                mais saúde, cuidado
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 16"
                  className="pointer-events-none absolute -bottom-0.5 left-0 w-full h-3 overflow-visible"
                  fill="none"
                >
                  <motion.path
                    d="M 2 9 C 90 13 215 3 316 8"
                    stroke="#F7B500"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                  <motion.path
                    d="M 32 14 C 115 16 225 10 302 12"
                    stroke="#C8102E"
                    strokeOpacity="0.38"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </span>{" "}
              e qualidade de vida!
            </h1>

            <p className="text-base sm:text-[1.1rem] leading-[1.7] text-uniclan-slate max-w-xl font-normal">
              Com o Grupo Uniclan você encontra consultas, exames, tratamentos e
              diversos benefícios para cuidar de quem você ama com tranquilidade
              e acolhimento.
            </p>

            {/* CTAs Principais (sem botão extra de WhatsApp) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/servicos"
                onClick={() =>
                  trackConversionEvent("cta_click", {
                    source: "hero_beneficios",
                  })
                }
              >
                <Button
                  variant="cta"
                  size="lg"
                  className="w-full sm:w-auto text-[15px] px-7 h-13"
                >
                  Conheça Nossos Benefícios
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              <Link
                href="/contato"
                onClick={() =>
                  trackConversionEvent("cta_click", {
                    source: "hero_fale_uniclan",
                  })
                }
              >
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto text-[15px] px-7 h-13"
                >
                  Fale com a Uniclan
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Selos rápidos de confiança */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5 text-xs sm:text-sm text-uniclan-slate">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-uniclan-emerald" />
                Atendimento humanizado
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-4 w-4 text-uniclan-red" />
                Adesão simples e sem burocracia
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <HeartHandshake className="h-4 w-4 text-uniclan-yellow" />
                Benefícios para todas as idades
              </span>
            </div>

            {/* Trio de cards modernos de saúde (sem linha divisória reta) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {HERO_METRICS.map((metric, idx) => {
                const Icon = METRIC_ICONS[idx];
                return (
                  <div
                    key={metric.label}
                    className="group rounded-2xl border border-white bg-white/85 backdrop-blur-md p-3.5 sm:p-4 shadow-soft ring-1 ring-uniclan-hairline/60 transition-all duration-200 hover:-translate-y-0.5 hover:ring-uniclan-red/25"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-uniclan-red-tint text-uniclan-red">
                        <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-uniclan-yellow" />
                    </div>
                    <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-uniclan-ink">
                      <AnimatedCounter
                        value={metric.value}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                      />
                    </p>
                    <p className="text-[11px] sm:text-xs font-medium text-uniclan-slate leading-snug mt-0.5">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Coluna Fotográfica Premium */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl bg-white p-2.5 sm:p-3.5 shadow-elevated border border-uniclan-hairline">
              {/* Moldura de traços arquitetônicos animada */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 400"
                className="pointer-events-none absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] -z-10 overflow-visible"
                fill="none"
              >
                <motion.path
                  d="M 465 8 L 574 8 C 584 8 592 16 592 26 L 592 130"
                  stroke="#F7B500"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 1.0,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                <motion.path
                  d="M 135 392 L 26 392 C 16 392 8 384 8 374 L 8 270"
                  stroke="#C8102E"
                  strokeOpacity="0.6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 1.0,
                    delay: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </svg>

              {/* Detalhe decorativo lateral institucional */}
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-20 w-20 rounded-2xl bg-uniclan-yellow/80 -z-10 blur-[1px]"
              />
              <div
                aria-hidden="true"
                className="absolute -left-3 -bottom-3 h-24 w-24 rounded-3xl bg-uniclan-red/15 -z-10"
              />

              <div className="relative aspect-[1672/940] w-full overflow-hidden rounded-2xl bg-uniclan-ivory">
                <Image
                  src="/images/hero-familia.png"
                  alt="Família brasileira reunida e sorridente cuidada pelo Grupo Uniclan"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Barra inferior fora da área dos rostos da família */}
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-2xl bg-uniclan-ivory px-4 py-3 border border-uniclan-hairline/70">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-uniclan-red text-white shadow-sm">
                    <HeartHandshake className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-uniclan-ink leading-tight">
                      Cuidado completo em um só grupo
                    </p>
                    <p className="text-xs text-uniclan-slate">
                      Consultas, exames, odontologia e apoio familiar
                    </p>
                  </div>
                </div>
                <Link
                  href="/unidades"
                  className="inline-flex items-center gap-1 text-xs font-bold text-uniclan-red hover:text-uniclan-red-dark transition-colors shrink-0"
                >
                  Ver 5 unidades
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
