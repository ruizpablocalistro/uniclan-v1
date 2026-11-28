"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  FileCheck2,
  MessageCircle,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HOW_IT_WORKS_STEPS } from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";

const STEP_ICONS = {
  MessageCircle,
  FileCheck2,
  CalendarCheck2,
} as const;

export function HowItWorksSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "center 45%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });
  const dotOpacity = useTransform(smooth, [0.15, 0.9], [0.25, 1]);

  return (
    <section
      id="como-funciona"
      aria-labelledby="how-heading"
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center space-y-4">
          <Badge variant="yellow">Como Funciona</Badge>
          <h2
            id="how-heading"
            className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold text-uniclan-ink leading-[1.18] tracking-[-0.02em]"
          >
            Fazer parte do Grupo Uniclan{" "}
            <span className="text-uniclan-red">é simples!</span>
          </h2>
          <ScrollTitleAccent align="center" />
          <p className="text-base sm:text-[1.0625rem] leading-[1.65] text-uniclan-slate">
            Em apenas três etapas práticas você conhece as condições e passa a
            contar com nossos benefícios de saúde para sua família.
          </p>
        </Reveal>

        <div ref={timelineRef} className="relative mt-14">
          {/* Arco SVG dinâmico ligado ao scroll entre os 3 passos */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 100"
            className="hidden lg:block pointer-events-none absolute top-4 left-[14%] right-[14%] w-[72%] h-24 overflow-visible"
            fill="none"
          >
            <path
              d="M 10 52 C 165 10 285 10 450 52 C 615 94 735 94 890 52"
              stroke="#EAE5E0"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <motion.path
              d="M 10 52 C 165 10 285 10 450 52 C 615 94 735 94 890 52"
              stroke="url(#how-conduit-grad)"
              strokeWidth="3"
              strokeLinecap="round"
              style={prefersReduced ? undefined : { pathLength: smooth }}
            />
            <motion.circle
              cx="450"
              cy="52"
              r="6"
              fill="#F7B500"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              style={prefersReduced ? undefined : { opacity: dotOpacity }}
            />
            <defs>
              <linearGradient
                id="how-conduit-grad"
                x1="0"
                y1="52"
                x2="900"
                y2="52"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C8102E" />
                <stop offset="55%" stopColor="#E11D2E" />
                <stop offset="100%" stopColor="#F7B500" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 relative">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[item.iconName];
              return (
                <Reveal key={item.step} delay={idx * 0.12}>
                  <div className="group relative flex flex-col items-center text-center rounded-3xl border border-uniclan-hairline bg-uniclan-ivory/50 p-7 sm:p-8 transition-all duration-300 hover:bg-white hover:shadow-elevated hover:border-uniclan-red/35 h-full">
                    <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-soft border border-uniclan-hairline transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-8 w-8 text-uniclan-red" />
                      <span className="absolute -right-2.5 -top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-uniclan-yellow font-display text-xs font-extrabold text-uniclan-ink shadow-sm">
                        {item.step}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-widest text-uniclan-red mb-1.5">
                      Passo {idx + 1}
                    </span>
                    <h3 className="font-display text-xl font-bold text-uniclan-ink mb-3">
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

        <Reveal className="mt-12 text-center">
          <Link
            href="/contato"
            onClick={() =>
              trackConversionEvent("cta_click", {
                source: "how_it_works_quero_fazer_parte",
              })
            }
          >
            <Button variant="cta" size="lg" className="px-8">
              Quero Fazer Parte
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
