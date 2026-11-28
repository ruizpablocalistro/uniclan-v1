"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "uniclan_lgpd_consent_v2";

export function LgpdBanner() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 650);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      setShowDetails(true);
      setVisible(true);
    };
    window.addEventListener("uniclan:open-lgpd", handleOpen);
    return () => window.removeEventListener("uniclan:open-lgpd", handleOpen);
  }, []);

  function savePreferences(analytics: boolean) {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          essential: true,
          analytics,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignora armazenamento indisponível
    }
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lgpd-popup-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/35 backdrop-blur-[3px]"
        >
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.96 }
            }
            transition={{ type: "spring", stiffness: 290, damping: 26 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-uniclan-hairline bg-white shadow-2xl"
          >
            {/* Topo institucional */}
            <div className="bg-crimson-editorial px-6 py-4 text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                  <ShieldCheck className="h-5 w-5 text-uniclan-yellow" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-uniclan-yellow">
                    Privacidade &amp; LGPD
                  </span>
                  <h2
                    id="lgpd-popup-title"
                    className="font-display text-base sm:text-lg font-extrabold text-white"
                  >
                    Sua privacidade é prioridade no Grupo Uniclan
                  </h2>
                </div>
              </div>
              <button
                type="button"
                aria-label="Fechar aviso LGPD mantendo cookies essenciais"
                onClick={() => savePreferences(false)}
                className="rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm leading-relaxed text-uniclan-slate">
                Em conformidade com a{" "}
                <strong className="font-semibold text-uniclan-ink">
                  Lei Geral de Proteção de Dados (Lei nº 13.709/2018)
                </strong>
                , utilizamos cookies essenciais para o funcionamento do site e
                recursos opcionais de mensuração para melhorar sua navegação e
                direcionar seu atendimento à unidade certa.
              </p>

              {showDetails ? (
                <div className="space-y-2.5 rounded-2xl border border-uniclan-hairline bg-uniclan-ivory p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-uniclan-emerald shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-uniclan-ink">
                          Cookies Essenciais (Sempre ativos)
                        </p>
                        <p className="text-[11px] text-uniclan-slate">
                          Garantem segurança de formulários e navegação estável.
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 shrink-0">
                      Ativo
                    </span>
                  </div>

                  <label className="flex items-start justify-between gap-3 pt-2 border-t border-uniclan-hairline cursor-pointer">
                    <div className="flex items-start gap-2.5">
                      <Cookie className="h-4 w-4 text-uniclan-red shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-uniclan-ink">
                          Cookies de Análise &amp; Conversão (GA4 / Meta)
                        </p>
                        <p className="text-[11px] text-uniclan-slate">
                          Ajudam a entender quais serviços são mais buscados.
                        </p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={analyticsEnabled}
                      onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded accent-uniclan-red"
                    />
                  </label>
                </div>
              ) : null}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-uniclan-slate hover:text-uniclan-red transition-colors py-2"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  {showDetails ? "Ocultar detalhes" : "Personalizar preferências"}
                </button>

                <div className="flex flex-col sm:flex-row gap-2">
                  {showDetails ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => savePreferences(analyticsEnabled)}
                    >
                      Salvar seleção
                    </Button>
                  ) : null}
                  <Button
                    type="button"
                    variant="cta"
                    size="sm"
                    onClick={() => savePreferences(true)}
                    className="px-5 h-10 text-xs"
                  >
                    Aceitar e continuar
                  </Button>
                </div>
              </div>

              <p className="text-[11px] text-center sm:text-left text-uniclan-slate/85">
                Consulte nossa{" "}
                <Link
                  href="/politica-de-privacidade"
                  onClick={() => setVisible(false)}
                  className="font-semibold text-uniclan-red underline underline-offset-2"
                >
                  Política de Privacidade
                </Link>{" "}
                e os{" "}
                <Link
                  href="/termos-de-uso"
                  onClick={() => setVisible(false)}
                  className="font-semibold text-uniclan-red underline underline-offset-2"
                >
                  Termos de Uso
                </Link>
                .
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
