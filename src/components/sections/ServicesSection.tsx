"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  SITE_CONFIG,
  type ServiceCategory,
} from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface ServicesSectionProps {
  isFullPage?: boolean;
}

export function ServicesSection({ isFullPage = false }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("todos");

  const filteredServices =
    activeCategory === "todos"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section
      id="servicos"
      aria-labelledby="services-heading"
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="container">
        <Reveal className="mx-auto max-w-3xl text-center space-y-4">
          <Badge variant="institutional">Nossos Serviços</Badge>
          <h2
            id="services-heading"
            className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold text-uniclan-ink leading-[1.18] tracking-[-0.02em]"
          >
            Tudo o que sua saúde precisa{" "}
            <span className="text-uniclan-red">em um só lugar!</span>
          </h2>
          <ScrollTitleAccent align="center" />
          <p className="text-base sm:text-[1.0625rem] leading-relaxed text-uniclan-slate">
            Conheça algumas das possibilidades de atendimento e benefícios
            disponíveis no Grupo Uniclan para cuidar de toda a sua família.
          </p>
        </Reveal>

        {/* Barra de Filtros por Categoria */}
        <div
          role="tablist"
          aria-label="Filtrar serviços por categoria"
          className="mt-9 flex flex-wrap items-center justify-center gap-2"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-red",
                  isActive
                    ? "text-white"
                    : "text-uniclan-slate bg-uniclan-ivory hover:text-uniclan-ink border border-uniclan-hairline"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="service-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-uniclan-red -z-10"
                  />
                ) : null}
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Grid Centralizado e Responsivo dos 10 Serviços */}
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {filteredServices.map((service) => {
            const serviceWhatsApp = buildWhatsAppUrl(
              SITE_CONFIG.defaultWhatsApp,
              `Olá! Gostaria de saber mais sobre ${service.title} no Grupo Uniclan.`
            );

            return (
              <article
                key={service.id}
                className="group w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)] flex flex-col overflow-hidden rounded-2xl border border-uniclan-hairline bg-white transition-all duration-300 hover:-translate-y-1 hover:border-uniclan-red/35 hover:shadow-elevated"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-uniclan-ivory">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={cn(
                      "object-cover transition-transform duration-500 group-hover:scale-105",
                      service.objectPosition || "object-top"
                    )}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div className="space-y-1.5">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.08em] text-uniclan-red">
                      {service.categoryLabel}
                    </span>
                    <h3 className="font-display text-lg font-bold text-uniclan-ink group-hover:text-uniclan-red transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-uniclan-slate">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-uniclan-hairline/70 flex items-center justify-between">
                    <a
                      href={serviceWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent("service_interest_click", {
                          service: service.title,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-uniclan-red hover:text-uniclan-red-dark transition-colors"
                    >
                      Consultar disponibilidade
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>

                {/* Linha de realce progressiva ao passar o cursor */}
                <span
                  aria-hidden="true"
                  className="h-[3px] w-0 bg-gradient-to-r from-uniclan-red via-uniclan-red-vibrant to-uniclan-yellow transition-all duration-300 group-hover:w-full"
                />
              </article>
            );
          })}
        </div>

        {/* CTA da Seção */}
        <Reveal className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={isFullPage ? "/contato" : "/servicos"}
            onClick={() =>
              trackConversionEvent("cta_click", {
                source: "services_todos_beneficios",
              })
            }
          >
            <Button variant="cta" size="lg" className="px-8">
              {isFullPage
                ? "Quero Aderir aos Benefícios"
                : "Conheça Todos os Benefícios"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/contato">
            <Button variant="outline" size="lg">
              Solicitar contato pela equipe
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
