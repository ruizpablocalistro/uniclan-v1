"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Loader2,
  Lock,
  Send,
  ShieldCheck,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { INTEREST_OPTIONS, SITE_CONFIG, UNITS } from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl, formatPhoneMask } from "@/lib/utils";

interface FormState {
  name: string;
  phone: string;
  city: string;
  interest: string;
  lgpdAccepted: boolean;
  companyWebsite: string; // honeypot
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  city: UNITS[0].city,
  interest: INTEREST_OPTIONS[0],
  lgpdAccepted: true,
  companyWebsite: "",
};

export function FinalCtaAndFormSection() {
  const panelRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start 90%", "center 45%"],
  });
  const smoothLine = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    city: string;
    interest: string;
    whatsappUrl: string;
  } | null>(null);

  const selectedUnit =
    UNITS.find((u) => u.city === form.city) || UNITS[0];

  const directWhatsAppUrl = buildWhatsAppUrl(
    selectedUnit.whatsappDigits,
    `Olá! Gostaria de falar com a unidade ${selectedUnit.city} do Grupo Uniclan sobre adesão e benefícios.`
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    const cleanDigits = form.phone.replace(/\D/g, "");
    if (form.name.trim().length < 3) {
      setErrorMsg("Por favor, informe seu nome completo.");
      return;
    }
    if (cleanDigits.length < 10) {
      setErrorMsg("Informe um telefone ou WhatsApp válido com DDD.");
      return;
    }
    if (!form.lgpdAccepted) {
      setErrorMsg(
        "Confirme o aceite da Política de Privacidade para prosseguir."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json();
      if (!response.ok) {
        setErrorMsg(
          payload?.error ||
            "Não foi possível enviar agora. Tente novamente ou chame no WhatsApp."
        );
        return;
      }

      trackConversionEvent("generate_lead", {
        city: form.city,
        interest: form.interest,
      });

      const unitForLead = UNITS.find((u) => u.city === form.city);
      const targetPhone =
        unitForLead?.whatsappDigits || SITE_CONFIG.defaultWhatsApp;

      const leadMessage = `Olá! Sou ${form.name.trim()}, de ${form.city}. Enviei meu contato pelo site com interesse em: ${form.interest}. Meu WhatsApp é ${form.phone}.`;

      setSubmittedData({
        name: form.name.trim(),
        city: form.city,
        interest: form.interest,
        whatsappUrl: buildWhatsAppUrl(targetPhone, leadMessage),
      });
      setForm(INITIAL_FORM);
    } catch {
      setErrorMsg(
        "Erro de conexão ao registrar solicitação. Você pode falar diretamente pelo botão do WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contato"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-uniclan-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="container">
        <div
          ref={panelRef}
          className="relative overflow-hidden rounded-[2rem] bg-crimson-editorial shadow-elevated border border-uniclan-red-dark/20"
        >
          {/* Traços dourados e brancos acompanhando o scroll no bloco final */}
          <svg
            aria-hidden="true"
            viewBox="0 0 680 560"
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-full lg:w-1/2"
            preserveAspectRatio="none"
            fill="none"
          >
            <motion.path
              d="M -20 430 C 120 330 295 470 460 330 C 565 240 620 290 690 215"
              stroke="#F7B500"
              strokeOpacity="0.45"
              strokeWidth="2.2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={prefersReduced ? undefined : { pathLength: smoothLine }}
            />
            <motion.path
              d="M -20 465 C 140 365 305 505 475 365 C 575 280 630 320 695 250"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={prefersReduced ? undefined : { pathLength: smoothLine }}
            />
          </svg>

          <div className="relative grid grid-cols-1 lg:grid-cols-12">
            {/* Coluna Esquerda: Headline Persuasiva & WhatsApp Direto */}
            <Reveal className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between text-white space-y-8">
              <div className="space-y-5">
                <Badge variant="dark">Atendimento &amp; Adesão</Badge>
                <h2
                  id="final-cta-heading"
                  className="font-display text-[1.75rem] sm:text-[2.2rem] lg:text-[2.5rem] font-bold text-white leading-[1.18] tracking-[-0.02em]"
                >
                  Comece hoje mesmo a cuidar da sua família.
                </h2>
                <ScrollTitleAccent variant="light" />
                <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-lg">
                  Fale com nossa equipe pelo WhatsApp ou preencha o formulário
                  ao lado para receber orientações sobre planos, benefícios e
                  disponibilidade na unidade mais próxima de você.
                </p>

                <ul className="space-y-3 pt-2 text-sm text-white/90">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-uniclan-yellow shrink-0" />
                    Orientação clara sobre condições e benefícios
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-uniclan-yellow shrink-0" />
                    Atendimento nas 5 unidades do interior paulista
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-uniclan-yellow shrink-0" />
                    Resposta rápida pelo canal de sua preferência
                  </li>
                </ul>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent("whatsapp_click", {
                        source: "final_cta",
                        unit: selectedUnit.city,
                      })
                    }
                  >
                    <Button
                      variant="whatsapp"
                      size="lg"
                      className="w-full sm:w-auto px-7"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Falar no WhatsApp
                    </Button>
                  </a>

                  <a href="#formulario-interesse">
                    <Button
                      variant="white"
                      size="lg"
                      className="w-full sm:w-auto px-7"
                    >
                      Solicitar Contato
                    </Button>
                  </a>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-white/75">
                  <ShieldCheck className="h-4 w-4 text-uniclan-yellow" />
                  Seus dados são protegidos conforme a Lei Geral de Proteção de
                  Dados (LGPD).
                </p>
              </div>
            </Reveal>

            {/* Coluna Direita: Formulário de Interesse */}
            <div
              id="formulario-interesse"
              className="lg:col-span-6 bg-white p-7 sm:p-10 lg:p-12 flex flex-col justify-center"
            >
              {submittedData ? (
                <div className="space-y-5 py-6 text-center sm:text-left">
                  <div className="mx-auto sm:mx-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-uniclan-emerald border border-emerald-200">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-extrabold text-uniclan-ink">
                      Solicitação recebida, {submittedData.name}!
                    </h3>
                    <p className="text-sm sm:text-base text-uniclan-slate leading-relaxed">
                      Registramos seu interesse em{" "}
                      <strong className="text-uniclan-ink">
                        {submittedData.interest}
                      </strong>{" "}
                      para{" "}
                      <strong className="text-uniclan-ink">
                        {submittedData.city}
                      </strong>
                      . Se desejar atendimento imediato, clique abaixo para
                      iniciar sua conversa agora no WhatsApp:
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={submittedData.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent("whatsapp_click", {
                          source: "post_form_handoff",
                          unit: submittedData.city,
                        })
                      }
                    >
                      <Button variant="whatsapp" size="lg" className="w-full sm:w-auto">
                        <WhatsAppIcon className="h-4 w-4" />
                        Continuar no WhatsApp agora
                      </Button>
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setSubmittedData(null)}
                    >
                      Enviar outra solicitação
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  noValidate
                >
                  <div className="space-y-1 pb-2">
                    <h3 className="font-display text-2xl font-extrabold text-uniclan-ink">
                      Solicitar Contato
                    </h3>
                    <p className="text-sm text-uniclan-slate">
                      Preencha seus dados e nossa equipe entrará em contato.
                    </p>
                  </div>

                  {/* Campo Honeypot anti-spam oculto para usuários */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="companyWebsite">Site</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.companyWebsite}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          companyWebsite: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-name"
                      className="text-xs font-bold uppercase tracking-wide text-uniclan-ink"
                    >
                      Nome completo *
                    </label>
                    <Input
                      id="lead-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Digite seu nome completo"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="lead-phone"
                        className="text-xs font-bold uppercase tracking-wide text-uniclan-ink"
                      >
                        Telefone / WhatsApp *
                      </label>
                      <Input
                        id="lead-phone"
                        name="phone"
                        type="tel"
                        required
                        inputMode="numeric"
                        autoComplete="tel-national"
                        placeholder="(14) 99999-9999"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: formatPhoneMask(e.target.value),
                          }))
                        }
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="lead-city"
                        className="text-xs font-bold uppercase tracking-wide text-uniclan-ink"
                      >
                        Cidade / Unidade *
                      </label>
                      <Select
                        id="lead-city"
                        name="city"
                        value={form.city}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, city: e.target.value }))
                        }
                      >
                        {UNITS.map((unit) => (
                          <option key={unit.id} value={unit.city}>
                            {unit.city} — {unit.state}
                          </option>
                        ))}
                        <option value="Outra cidade da região">
                          Outra cidade da região
                        </option>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="lead-interest"
                      className="text-xs font-bold uppercase tracking-wide text-uniclan-ink"
                    >
                      Interesse no atendimento *
                    </label>
                    <Select
                      id="lead-interest"
                      name="interest"
                      value={form.interest}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          interest: e.target.value,
                        }))
                      }
                    >
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div className="flex items-start gap-2.5 pt-1">
                    <input
                      id="lead-lgpd"
                      type="checkbox"
                      checked={form.lgpdAccepted}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          lgpdAccepted: e.target.checked,
                        }))
                      }
                      className="mt-1 h-4 w-4 rounded border-uniclan-hairline text-uniclan-red focus:ring-uniclan-red accent-uniclan-red"
                    />
                    <label
                      htmlFor="lead-lgpd"
                      className="text-xs leading-relaxed text-uniclan-slate"
                    >
                      Concordo em receber contato do Grupo Uniclan e aceito a{" "}
                      <Link
                        href="/politica-de-privacidade"
                        className="font-semibold text-uniclan-red underline underline-offset-2"
                      >
                        Política de Privacidade
                      </Link>
                      .
                    </label>
                  </div>

                  {errorMsg ? (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-uniclan-red-dark"
                    >
                      {errorMsg}
                    </div>
                  ) : null}

                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    disabled={submitting}
                    className="w-full text-base h-13 mt-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando solicitação...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Solicitar Contato
                      </>
                    )}
                  </Button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-uniclan-slate pt-1">
                    <Lock className="h-3 w-3 text-uniclan-emerald" />
                    Ambiente seguro • Atendimento sem compromisso
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
