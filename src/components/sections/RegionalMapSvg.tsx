"use client";

import { MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
    <div className="h-full rounded-3xl border border-uniclan-hairline bg-white p-5 sm:p-6 shadow-soft flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-uniclan-red">
            Mapa Regional • SP
          </span>
          <h3 className="font-display text-lg font-bold text-uniclan-ink">
            Corredor Centro-Oeste Paulista
          </h3>
        </div>
        <div
          aria-hidden="true"
          className="relative h-2 w-20 shrink-0 overflow-hidden rounded-full bg-uniclan-red-tint"
        >
          <motion.span
            className="absolute inset-y-0 w-10 rounded-full bg-gradient-to-r from-uniclan-red via-uniclan-yellow to-uniclan-red"
            animate={prefersReduced ? undefined : { x: ["-100%", "220%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Mapa SVG estilizado com eixos regionais, ondas de radar e pinos interativos */}
      <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border border-uniclan-hairline bg-gradient-to-br from-[#FAF8F6] via-[#FFF9F2] to-[#FFF1F2]">
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Mapa ilustrado das cinco unidades do Grupo Uniclan no interior paulista"
        >
          <defs>
            <pattern
              id="uniclan-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#EAE5E0"
                strokeWidth="0.7"
              />
            </pattern>
            <radialGradient id="uniclan-active-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C8102E" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#C8102E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#uniclan-grid)" />

          {/* Contorno regional ilustrativo */}
          <path
            d="M 35 125 Q 110 75 215 62 Q 315 28 365 65 Q 375 155 318 228 Q 252 272 175 256 Q 82 248 35 190 Z"
            fill="#FFFFFF"
            fillOpacity="0.82"
            stroke="#E5DCD4"
            strokeWidth="2"
          />

          {/* Halo dinâmico sobre a cidade selecionada */}
          {!prefersReduced ? (
            <motion.circle
              key={`glow-${activeUnit.id}`}
              cx={activeUnit.mapCoords.x * 4}
              cy={activeUnit.mapCoords.y * 3}
              r="34"
              fill="url(#uniclan-active-glow)"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
          ) : null}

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
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Rótulos de referência rodoviária */}
          <text
            x="96"
            y="248"
            fontSize="9"
            fill="#9CA3AF"
            fontFamily="sans-serif"
          >
            Região de Ourinhos &amp; Assis
          </text>
          <text
            x="244"
            y="44"
            fontSize="9"
            fill="#9CA3AF"
            fontFamily="sans-serif"
          >
            Eixo Bauru
          </text>
        </svg>

        {/* Pinos clicáveis com micro-interações */}
        {UNITS.map((unit) => {
          const isSelected = unit.id === activeUnit.id;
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
              className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer"
            >
              <span className="relative flex flex-col items-center">
                {isSelected && !prefersReduced ? (
                  <span className="absolute -inset-2 rounded-full bg-uniclan-red/25 animate-ping" />
                ) : null}
                <span
                  className={cn(
                    "relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-md transition-all",
                    isSelected
                      ? "bg-uniclan-red border-white text-white scale-110 shadow-[0_6px_16px_rgba(200,16,46,0.4)]"
                      : "bg-white border-uniclan-red text-uniclan-red group-hover:bg-uniclan-yellow group-hover:text-uniclan-ink group-hover:border-uniclan-ink"
                  )}
                >
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span
                  className={cn(
                    "mt-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-bold shadow-sm transition-colors",
                    isSelected
                      ? "bg-uniclan-ink text-white"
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
