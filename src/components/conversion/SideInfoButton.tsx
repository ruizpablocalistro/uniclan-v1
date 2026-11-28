"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { INTEREST_OPTIONS, UNITS } from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl, cn, formatPhoneMask } from "@/lib/utils";

const QUICK_TOPICS = [
  "Adesão Familiar",
  "Consultas e Especialidades",
  "Exames",
  "Odontologia",
  "Valores e Unidades",
] as const;

export function SideInfoButton() {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);

  const [topic, setTopic] = useState<string>(QUICK_TOPICS[0]);
  const [city, setCity] = useState<string>(UNITS[0].city);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    name: string;
    whatsappUrl: string;
  } | null>(null);

  const selectedUnit = UNITS.find((u) => u.city === city) || UNITS[0];

  function handleToggle() {
    setRippleKey((k) => k + 1);
    setOpen((prev) => !prev);
    if (!open) {
      trackConversionEvent("cta_click", { source: "side_info_button_open" });
    }
  }

  async function handleQuickSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    const cleanDigits = phone.replace(/\D/g, "");
    if (name.trim().length < 3) {
      setErrorMsg("Informe seu nome completo.");
      return;
    }
    if (cleanDigits.length < 10) {
      setErrorMsg("Informe um WhatsApp/telefone válido com DDD.");
      return;
    }

    setSubmitting(true);
    try {
      const interestText =
        INTEREST_OPTIONS.find((opt) =>
          opt.toLowerCase().includes(topic.toLowerCase().split(" ")[0])
        ) || topic;

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          city,
          interest: `${topic} (${interestText})`,
          lgpdAccepted: true,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setErrorMsg(payload?.error || "Não foi possível enviar agora.");
        return;
      }

      trackConversionEvent("generate_lead", {
        source: "side_info_drawer",
        city,
        topic,
      });

      const message = `Olá! Sou ${name.trim()}, de ${city}. Solicitei informações pelo site sobre: ${topic}. Meu contato é ${phone}.`;
      setSuccessInfo({
        name: name.trim(),
        whatsappUrl: buildWhatsAppUrl(selectedUnit.whatsappDigits, message),
      });
      setName("");
      setPhone("");
    } catch {
      setErrorMsg("Erro de conexão. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  const directWhatsAppUrl = buildWhatsAppUrl(
    selectedUnit.whatsappDigits,
    `Olá! Gostaria de solicitar informações sobre ${topic} na unidade ${selectedUnit.city} do Grupo Uniclan.`
  );

  return (
    <>
      {/* Botão lateral fixo do site com efeito visual ao clicar */}
      <div className="fixed right-4 bottom-20 md:right-0 md:bottom-auto md:top-[46%] md:-translate-y-1/2 z-40 flex items-center">
        <motion.button
          type="button"
          onClick={handleToggle}
          aria-expanded={open}
          aria-label="Solicitar informações sobre o Grupo Uniclan"
          whileHover={prefersReduced ? undefined : { x: -3, scale: 1.02 }}
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          className={cn(
            "group relative overflow-hidden flex items-center gap-2.5 text-white shadow-[0_16px_36px_-10px_rgba(200,16,46,0.55)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-yellow focus-visible:ring-offset-2",
            "rounded-full px-4 py-3.5 md:rounded-l-2xl md:rounded-r-none md:pl-3.5 md:pr-4 md:py-5 md:flex-col",
            open
              ? "bg-uniclan-ink"
              : "bg-gradient-to-b from-uniclan-red to-uniclan-red-dark"
          )}
        >
          {/* Efeito de onda expansiva ao clicar */}
          {rippleKey > 0 && !prefersReduced ? (
            <motion.span
              key={rippleKey}
              initial={{ scale: 0.2, opacity: 0.7 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-full bg-uniclan-yellow/40"
            />
          ) : null}

          {/* Brilho diagonal sutil */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"
          />

          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-uniclan-yellow text-uniclan-ink shadow-sm">
            {open ? (
              <X className="h-4 w-4" strokeWidth={2.4} />
            ) : (
              <Sparkles className="h-4 w-4" strokeWidth={2.2} />
            )}
            {!open && !prefersReduced ? (
              <span className="absolute -inset-1 rounded-xl border border-uniclan-yellow animate-ping opacity-45" />
            ) : null}
          </span>

          <span className="font-display text-xs font-extrabold tracking-wide whitespace-nowrap md:[writing-mode:vertical-rl] md:rotate-180 md:tracking-wider md:py-1">
            {open ? "Fechar" : "Solicitar Informações"}
          </span>
        </motion.button>
      </div>

      {/* Painel expansivo animado ao lado do site */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] md:bg-transparent md:backdrop-blur-0 md:pointer-events-none"
            />

            <motion.aside
              role="dialog"
              aria-label="Painel rápido para solicitar informações"
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: 42, scale: 0.94 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: 36, scale: 0.95 }
              }
              transition={{
                type: "spring",
                stiffness: 310,
                damping: 26,
              }}
              className="fixed right-4 left-4 bottom-36 md:left-auto md:right-16 md:bottom-auto md:top-[46%] md:-translate-y-1/2 z-50 md:w-[360px] overflow-hidden rounded-3xl border border-uniclan-hairline bg-white/95 backdrop-blur-xl shadow-2xl"
            >
              <div className="bg-crimson-editorial px-5 py-4 text-white flex items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-uniclan-yellow">
                    <Sparkles className="h-3 w-3" />
                    Atendimento Rápido
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-white leading-tight">
                    Solicitar Informações
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fechar solicitação de informações"
                  className="rounded-full p-1.5 text-white/85 hover:bg-white/15 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                {successInfo ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 py-2 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-uniclan-emerald border border-emerald-200">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-base font-extrabold text-uniclan-ink">
                        Solicitação enviada, {successInfo.name}!
                      </p>
                      <p className="text-xs text-uniclan-slate leading-relaxed">
                        Nossa equipe de <strong>{city}</strong> recebeu seu
                        pedido sobre <strong>{topic}</strong>.
                      </p>
                    </div>
                    <a
                      href={successInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent("whatsapp_click", {
                          source: "side_info_post_submit",
                          unit: city,
                        })
                      }
                    >
                      <Button variant="whatsapp" className="w-full">
                        <WhatsAppIcon className="h-4 w-4" />
                        Iniciar conversa no WhatsApp
                      </Button>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSuccessInfo(null)}
                      className="text-xs font-semibold text-uniclan-red hover:underline"
                    >
                      Fazer nova solicitação
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleQuickSubmit} className="space-y-3.5">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-uniclan-ink">
                        Sobre o que deseja saber?
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_TOPICS.map((item) => {
                          const active = topic === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setTopic(item)}
                              className={cn(
                                "rounded-full px-3 py-1 text-[11px] font-semibold transition-all",
                                active
                                  ? "bg-uniclan-red text-white shadow-sm"
                                  : "bg-uniclan-ivory text-uniclan-slate hover:text-uniclan-ink border border-uniclan-hairline"
                              )}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="side-city"
                        className="text-[11px] font-bold uppercase tracking-wider text-uniclan-ink"
                      >
                        Unidade mais próxima
                      </label>
                      <Select
                        id="side-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="h-10 text-xs"
                      >
                        {UNITS.map((unit) => (
                          <option key={unit.id} value={unit.city}>
                            {unit.city} — {unit.state}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      <Input
                        type="text"
                        placeholder="Seu nome completo"
                        aria-label="Seu nome completo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-10 text-xs"
                      />
                      <Input
                        type="tel"
                        inputMode="numeric"
                        placeholder="Seu WhatsApp: (14) 99999-9999"
                        aria-label="Seu WhatsApp ou telefone"
                        value={phone}
                        onChange={(e) =>
                          setPhone(formatPhoneMask(e.target.value))
                        }
                        className="h-10 text-xs"
                      />
                    </div>

                    {errorMsg ? (
                      <p className="text-[11px] font-medium text-uniclan-red">
                        {errorMsg}
                      </p>
                    ) : null}

                    <div className="space-y-2 pt-1">
                      <Button
                        type="submit"
                        variant="cta"
                        disabled={submitting}
                        className="w-full h-10 text-xs"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" />
                            Enviar Solicitação
                          </>
                        )}
                      </Button>

                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackConversionEvent("whatsapp_click", {
                            source: "side_info_direct_wa",
                            unit: selectedUnit.city,
                          })
                        }
                        className="block"
                      >
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full h-9 text-xs border-emerald-200 text-uniclan-whatsapp hover:bg-emerald-50"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          Ou falar direto com {selectedUnit.city}
                        </Button>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
