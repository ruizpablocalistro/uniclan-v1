"use client";

import { useState } from "react";
import { MapPin, Navigation, Phone } from "lucide-react";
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
  const [selectedUnitId, setSelectedUnitId] = useState<string>(UNITS[0].id);

  return (
    <section
      id="unidades"
      aria-labelledby="units-heading"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-uniclan-ivory/80 via-uniclan-ivory/75 to-white"
    >
      <div className="container">
        <Reveal className="mx-auto max-w-3xl text-center space-y-4">
          <Badge variant="institutional">Nossas Unidades</Badge>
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

        {/* Atalhos rápidos por cidade */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {UNITS.map((unit) => {
            const active = unit.id === selectedUnitId;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => setSelectedUnitId(unit.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-red",
                  active
                    ? "bg-uniclan-red text-white shadow-sm"
                    : "bg-white text-uniclan-slate border border-uniclan-hairline hover:border-uniclan-red/40 hover:text-uniclan-ink"
                )}
              >
                {unit.city}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Coluna do Mapa Ilustrado Sticky */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <RegionalMapSvg
              selectedUnitId={selectedUnitId}
              onSelectUnit={setSelectedUnitId}
            />
          </div>

          {/* Cards Individuais sem fotos e centralizados */}
          <div className="lg:col-span-7 flex flex-wrap justify-center gap-5">
            {UNITS.map((unit) => {
              const isSelected = unit.id === selectedUnitId;
              const unitWhatsAppUrl = buildWhatsAppUrl(
                unit.whatsappDigits,
                `Olá! Gostaria de informações sobre atendimento e adesão na unidade ${unit.city} do Grupo Uniclan.`
              );

              return (
                <article
                  key={unit.id}
                  onClick={() => setSelectedUnitId(unit.id)}
                  className={cn(
                    "w-full sm:w-[calc(50%-0.625rem)] cursor-pointer rounded-2xl border bg-white p-6 transition-all duration-200 flex flex-col justify-between space-y-5",
                    isSelected
                      ? "border-uniclan-red shadow-elevated ring-2 ring-uniclan-red/15"
                      : "border-uniclan-hairline hover:border-uniclan-red/35 hover:shadow-soft"
                  )}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-uniclan-red">
                            Unidade {unit.state}
                          </span>
                          {unit.badge ? (
                            <Badge variant="yellow" className="text-[10px] py-0.5 px-2">
                              {unit.badge}
                            </Badge>
                          ) : null}
                        </div>
                        <h3 className="font-display text-xl font-extrabold text-uniclan-ink">
                          {unit.city}
                        </h3>
                      </div>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-uniclan-red-tint text-uniclan-red">
                        <MapPin className="h-4 w-4" strokeWidth={1.85} />
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-uniclan-slate">
                      {unit.address}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      {unit.phoneNote ? (
                        <p className="text-[11px] font-medium text-uniclan-slate/80">
                          {unit.phoneNote}:
                        </p>
                      ) : null}
                      <div className="flex flex-col gap-1.5">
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
                            className="inline-flex items-center gap-2 text-sm font-semibold text-uniclan-ink hover:text-uniclan-red transition-colors w-fit"
                          >
                            <Phone className="h-3.5 w-3.5 text-uniclan-red" />
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Ações Diretas: Google Maps & WhatsApp */}
                  <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-uniclan-hairline">
                    <a
                      href={unit.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        trackConversionEvent("maps_click", {
                          unit: unit.city,
                        });
                      }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs gap-1.5"
                      >
                        <Navigation className="h-3.5 w-3.5 text-uniclan-red" />
                        Google Maps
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
                        className="w-full text-xs gap-1.5"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
