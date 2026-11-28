"use client";

import { useRef } from "react";
import { Clock, HeartHandshake, Layers, MapPin } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";
import { DIFFERENTIALS } from "@/data/uniclan";

const DIFFERENTIAL_ICONS = {
  Layers,
  Clock,
  MapPin,
  HeartHandshake,
} as const;

export function DifferentialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "center 45%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });
  const pathStyle = prefersReduced ? undefined : { pathLength: smooth };

  return (
    <section
      id="diferenciais"
      aria-labelledby="differentials-heading"
      className="bg-gradient-to-b from-uniclan-ivory via-uniclan-ivory/40 to-white py-4 sm:py-6"
    >
      <div className="container">
        <div
          ref={containerRef}
          className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-crimson-editorial px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 text-white shadow-elevated"
        >
          {/* Traçado dourado e branco desenhado dinamicamente no scroll */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 480"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            fill="none"
          >
            <motion.path
              d="M -30 95 C 220 185 410 28 650 118 C 870 200 1030 65 1230 125"
              stroke="#F7B500"
              strokeOpacity="0.48"
              strokeWidth="2.2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={pathStyle}
            />
            <motion.path
              d="M -30 390 C 240 285 490 445 770 325 C 970 240 1090 365 1230 295"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.8"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={pathStyle}
            />
            <motion.path
              d="M -20 412 C 260 310 500 465 785 348 C 980 268 1105 385 1235 318"
              stroke="#F7B500"
              strokeOpacity="0.25"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={pathStyle}
            />
          </svg>

          {/* Brilho editorial sutil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-10 h-80 w-80 rounded-full bg-uniclan-yellow/15 blur-3xl"
          />

          <div className="relative">
            <Reveal className="mx-auto max-w-3xl text-center space-y-4">
              <Badge variant="dark">Por que escolher a Uniclan?</Badge>
              <h2
                id="differentials-heading"
                className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold text-white leading-[1.18] tracking-[-0.02em]"
              >
                Mais possibilidades para cuidar de quem você ama.
              </h2>
              <ScrollTitleAccent variant="light" align="center" />
              <p className="text-base sm:text-[1.0625rem] text-white/85 leading-[1.65]">
                Ter acesso a diferentes serviços de saúde pode tornar sua rotina
                mais prática. Com o Grupo Uniclan, você encontra diversas
                possibilidades de atendimento e benefícios para sua família.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DIFFERENTIALS.map((item, idx) => {
                const Icon = DIFFERENTIAL_ICONS[item.iconName];
                return (
                  <Reveal key={item.title} delay={idx * 0.08}>
                    <div className="group h-full rounded-2xl bg-white p-6 text-uniclan-ink shadow-elevated transition-transform duration-300 hover:-translate-y-1.5 flex flex-col items-center text-center justify-between space-y-5">
                      <div className="space-y-4 flex flex-col items-center">
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-uniclan-red-tint text-uniclan-red transition-colors group-hover:bg-uniclan-red group-hover:text-white">
                          <Icon className="h-6 w-6" strokeWidth={1.85} />
                          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-uniclan-yellow font-display text-[10px] font-extrabold text-uniclan-ink">
                            0{idx + 1}
                          </span>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-bold text-uniclan-ink">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-uniclan-slate">
                          {item.description}
                        </p>
                      </div>

                      <div className="h-1 w-12 rounded-full bg-uniclan-yellow transition-all duration-300 group-hover:w-20" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
