"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  ChevronLeft,
  ChevronRight,
  Eye,
  HeartHandshake,
  HeartPulse,
  PlusCircle,
  Scissors,
  Search,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Users,
  Utensils,
  Wind,
} from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  SITE_CONFIG,
  SPECIALTIES,
  SPECIALTY_HIGHLIGHT_PHOTOS,
  type SpecialtyItem,
} from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/utils";

const SPECIALTY_ICON_MAP: Record<SpecialtyItem["iconName"], typeof Stethoscope> =
  {
    Stethoscope,
    HeartPulse,
    Bone,
    Sparkles,
    Eye,
    HeartHandshake,
    Activity,
    Baby,
    Brain,
    Users,
    ShieldAlert,
    Wind,
    Utensils,
    Scissors,
  };

interface SpecialtiesSectionProps {
  isFullPage?: boolean;
}

export function SpecialtiesSection({
  isFullPage = false,
}: SpecialtiesSectionProps) {
  const [query, setQuery] = useState("");
  const carouselRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredSpecialties = normalizedQuery
    ? SPECIALTIES.filter(
        (s) =>
          s.name.toLowerCase().includes(normalizedQuery) ||
          s.focus.toLowerCase().includes(normalizedQuery)
      )
    : SPECIALTIES;

  const scrollCarousel = (direction: "prev" | "next") => {
    if (!carouselRef.current) return;
    const distance = direction === "next" ? 280 : -280;
    carouselRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  const wantToKnowMoreUrl = buildWhatsAppUrl(
    SITE_CONFIG.defaultWhatsApp,
    "Olá! Gostaria de consultar a relação completa de especialidades médicas e horários na minha unidade."
  );

  return (
    <section
      id="especialidades"
      aria-labelledby="specialties-heading"
      className="py-16 sm:py-20 lg:py-24 bg-uniclan-ivory"
    >
      <div className="container space-y-12">
        {/* Topo Split: Texto Institucional + Vitrine Fotográfica */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 space-y-5">
            <Badge variant="institutional">Especialidades Médicas</Badge>
            <h2
              id="specialties-heading"
              className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold leading-[1.18] tracking-[-0.02em] text-uniclan-ink"
            >
              Mais de 20 especialidades para{" "}
              <span className="text-uniclan-red">cuidar de você!</span>
            </h2>
            <ScrollTitleAccent />
            <p className="text-base sm:text-[1.0625rem] leading-relaxed text-uniclan-slate">
              Encontre diferentes áreas de atendimento e tenha mais
              possibilidades para acompanhar sua saúde em todas as fases da
              vida.
            </p>

            {/* Busca rápida */}
            <div className="relative mt-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-uniclan-slate/70" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar especialidade (ex: Cardiologista, Pediatra...)"
                aria-label="Buscar especialidade médica"
                className="pl-10 bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={isFullPage ? "/contato" : "/especialidades"}
                onClick={() =>
                  trackConversionEvent("cta_click", {
                    source: "especialidades_quero_saber_mais",
                  })
                }
              >
                <Button variant="primary" size="lg">
                  {isFullPage
                    ? "Solicitar Agenda na Unidade"
                    : "Quero Saber Mais"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Reveal>

          {/* Vitrine 2x2 com fotografias reais de especialidades */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {SPECIALTY_HIGHLIGHT_PHOTOS.map((photo) => (
                <div
                  key={photo.title}
                  className="group relative aspect-[3/2] overflow-hidden rounded-2xl border border-white bg-white shadow-soft"
                >
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 sm:p-4">
                    <p className="font-display text-xs sm:text-sm font-bold text-white">
                      {photo.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Controles do Carrossel no Mobile */}
        <div className="flex items-center justify-between md:hidden">
          <p className="text-xs font-semibold text-uniclan-slate">
            Deslize para explorar as especialidades
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel("prev")}
              aria-label="Especialidades anteriores"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-uniclan-hairline bg-white text-uniclan-ink hover:border-uniclan-red"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              aria-label="Próximas especialidades"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-uniclan-hairline bg-white text-uniclan-ink hover:border-uniclan-red"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Carrossel Horizontal em Mobile / Grade Centralizada em Tablet e Desktop */}
        <div
          ref={carouselRef}
          className="flex md:flex-wrap md:justify-center gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
        >
          {filteredSpecialties.map((specialty) => {
            const Icon = SPECIALTY_ICON_MAP[specialty.iconName];
            return (
              <div
                key={specialty.id}
                className="group min-w-[235px] sm:min-w-[250px] md:min-w-0 md:w-[calc(33.333%-0.67rem)] lg:w-[calc(25%-0.75rem)] xl:w-[calc(20%-0.8rem)] snap-start rounded-2xl border border-uniclan-hairline bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-uniclan-red/35 hover:shadow-soft flex flex-col items-center text-center justify-between"
              >
                <div className="space-y-3 flex flex-col items-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-uniclan-red-tint text-uniclan-red transition-colors group-hover:bg-uniclan-red group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <h3 className="font-display text-base font-bold text-uniclan-ink">
                    {specialty.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-uniclan-slate">
                    {specialty.focus}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Card transparente de consulta às demais especialidades (alinhado ao briefing) */}
          <a
            href={wantToKnowMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("whatsapp_click", {
                source: "especialidades_card_outras",
              })
            }
            className="min-w-[235px] sm:min-w-[250px] md:min-w-0 md:w-[calc(33.333%-0.67rem)] lg:w-[calc(25%-0.75rem)] xl:w-[calc(20%-0.8rem)] snap-start rounded-2xl border-2 border-dashed border-uniclan-red/35 bg-uniclan-red-tint/40 p-5 transition-all duration-200 hover:bg-uniclan-red-tint hover:border-uniclan-red flex flex-col items-center text-center justify-between"
          >
            <div className="space-y-3 flex flex-col items-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-uniclan-red text-white">
                <PlusCircle className="h-5 w-5" strokeWidth={1.85} />
              </span>
              <h3 className="font-display text-base font-bold text-uniclan-red-dark">
                Outras especialidades
              </h3>
              <p className="text-xs leading-relaxed text-uniclan-slate">
                Consulte a relação atualizada e a disponibilidade em sua unidade
                com nossa equipe.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-uniclan-red">
              Consultar no WhatsApp
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>

        {filteredSpecialties.length === 0 ? (
          <div className="rounded-2xl border border-uniclan-hairline bg-white p-6 text-center space-y-3">
            <p className="text-sm text-uniclan-slate">
              Não encontrou a especialidade &ldquo;{query}&rdquo; na lista
              principal? Nossa equipe informa a disponibilidade atualizada na
              sua unidade.
            </p>
            <a
              href={buildWhatsAppUrl(
                SITE_CONFIG.defaultWhatsApp,
                `Olá! Gostaria de verificar se o Grupo Uniclan atende a especialidade: ${query}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" size="sm">
                Consultar disponibilidade pelo WhatsApp
              </Button>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
