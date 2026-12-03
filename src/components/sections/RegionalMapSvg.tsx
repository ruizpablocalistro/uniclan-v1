"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { UNITS, type UnitItem } from "@/data/uniclan";
import { cn } from "@/lib/utils";

interface RegionalMapSvgProps {
  selectedUnitId: string;
  onSelectUnit: (unitId: string) => void;
}

const LABEL_POSITION_CLASS: Record<string, string> = {
  ourinhos: "right-full mr-2 top-1/2 -translate-y-1/2",
  "santa-cruz": "left-full ml-2 top-1/2 -translate-y-1/2",
};

export function RegionalMapSvg({
  selectedUnitId,
  onSelectUnit,
}: RegionalMapSvgProps) {
  const prefersReduced = useReducedMotion();
  const activeUnit: UnitItem =
    UNITS.find((u) => u.id === selectedUnitId) || UNITS[0];

  return (
    <div className="h-full rounded-3xl border border-uniclan-hairline bg-white p-4 sm:p-5 shadow-soft flex flex-col justify-between gap-4">
      {/* Barra deslizante contínua em degradê fluido */}
      <div
        aria-hidden="true"
        className="relative h-1 w-full overflow-hidden rounded-full bg-uniclan-red-tint"
      >
        <motion.span
          className="block h-full w-full rounded-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #C8102E 0%, #F7B500 35%, #E11D2E 65%, #F7B500 85%, #C8102E 100%)",
            backgroundSize: "200% 100%",
          }}
          animate={
            prefersReduced
              ? undefined
              : { backgroundPosition: ["0% 50%", "200% 50%"] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Mapa real com referência geográfica do Centro-Oeste Paulista e pinos pulsantes */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-uniclan-hairline bg-[#F3F2EE]">
        <Image
          src="/images/mapa-regional-uniclan.png"
          alt="Mapa regional com a localização das cinco unidades do Grupo Uniclan no interior de São Paulo"
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover select-none pointer-events-none"
          priority={false}
        />

        {/* Vinheta sutil nas bordas para integração harmoniosa ao card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(24,24,27,0.06)]"
        />

        {/* Pinos interativos com efeito pulsante em todas as 5 cidades */}
        {UNITS.map((unit, idx) => {
          const isSelected = unit.id === activeUnit.id;
          const labelClass =
            LABEL_POSITION_CLASS[unit.id] ||
            "top-full left-1/2 -translate-x-1/2 mt-1.5";

          return (
            <motion.button
              key={unit.id}
              type="button"
              onClick={() => onSelectUnit(unit.id)}
              style={{
                left: `${unit.mapCoords.x}%`,
                top: `${unit.mapCoords.y}%`,
              }}
              whileHover={prefersReduced ? undefined : { scale: 1.12 }}
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              aria-pressed={isSelected}
              aria-label={`Selecionar unidade ${unit.city}`}
              className={cn(
                "group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer",
                isSelected ? "z-20" : "z-10 hover:z-20"
              )}
            >
              <span className="relative flex h-8 w-8 items-center justify-center">
                {/* Onda pulsante contínua em cada unidade do mapa */}
                {!prefersReduced ? (
                  <>
                    <motion.span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-0 rounded-full",
                        isSelected
                          ? "bg-uniclan-red/40"
                          : "bg-uniclan-red/25"
                      )}
                      animate={{
                        scale: isSelected ? [0.9, 2.5] : [0.9, 2.0],
                        opacity: isSelected ? [0.7, 0] : [0.5, 0],
                      }}
                      transition={{
                        duration: isSelected ? 2.0 : 2.6,
                        delay: isSelected ? 0 : idx * 0.4,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                    {isSelected ? (
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full border-2 border-uniclan-yellow/80"
                        animate={{ scale: [0.95, 2.1], opacity: [0.85, 0] }}
                        transition={{
                          duration: 2.0,
                          delay: 0.65,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    ) : null}
                  </>
                ) : null}

                {/* Marcador central estilo Google Maps */}
                <span
                  className={cn(
                    "relative flex items-center justify-center rounded-full border-2 shadow-md transition-all duration-200",
                    isSelected
                      ? "h-8 w-8 bg-uniclan-red border-white text-white scale-110 shadow-[0_6px_18px_rgba(200,16,46,0.45)]"
                      : "h-7 w-7 bg-white border-uniclan-red text-uniclan-red group-hover:bg-uniclan-yellow group-hover:text-uniclan-ink group-hover:border-uniclan-ink"
                  )}
                >
                  <MapPin className={cn(isSelected ? "h-4 w-4" : "h-3.5 w-3.5")} />
                </span>

                {/* Etiqueta da cidade sem sobreposição */}
                <span
                  className={cn(
                    "absolute whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold shadow-sm transition-colors",
                    labelClass,
                    isSelected
                      ? "bg-uniclan-ink text-white shadow-md"
                      : "bg-white/95 text-uniclan-ink border border-uniclan-hairline group-hover:border-uniclan-ink/30"
                  )}
                >
                  {unit.city === "Santa Cruz do Rio Pardo"
                    ? "Sta. Cruz"
                    : unit.city}
                </span>
              </span>
            </motion.button>
          );
        })}

        {/* Atribuição discreta dos dados cartográficos */}
        <span className="pointer-events-none absolute bottom-1.5 right-2 rounded bg-white/80 px-1.5 py-0.5 text-[9px] font-medium text-uniclan-slate/80 backdrop-blur-[2px]">
          © OpenStreetMap
        </span>
      </div>

      {/* Resumo animado da unidade ativa no mapa */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeUnit.id}
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.22 }}
          className="rounded-2xl bg-uniclan-ivory p-4 border border-uniclan-hairline flex items-center justify-between gap-3"
        >
          <div className="min-w-0 space-y-0.5">
            <p className="font-display text-sm font-bold text-uniclan-red truncate">
              Unidade selecionada: {activeUnit.city} — {activeUnit.state}
            </p>
            <p className="text-xs text-uniclan-slate truncate">{activeUnit.address}</p>
          </div>
          {activeUnit.badge ? (
            <span className="shrink-0 rounded-full bg-uniclan-yellow px-2.5 py-0.5 text-[10px] font-bold text-uniclan-ink">
              {activeUnit.badge}
            </span>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
