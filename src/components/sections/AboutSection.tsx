"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AboutSectionProps {
  showPageLink?: boolean;
}

export function AboutSection({ showPageLink = false }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 88%", "center 40%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      id="sobre"
      aria-labelledby="about-heading"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-uniclan-ivory/75"
    >
      {/* Traço arquitetônico contínuo ao fundo acompanhando o scroll */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-auto opacity-75"
        fill="none"
      >
        <motion.path
          d="M -40 280 C 190 120 420 340 660 200 C 890 65 1040 220 1240 130"
          stroke="#C8102E"
          strokeOpacity="0.14"
          strokeWidth="2"
          strokeLinecap="round"
          style={prefersReduced ? undefined : { pathLength: smooth }}
        />
        <motion.path
          d="M -20 310 C 210 150 440 370 680 230 C 910 95 1060 250 1240 160"
          stroke="#F7B500"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
          style={prefersReduced ? undefined : { pathLength: smooth }}
        />
      </svg>

      <div className="container relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Imagem Institucional */}
          <Reveal className="lg:col-span-6">
            <div className="relative rounded-3xl bg-white p-3 shadow-soft border border-uniclan-hairline">
              <div className="relative aspect-[1672/941] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/sobre-atendimento.png"
                  alt="Médico do Grupo Uniclan conversando com paciente em consultório acolhedor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Selo discreto ancorado na base sem obstruir rostos */}
              <div className="mt-3 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 border border-uniclan-hairline">
                <CheckCircle2 className="h-5 w-5 text-uniclan-emerald shrink-0" />
                <p className="text-xs sm:text-sm font-semibold text-uniclan-ink">
                  Atendimento próximo, humano e transparente
                </p>
              </div>
            </div>
          </Reveal>

          {/* Conteúdo Institucional */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <Badge variant="institutional">Sobre o Grupo Uniclan</Badge>

              <h2
                id="about-heading"
                className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold leading-[1.18] tracking-[-0.02em] text-uniclan-ink"
              >
                Saúde pra toda família.{" "}
                <span className="text-uniclan-red">Esse é o nosso compromisso!</span>
              </h2>
              <ScrollTitleAccent />
            </div>

            <div className="relative pl-5 sm:pl-6 max-w-xl space-y-4">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-gradient-to-b from-uniclan-red via-uniclan-red/40 to-uniclan-yellow/75"
              />
              <p className="font-display text-[1.0625rem] sm:text-[1.1875rem] lg:text-[1.25rem] font-medium leading-[1.72] tracking-[-0.012em] text-uniclan-ink/90 text-pretty">
                O Grupo Uniclan oferece diferentes possibilidades de atendimento
                e acesso a serviços de saúde, buscando proporcionar mais
                praticidade, economia e qualidade de vida para você e sua
                família.
              </p>
              <p className="font-display text-[0.975rem] sm:text-[1.0625rem] font-normal leading-[1.8] tracking-[-0.006em] text-uniclan-slate text-pretty">
                Com unidades em diferentes cidades, trabalhamos para aproximar
                os serviços de saúde das pessoas, oferecendo diversas
                especialidades, exames e tratamentos em um só lugar.
              </p>
            </div>

            {showPageLink ? (
              <div className="pt-2">
                <Link href="/sobre">
                  <Button variant="outline" className="gap-2">
                    Conheça nossa história e diferenciais
                    <ArrowRight className="h-4 w-4 text-uniclan-red" />
                  </Button>
                </Link>
              </div>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
