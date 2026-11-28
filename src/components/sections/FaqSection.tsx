"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";
import { FAQS } from "@/data/uniclan";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  isFullPage?: boolean;
}

const STAGE_EFFECTS = [
  {
    tag: "Institucional",
    initial: { opacity: 0, y: 18, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -14, scale: 0.98 },
    bgTint: "from-[#281D22]/75 via-[#321E26]/70 to-[#541C2B]/65",
    glowColor: "rgba(200, 16, 46, 0.22)",
  },
  {
    tag: "Cuidado & Serviços",
    initial: { opacity: 0, x: 24, filter: "blur(4px)" },
    animate: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: { opacity: 0, x: -20, filter: "blur(4px)" },
    bgTint: "from-[#26201E]/75 via-[#30261D]/70 to-[#4E3A1B]/60",
    glowColor: "rgba(247, 181, 0, 0.2)",
  },
  {
    tag: "Atendimento Médico",
    initial: { opacity: 0, scale: 0.95, y: 10 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 1.02, y: -10 },
    bgTint: "from-[#241E22]/75 via-[#2D1F28]/70 to-[#481B2C]/65",
    glowColor: "rgba(225, 29, 46, 0.2)",
  },
  {
    tag: "Adesão & Unidades",
    initial: { opacity: 0, y: -16, filter: "blur(3px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    exit: { opacity: 0, y: 16, filter: "blur(3px)" },
    bgTint: "from-[#1F2523]/75 via-[#222D28]/70 to-[#1D3B30]/60",
    glowColor: "rgba(30, 142, 90, 0.2)",
  },
] as const;

export function FaqSection({ isFullPage = false }: FaqSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeFaq = FAQS[activeIndex] || FAQS[0];
  const activeEffect = STAGE_EFFECTS[activeIndex % STAGE_EFFECTS.length];
  const progressPercent = ((activeIndex + 1) / FAQS.length) * 100;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? FAQS.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === FAQS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="container">
        {/* Cabeçalho centralizado limpo */}
        <Reveal className="mx-auto max-w-2xl text-center space-y-4">
          <Badge variant="institutional">Perguntas Frequentes</Badge>
          <h2
            id="faq-heading"
            className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold text-uniclan-ink leading-[1.18] tracking-[-0.02em]"
          >
            Tire suas dúvidas sobre o{" "}
            <span className="text-uniclan-red">Grupo Uniclan.</span>
          </h2>
          <ScrollTitleAccent align="center" />
          <p className="text-base sm:text-[1.0625rem] leading-[1.65] text-uniclan-slate">
            Selecione uma pergunta abaixo para visualizar as orientações sobre
            atendimento, especialidades, adesão e unidades.
          </p>
        </Reveal>

        {/* Card único translúcido suave com efeitos dinâmicos e texto centralizado */}
        <Reveal delay={0.08} className="mt-12 mx-auto max-w-5xl relative">
          {/* Halo ambiente atrás do vidro translúcido */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-uniclan-red/12 via-uniclan-yellow/10 to-uniclan-red/10 blur-2xl -z-10"
          />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/25 bg-[#241B1F]/88 backdrop-blur-xl shadow-[0_24px_60px_-18px_rgba(36,20,26,0.34)]">
            {/* Barra superior luminosa de progresso */}
            <div className="h-1.5 w-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-uniclan-red/90 via-uniclan-red-vibrant/90 to-uniclan-yellow/90"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Coluna Esquerda: Lista interativa translúcida */}
              <div
                role="tablist"
                aria-label="Lista de perguntas frequentes"
                className="lg:col-span-5 bg-[#2A2024]/65 backdrop-blur-md p-4 sm:p-6 space-y-2 border-b lg:border-b-0 lg:border-r border-white/10"
              >
                {FAQS.map((faq, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={faq.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "relative w-full text-left rounded-2xl px-4 py-3.5 transition-colors duration-200 flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-yellow",
                        isActive
                          ? "text-white"
                          : "text-zinc-200/85 hover:text-white hover:bg-white/[0.06]"
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="faq-luxury-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-uniclan-red/75 to-uniclan-red-dark/70 backdrop-blur-md shadow-md border border-uniclan-yellow/35"
                        />
                      ) : null}

                      <span
                        aria-hidden="true"
                        className={cn(
                          "relative z-10 flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full transition-all",
                          isActive
                            ? "bg-uniclan-yellow ring-4 ring-uniclan-yellow/25 scale-110"
                            : "bg-white/30"
                        )}
                      />

                      <span
                        className={cn(
                          "relative z-10 font-display text-sm leading-snug transition-colors",
                          isActive ? "font-bold text-white" : "font-medium"
                        )}
                      >
                        {faq.question}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Coluna Direita: Palco centralizado translúcido que muda o efeito a cada clique */}
              <div
                role="tabpanel"
                aria-live="polite"
                className={cn(
                  "lg:col-span-7 relative overflow-hidden p-7 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[340px] sm:min-h-[380px] bg-gradient-to-br backdrop-blur-md transition-colors duration-500",
                  activeEffect.bgTint
                )}
              >
                {/* Brilho atmosférico colorido suave que muda a cada clique */}
                <motion.div
                  key={`glow-${activeFaq.id}`}
                  aria-hidden="true"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  style={{ backgroundColor: activeEffect.glowColor }}
                  className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl"
                />

                {/* Traço decorativo em linha dourada e branca redesenhado a cada troca */}
                <svg
                  key={`line-${activeFaq.id}`}
                  aria-hidden="true"
                  viewBox="0 0 380 130"
                  className="pointer-events-none absolute right-0 top-0 h-32 w-80 opacity-85"
                  fill="none"
                >
                  <motion.path
                    d="M 35 18 C 125 70 220 12 365 52"
                    stroke="#F7B500"
                    strokeOpacity="0.6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.path
                    d="M 85 40 C 175 90 250 28 370 72"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>

                {/* Monograma sutil U ao fundo */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute right-6 bottom-20 h-28 w-28 opacity-[0.06]"
                  fill="none"
                >
                  <path
                    d="M25 22V66C25 86 40 100 60 100C80 100 95 86 95 66V22"
                    stroke="#FFFFFF"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M42 26V65C42 76 49 84 60 84C71 84 78 76 78 65V26"
                    stroke="#F7B500"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Conteúdo centralizado */}
                <div className="my-auto py-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFaq.id}
                      initial={prefersReduced ? false : activeEffect.initial}
                      animate={activeEffect.animate}
                      exit={prefersReduced ? undefined : activeEffect.exit}
                      transition={{
                        duration: 0.34,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative flex flex-col items-center text-center space-y-5"
                    >
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-3.5 py-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-uniclan-yellow" />
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.09em] text-uniclan-yellow">
                          {activeEffect.tag} • Grupo Uniclan
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-bold text-white leading-snug max-w-lg">
                        {activeFaq.question}
                      </h3>

                      <p className="text-base sm:text-[1.0625rem] leading-[1.75] text-zinc-100/90 max-w-lg mx-auto">
                        {activeFaq.answer}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Barra inferior de navegação dentro do card */}
                <div className="relative mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Pergunta anterior"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Próxima pergunta"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-uniclan-yellow text-uniclan-ink hover:bg-uniclan-yellow-bright transition-colors shadow-sm"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <div className="hidden sm:flex items-center gap-1.5 pl-2">
                      {FAQS.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          aria-label={`Selecionar ${item.question}`}
                          onClick={() => setActiveIndex(idx)}
                          className={cn(
                            "h-2 rounded-full transition-all duration-300",
                            idx === activeIndex
                              ? "w-6 bg-uniclan-yellow"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {!isFullPage ? (
                      <Link
                        href="/faq"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 hover:text-white transition-colors"
                      >
                        Página de Dúvidas
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : null}
                    <Link
                      href="/contato"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-uniclan-yellow hover:text-uniclan-yellow-bright transition-colors"
                    >
                      Solicitar Atendimento
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
