"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ROUTE_LABELS: Record<string, string> = {
  "/": "Início • Saúde pra toda família",
  "/sobre": "Sobre o Grupo Uniclan",
  "/servicos": "Nossos Serviços",
  "/especialidades": "Especialidades Médicas",
  "/avaliacoes": "Avaliações e Depoimentos",
  "/como-funciona": "Como Funciona",
  "/unidades": "Nossas 5 Unidades",
  "/faq": "Perguntas Frequentes",
  "/contato": "Contato & Adesão",
  "/politica-de-privacidade": "Política de Privacidade",
  "/seguranca-ssl": "Segurança & Certificado SSL",
  "/termos-de-uso": "Termos de Uso",
};

export function PageTransitionSplash() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const prevPathRef = useRef<string | null>(null);
  const [splashKey, setSplashKey] = useState<number | null>(null);
  const [routeTitle, setRouteTitle] = useState<string>("");

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }

    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;

      if (prefersReduced) return;

      setRouteTitle(ROUTE_LABELS[pathname] || "Grupo Uniclan");
      const currentTrigger = Date.now();
      setSplashKey(currentTrigger);

      const timer = window.setTimeout(() => {
        setSplashKey((prev) => (prev === currentTrigger ? null : prev));
      }, 640);

      return () => window.clearTimeout(timer);
    }
  }, [pathname, prefersReduced]);

  return (
    <AnimatePresence>
      {splashKey !== null ? (
        <motion.div
          key={splashKey}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: "easeOut" } }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#241B1F]/92 via-[#6D1022]/90 to-[#B9122B]/88 backdrop-blur-xl"
        >
          {/* Onda radial expansiva (efeito splash) */}
          <motion.div
            initial={{ scale: 0.25, opacity: 0.65 }}
            animate={{ scale: 2.3, opacity: 0 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-80 w-80 rounded-full border-2 border-uniclan-yellow/60 bg-uniclan-yellow/15"
          />

          <motion.div
            initial={{ scale: 0.35, opacity: 0.5 }}
            animate={{ scale: 1.85, opacity: 0 }}
            transition={{ duration: 0.58, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-64 w-64 rounded-full border border-white/40 bg-white/10"
          />

          {/* Marca central animada */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-3 text-center px-6"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 border border-white/25 backdrop-blur-md shadow-2xl">
              <svg
                viewBox="0 0 36 36"
                className="h-9 w-9"
                fill="none"
              >
                <motion.path
                  d="M6.5 6.5V19.5C6.5 26.1 11.4 31 18 31C24.6 31 29.5 26.1 29.5 19.5V6.5"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M11.8 6.5V19.2C11.8 22.9 14.4 25.8 18 25.8C21.6 25.8 24.2 22.9 24.2 19.2V6.5"
                  stroke="#4ADE80"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                <motion.circle
                  cx="18"
                  cy="10.5"
                  r="2.4"
                  fill="#F7B500"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.22, delay: 0.16 }}
                />
              </svg>
            </div>

            <div className="space-y-0.5">
              <span className="block font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-uniclan-yellow">
                Grupo Uniclan
              </span>
              <p className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                {routeTitle}
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
