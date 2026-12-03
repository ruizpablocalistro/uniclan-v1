"use client";

import { useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { RegionalMapSvg } from "@/components/sections/RegionalMapSvg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UNITS } from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl, cn, toTelHref } from "@/lib/utils";

export function UnitsSection() {
  const prefersReduced = useReducedMotion();
  const [selectedUnitId, setSelectedUnitId] = useState<string>(UNITS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeIndex = Math.max(
    0,
    UNITS.findIndex((u) => u.id === selectedUnitId)
  );
  const activeUnit = UNITS[activeIndex] || UNITS[0];

  function handleCycleUnit(dir: -1 | 1) {
    const nextIdx = (activeIndex + dir + UNITS.length) % UNITS.length;
    setSelectedUnitId(UNITS[nextIdx].id);
  }

  async function handleCopyAddress(unitId: string, address: string, city: string) {
    try {
      await navigator.clipboard.writeText(`${address} — ${city}/SP`);
      setCopiedId(unitId);
      setTimeout(() => {
        setCopiedId((prev) => (prev === unitId ? null : prev));
      }, 2000);
    } catch {
      // Clipboard indisponível em contextos sem permissão
    }
  }

  const activeWhatsAppUrl = buildWhatsAppUrl(
    activeUnit.whatsappDigits,
    `Olá! Gostaria de informações sobre atendimento e adesão na unidade ${activeUnit.city} do Grupo Uniclan.`
  );

  return (
    <section
      id="unidades"
      aria-labelledby="units-heading"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-uniclan-ivory/80 via-uniclan-ivory/75 to-white"
    >
      <div className="container space-y-10">
        <Reveal className="mx-auto max-w-3xl text-center space-y-4">
          <h2
            id="units-heading"
            className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold text-uniclan-ink leading-[1.18] tracking-[-0.02em]"
          >
            Sempre tem uma Uniclan{" "}
            <span className="text-uniclan-red">perto de você!</span>
          </h2>
          <ScrollTitleAccent align="center" />
          <p className="text-base sm:text-[1.0625rem] leading-relaxed text-uniclan-slate">
            Estamos presentes em cinco cidades para aproximar você e sua
            família dos nossos serviços. Selecione uma unidade no mapa ou fale
            diretamente pelo WhatsApp.
          </p>
        </Reveal>

        {/* Palco Principal Equilibrado: Mapa (7 cols) + Card Spotlight da Unidade Ativa (5 cols) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7">
            <RegionalMapSvg
              selectedUnitId={selectedUnitId}
              onSelectUnit={setSelectedUnitId}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <article className="relative flex-1 overflow-hidden rounded-3xl border border-uniclan-red/25 bg-white p-6 sm:p-7 shadow-elevated flex flex-col justify-between gap-6">
              {/* Brilho sutil decorativo no canto */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-uniclan-red/10 blur-2xl"
              />

              <div className="relative space-y-5">
                {/* Topo do Card em Destaque: Indicador Interativo Deslizante + Navegação Rápida */}
                <div className="flex items-center justify-between gap-2 border-b border-uniclan-hairline pb-4">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <div
                      role="tablist"
                      aria-label="Indicador das 5 unidades"
                      className="inline-flex items-center gap-1.5 rounded-full bg-uniclan-ivory/90 border border-uniclan-hairline p-1"
                    >
                      {UNITS.map((unit) => {
                        const isActive = unit.id === activeUnit.id;
                        return (
                          <button
                            key={unit.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`Selecionar ${unit.city}`}
                            onClick={() => setSelectedUnitId(unit.id)}
                            className={cn(
                              "relative h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-red",
                              isActive
                                ? "w-8"
                                : "w-2.5 bg-uniclan-red/20 hover:bg-uniclan-red/40"
                            )}
                          >
                            {isActive ? (
                              <motion.span
                                layoutId="spotlight-unit-slider"
                                transition={{
                                  layout: {
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 30,
                                  },
                                  backgroundPosition: {
                                    duration: 3.8,
                                    repeat: Infinity,
                                    ease: "linear",
                                  },
                                }}
                                animate={
                                  prefersReduced
                                    ? undefined
                                    : { backgroundPosition: ["0% 50%", "200% 50%"] }
                                }
                                className="absolute inset-0 rounded-full"
                                style={{
                                  backgroundImage:
                                    "linear-gradient(90deg, #C8102E 0%, #F7B500 50%, #C8102E 100%)",
                                  backgroundSize: "200% 100%",
                                }}
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                    {activeUnit.badge ? (
                      <Badge variant="yellow" className="text-[11px] py-0.5 px-2.5">
                        {activeUnit.badge}
                      </Badge>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCycleUnit(-1)}
                      aria-label="Unidade anterior"
                      className="h-8 w-8 rounded-lg border border-uniclan-hairline bg-uniclan-ivory/60 hover:bg-uniclan-red-tint hover:text-uniclan-red flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCycleUnit(1)}
                      aria-label="Próxima unidade"
                      className="h-8 w-8 rounded-lg border border-uniclan-hairline bg-uniclan-ivory/60 hover:bg-uniclan-red-tint hover:text-uniclan-red flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeUnit.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-5"
                  >
                    {/* Cidade & Endereço */}
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-uniclan-slate">
                            {activeUnit.neighborhood
                              ? `${activeUnit.neighborhood} • ${activeUnit.state}`
                              : `Interior Paulista • ${activeUnit.state}`}
                          </span>
                          <h3 className="font-display text-2xl sm:text-[1.7rem] font-extrabold text-uniclan-ink leading-tight mt-0.5">
                            {activeUnit.city}
                          </h3>
                        </div>

                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-uniclan-red text-white shadow-sm">
                          <MapPin className="h-5 w-5" />
                        </span>
                      </div>

                      <div className="rounded-2xl bg-uniclan-ivory/80 border border-uniclan-hairline p-4 flex items-start justify-between gap-3">
                        <p className="text-sm leading-relaxed text-uniclan-ink font-medium">
                          {activeUnit.address}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyAddress(
                              activeUnit.id,
                              activeUnit.address,
                              activeUnit.city
                            )
                          }
                          title="Copiar endereço"
                          className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-uniclan-hairline bg-white px-2.5 py-1.5 text-[11px] font-semibold text-uniclan-slate hover:text-uniclan-red hover:border-uniclan-red/40 transition-colors cursor-pointer"
                        >
                          {copiedId === activeUnit.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-uniclan-emerald" />
                              <span className="text-uniclan-emerald">Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Telefones Diretos */}
                    <div className="space-y-2">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-uniclan-slate">
                        {activeUnit.phoneNote
                          ? `Telefones (${activeUnit.phoneNote.toLowerCase()})`
                          : "Canais Telefônicos"}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {activeUnit.phones.map((phone) => (
                          <a
                            key={phone}
                            href={toTelHref(phone)}
                            onClick={() =>
                              trackConversionEvent("phone_click", {
                                unit: activeUnit.city,
                                phone,
                              })
                            }
                            className="inline-flex items-center gap-2 rounded-xl border border-uniclan-hairline bg-white px-3.5 py-2 text-sm font-bold text-uniclan-ink hover:border-uniclan-red hover:text-uniclan-red transition-colors"
                          >
                            <Phone className="h-3.5 w-3.5 text-uniclan-red" />
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* CTAs Principais */}
              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-uniclan-hairline">
                <a
                  href={activeUnit.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent("maps_click", {
                      unit: activeUnit.city,
                    })
                  }
                >
                  <Button variant="outline" className="w-full gap-2">
                    <Navigation className="h-4 w-4 text-uniclan-red" />
                    Ver no Google Maps
                  </Button>
                </a>

                <a
                  href={activeWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent("whatsapp_click", {
                      unit: activeUnit.city,
                      source: "unit_spotlight",
                    })
                  }
                >
                  <Button variant="whatsapp" className="w-full gap-2">
                    <WhatsAppIcon className="h-4 w-4" />
                    Falar no WhatsApp
                  </Button>
                </a>
              </div>
            </article>
          </div>
        </div>

        {/* Grade Simétrica com Todas as 5 Unidades Alinhadas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {UNITS.map((unit, idx) => {
            const isSelected = unit.id === selectedUnitId;
            const unitWhatsAppUrl = buildWhatsAppUrl(
              unit.whatsappDigits,
              `Olá! Gostaria de informações sobre atendimento e adesão na unidade ${unit.city} do Grupo Uniclan.`
            );

            return (
              <Reveal
                key={unit.id}
                delay={idx * 0.05}
                className={cn(
                  idx === UNITS.length - 1 && "sm:col-span-2 lg:col-span-1"
                )}
              >
                <motion.article
                  onClick={() => setSelectedUnitId(unit.id)}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "relative h-full cursor-pointer rounded-2xl border bg-white p-5 flex flex-col justify-between gap-4 transition-all overflow-hidden",
                    isSelected
                      ? "border-uniclan-red shadow-elevated ring-2 ring-uniclan-red/15"
                      : "border-uniclan-hairline hover:border-uniclan-red/35 hover:shadow-soft"
                  )}
                >
                  {/* Barra indicadora superior animada */}
                  {isSelected ? (
                    <motion.span
                      layoutId="unit-card-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-uniclan-red via-uniclan-yellow to-uniclan-red"
                    />
                  ) : null}

                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-uniclan-red">
                          Unidade {unit.state}
                        </span>
                        <h3 className="font-display text-base font-extrabold text-uniclan-ink leading-snug mt-0.5">
                          {unit.city}
                        </h3>
                      </div>

                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors",
                          isSelected
                            ? "bg-uniclan-red text-white"
                            : "bg-uniclan-red-tint text-uniclan-red"
                        )}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {unit.badge ? (
                      <Badge variant="yellow" className="text-[10px] py-0.5 px-2">
                        {unit.badge}
                      </Badge>
                    ) : null}

                    <p className="text-xs leading-relaxed text-uniclan-slate line-clamp-2">
                      {unit.address}
                    </p>

                    <div className="space-y-1">
                      {unit.phones.map((phone) => (
                        <a
                          key={phone}
                          href={toTelHref(phone)}
                          onClick={(e) => {
                            e.stopPropagation();
                            trackConversionEvent("phone_click", {
                              unit: unit.city,
                              phone,
                            });
                          }}
                          className="flex items-center gap-1.5 text-xs font-bold text-uniclan-ink hover:text-uniclan-red transition-colors w-fit"
                        >
                          <Phone className="h-3 w-3 text-uniclan-red shrink-0" />
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Ações Diretas Compactas */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-uniclan-hairline">
                    <a
                      href={unit.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        trackConversionEvent("maps_click", { unit: unit.city });
                      }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full h-8 text-[11px] px-2 gap-1"
                      >
                        <Navigation className="h-3 w-3 text-uniclan-red" />
                        Mapa
                      </Button>
                    </a>

                    <a
                      href={unitWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        trackConversionEvent("whatsapp_click", {
                          unit: unit.city,
                          source: "unit_card",
                        });
                      }}
                    >
                      <Button
                        variant="whatsapp"
                        size="sm"
                        className="w-full h-8 text-[11px] px-2 gap-1"
                      >
                        <WhatsAppIcon className="h-3 w-3" />
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
