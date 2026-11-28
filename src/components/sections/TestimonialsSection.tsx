"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TESTIMONIALS } from "@/data/uniclan";
import { cn } from "@/lib/utils";

const CITY_FILTERS = [
  "Todas",
  "Assis",
  "Bauru",
  "Chavantes",
  "Ourinhos",
  "Santa Cruz do Rio Pardo",
] as const;

interface TestimonialsSectionProps {
  mode?: "preview" | "full";
}

export function TestimonialsSection({
  mode = "full",
}: TestimonialsSectionProps) {
  const [selectedCity, setSelectedCity] = useState<string>("Todas");

  const filtered =
    selectedCity === "Todas"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) =>
          t.city.toLowerCase().includes(selectedCity.toLowerCase())
        );

  const visibleItems = mode === "preview" ? filtered.slice(0, 3) : filtered;

  return (
    <section
      id="avaliacoes"
      aria-labelledby="testimonials-heading"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-uniclan-ivory/50 to-white"
    >
      <div className="container">
        <Reveal className="mx-auto max-w-3xl text-center space-y-4">
          <Badge variant="yellow">Avaliações e Depoimentos</Badge>
          <h2
            id="testimonials-heading"
            className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold text-uniclan-ink leading-[1.18] tracking-[-0.02em]"
          >
            O que as famílias dizem sobre o{" "}
            <span className="text-uniclan-red">Grupo Uniclan</span>
          </h2>
          <ScrollTitleAccent align="center" />
          <p className="text-base sm:text-[1.0625rem] leading-[1.65] text-uniclan-slate">
            Relatos reais de quem utiliza nossas consultas, exames, odontologia
            e benefícios no dia a dia nas cinco cidades atendidas.
          </p>
        </Reveal>

        {/* Faixa de Resumo & Filtro por Cidade */}
        <div className="mt-8 flex flex-col items-center gap-5">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-uniclan-hairline bg-white px-5 py-3 shadow-soft">
            <div className="flex items-center gap-1 text-uniclan-yellow">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-uniclan-yellow text-uniclan-yellow"
                />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-bold text-uniclan-ink">
              Atendimento bem avaliado em toda a região
            </span>
            <span className="hidden sm:inline text-uniclan-hairline">|</span>
            <span className="text-xs text-uniclan-slate">
              5 cidades no interior paulista
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar avaliações por unidade"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {CITY_FILTERS.map((city) => {
              const active = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCity(city)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-red",
                    active
                      ? "text-white"
                      : "bg-white text-uniclan-slate border border-uniclan-hairline hover:text-uniclan-ink"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="testimonial-city-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-uniclan-red -z-10"
                    />
                  ) : null}
                  {city}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Centralizados de Depoimentos */}
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {visibleItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.06}
              className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <article className="group h-full rounded-3xl border border-uniclan-hairline bg-white p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-uniclan-red/30 hover:shadow-elevated flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-uniclan-yellow text-uniclan-yellow"
                        />
                      ))}
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-uniclan-red-tint text-uniclan-red">
                      <Quote className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                  </div>

                  <p className="text-sm sm:text-[0.95rem] leading-relaxed text-uniclan-slate">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-uniclan-hairline/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-crimson-editorial font-display text-xs font-extrabold text-white shadow-sm">
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-uniclan-ink truncate">
                        {item.author}
                      </p>
                      <p className="flex items-center gap-1 text-[11px] text-uniclan-slate truncate">
                        <MapPin className="h-3 w-3 text-uniclan-red shrink-0" />
                        {item.city}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-uniclan-ivory px-2.5 py-1 text-[10px] font-semibold text-uniclan-red-dark shrink-0">
                    {item.service}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* CTA direcionando à página dedicada */}
        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {mode === "preview" ? (
            <Link href="/avaliacoes">
              <Button variant="outline" size="lg" className="gap-2">
                Ver todas as avaliações
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : null}
          <Link href="/contato">
            <Button variant="cta" size="lg" className="gap-2">
              Quero cuidar da minha família
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
