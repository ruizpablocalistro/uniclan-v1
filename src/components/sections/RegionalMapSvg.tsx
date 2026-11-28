"use client";

import { MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { UNITS, type UnitItem } from "@/data/uniclan";
import { cn } from "@/lib/utils";

interface RegionalMapSvgProps {
  selectedUnitId: string;
  onSelectUnit: (unitId: string) => void;
}

export function RegionalMapSvg({
  selectedUnitId,
  onSelectUnit,
}: RegionalMapSvgProps) {
  const prefersReduced = useReducedMotion();
  const activeUnit: UnitItem =
    UNITS.find((u) => u.id === selectedUnitId) || UNITS[0];

  const routeHighlightMap: Record<string, string> = {
    assis: "M 72 156 Q 130 198 172 216",
    ourinhos: "M 72 156 Q 130 198 172 216 Q 214 235 232 240",
    chavantes: "M 172 216 Q 214 235 232 240",
    "santa-cruz": "M 172 216 Q 225 186 252 165",
    bauru: "M 172 216 Q 225 186 252 165 Q 295 122 328 72",
  };

  return (
    <div className="rounded-3xl border border-uniclan-hairline bg-white p-5 sm:p-6 shadow-soft space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-uniclan-red">
            Mapa Regional • SP
          </span>
          <h3 className="font-display text-lg font-bold text-uniclan-ink">
            Corredor Centro-Oeste Paulista
          </h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-uniclan-red-tint px-3 py-1 text-xs font-bold text-uniclan-red">
          <MapPin className="h-3.5 w-3.5" />5 Cidades
        </span>
      </div>

      {/* Mapa SVG estilizado com eixos regionais e pinos interativos */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-uniclan-hairline bg-gradient-to-br from-[#FAF8F6] via-[#FFF9F2] to-[#FFF1F2]">
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Mapa ilustrado das cinco unidades do Grupo Uniclan no interior paulista"
        >
          {/* Grade cartográfica sutil */}
          <defs>
            <pattern
              id="uniclan-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#EAE5E0"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#uniclan-grid)" />

          {/* Contorno regional ilustrativo */}
          <path
            d="M 35 125 Q 110 75 215 62 Q 315 28 365 65 Q 375 155 318 228 Q 252 272 175 256 Q 82 248 35 190 Z"
            fill="#FFFFFF"
            fillOpacity="0.75"
            stroke="#E5DCD4"
            strokeWidth="2"
          />

          {/* Eixos rodoviários com traçado animado */}
          <motion.path
            d="M 72 156 Q 130 198 172 216 Q 214 235 232 240"
            fill="none"
            stroke="#D6CCC2"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 172 216 Q 225 186 252 165 Q 295 122 328 72"
            fill="none"
            stroke="#C8102E"
            strokeOpacity="0.28"
            strokeWidth="2.5"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 232 240 L 252 165"
            fill="none"
            stroke="#D6CCC2"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Corredor ativo destacado para a unidade selecionada */}
          <motion.path
            key={activeUnit.id}
            d={routeHighlightMap[activeUnit.id] || routeHighlightMap.assis}
            fill="none"
            stroke="#F7B500"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Rótulos de referência rodoviária */}
          <text
            x="105"
            y="246"
            fontSize="9"
            fill="#9CA3AF"
            fontFamily="sans-serif"
          >
            Região de Ourinhos &amp; Assis
          </text>
          <text
            x="245"
            y="45"
            fontSize="9"
            fill="#9CA3AF"
            fontFamily="sans-serif"
          >
            Eixo Bauru
          </text>
        </svg>

        {/* Pinos clicáveis posicionados por coordenadas relativas */}
        {UNITS.map((unit) => {
          const isSelected = unit.id === activeUnit.id;
          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => onSelectUnit(unit.id)}
              style={{
                left: `${unit.mapCoords.x}%`,
                top: `${unit.mapCoords.y}%`,
              }}
              aria-pressed={isSelected}
              aria-label={`Selecionar unidade ${unit.city}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
            >
              <span className="relative flex flex-col items-center">
                {isSelected ? (
                  <span className="absolute -inset-2 rounded-full bg-uniclan-red/25 animate-ping" />
                ) : null}
                <span
                  className={cn(
                    "relative flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-md transition-all",
                    isSelected
                      ? "bg-uniclan-red border-white text-white scale-110"
                      : "bg-white border-uniclan-red text-uniclan-red group-hover:scale-110 group-hover:bg-uniclan-yellow group-hover:text-uniclan-ink group-hover:border-uniclan-ink"
                  )}
                >
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span
                  className={cn(
                    "mt-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold shadow-sm transition-colors",
                    isSelected
                      ? "bg-uniclan-ink text-white"
                      : "bg-white/95 text-uniclan-ink border border-uniclan-hairline"
                  )}
                >
                  {unit.city === "Santa Cruz do Rio Pardo"
                    ? "Sta. Cruz"
                    : unit.city}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Resumo da unidade ativa no mapa */}
      <div className="rounded-2xl bg-uniclan-ivory p-4 border border-uniclan-hairline space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-sm font-bold text-uniclan-red">
            Unidade selecionada: {activeUnit.city} — {activeUnit.state}
          </p>
          {activeUnit.badge ? (
            <span className="rounded-full bg-uniclan-yellow px-2.5 py-0.5 text-[10px] font-bold text-uniclan-ink">
              {activeUnit.badge}
            </span>
          ) : null}
        </div>
        <p className="text-xs text-uniclan-slate">{activeUnit.address}</p>
      </div>
    </div>
  );
}
