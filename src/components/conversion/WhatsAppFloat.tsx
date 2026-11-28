"use client";

import { useState } from "react";
import { MapPin, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { UNITS } from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/utils";

export function WhatsAppFloat() {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-4 sm:right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.95 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.95 }
            }
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            role="dialog"
            aria-label="Escolher unidade para atendimento via WhatsApp"
            className="w-72 sm:w-80 overflow-hidden rounded-2xl border border-uniclan-hairline bg-white shadow-2xl"
          >
            <div className="bg-uniclan-whatsapp px-4 py-3.5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <WhatsAppIcon className="h-5 w-5 text-white" />
                <div>
                  <p className="font-display text-sm font-bold leading-tight">
                    Atendimento WhatsApp
                  </p>
                  <p className="text-[11px] text-white/90">
                    Escolha a unidade desejada:
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Fechar seletor de WhatsApp"
                onClick={() => setOpen(false)}
                className="rounded-full p-1 hover:bg-white/20 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-uniclan-hairline p-2 max-h-80 overflow-y-auto">
              {UNITS.map((unit) => {
                const url = buildWhatsAppUrl(
                  unit.whatsappDigits,
                  `Olá! Gostaria de falar com a unidade ${unit.city} do Grupo Uniclan.`
                );
                return (
                  <a
                    key={unit.id}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackConversionEvent("whatsapp_click", {
                        source: "floating_whatsapp_selector",
                        unit: unit.city,
                      });
                      setOpen(false);
                    }}
                    className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-emerald-50 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-uniclan-red-tint text-uniclan-red group-hover:bg-uniclan-whatsapp group-hover:text-white transition-colors">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-uniclan-ink truncate">
                          {unit.city} — {unit.state}
                        </p>
                        <p className="text-[11px] text-uniclan-slate truncate">
                          {unit.phones[0]}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-uniclan-whatsapp shrink-0">
                      Conversar
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Falar com o Grupo Uniclan pelo WhatsApp"
        whileHover={prefersReduced ? undefined : { scale: 1.07 }}
        whileTap={prefersReduced ? undefined : { scale: 0.94 }}
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-uniclan-red via-uniclan-red-vibrant to-uniclan-yellow p-[2.5px] shadow-[0_14px_30px_-8px_rgba(200,16,46,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-red focus-visible:ring-offset-2"
      >
        {!prefersReduced ? (
          <span
            aria-hidden="true"
            className="absolute -inset-1 rounded-full border-2 border-uniclan-red/35 animate-ping pointer-events-none"
          />
        ) : null}
        <span className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#16A34A] to-[#15803D] text-white transition-colors group-hover:from-[#15803D] group-hover:to-[#166534]">
          <WhatsAppIcon className="h-7 w-7 text-white" />
        </span>
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-uniclan-yellow shadow-sm"
        />
      </motion.button>
    </div>
  );
}
