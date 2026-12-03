"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, ShieldCheck } from "lucide-react";
import { UniclanLogo } from "@/components/brand/UniclanLogo";
import { NAV_LINKS, SITE_CONFIG } from "@/data/uniclan";

export function Footer() {
  const year = new Date().getFullYear();

  function openLgpdPopup() {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("uniclan:open-lgpd"));
    }
  }

  return (
    <footer className="relative bg-uniclan-ivory text-zinc-100 overflow-hidden">
      {/* Onda orgânica suave com a mesma transparência esfumada do card de dúvidas */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          className="relative block w-full h-10 sm:h-14"
          preserveAspectRatio="none"
        >
          <path
            d="M0,28 C320,76 680,-8 1080,44 C1260,68 1360,48 1440,24 L1440,72 L0,72 Z"
            fill="rgba(42, 31, 36, 0.86)"
          />
        </svg>
      </div>

      <div className="relative bg-[rgba(42,31,36,0.86)] backdrop-blur-xl">
        {/* Brilho atmosférico suave em vermelho e ouro sobre a transparência */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-uniclan-red/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-uniclan-yellow/12 blur-3xl"
        />

        <div className="container relative py-12 lg:py-14 space-y-10">
        {/* Bloco 1: Identidade, Navegação por Páginas e Transparência */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <UniclanLogo variant="dark" showSlogan />
            <p className="text-sm leading-relaxed text-zinc-300 max-w-md">
              O Grupo Uniclan aproxima consultas médicas, odontologia, exames e
              benefícios de saúde com atendimento humano, claro e acessível para
              toda a família no interior paulista.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial do Grupo Uniclan"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 text-xs font-semibold text-white hover:bg-uniclan-red hover:border-uniclan-red transition-colors"
              >
                <Instagram
                  className="h-4 w-4 text-uniclan-yellow"
                  strokeWidth={1.9}
                />
                Instagram
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook oficial do Grupo Uniclan"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 text-xs font-semibold text-white hover:bg-uniclan-red hover:border-uniclan-red transition-colors"
              >
                <Facebook
                  className="h-4 w-4 text-uniclan-yellow"
                  strokeWidth={1.9}
                />
                Facebook
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-uniclan-yellow">
              Mapa do Site
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-zinc-300">
              <li>
                <Link
                  href="/"
                  className="hover:text-white transition-colors font-medium"
                >
                  Início
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contato"
                  className="font-bold text-uniclan-yellow hover:text-uniclan-yellow-bright transition-colors"
                >
                  Contato &amp; Adesão
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-md p-5 space-y-3">
            <div className="flex items-center gap-2 text-uniclan-yellow">
              <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={2} />
              <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.08em]">
                Compromisso com a Transparência
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-zinc-300">
              As especialidades médicas, exames e benefícios divulgados podem
              variar conforme a estrutura de cada unidade e as condições
              vigentes no momento da adesão.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-semibold">
              <Link
                href="/politica-de-privacidade"
                className="text-white hover:text-uniclan-yellow underline underline-offset-4 transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link
                href="/termos-de-uso"
                className="text-white hover:text-uniclan-yellow underline underline-offset-4 transition-colors"
              >
                Termos de Uso
              </Link>
              <button
                type="button"
                onClick={openLgpdPopup}
                className="text-uniclan-yellow hover:text-uniclan-yellow-bright underline underline-offset-4 transition-colors"
              >
                Preferências LGPD
              </button>
            </div>

            <Link
              href="/seguranca-ssl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Site protegido por certificado SSL — Clique para ver detalhes de segurança em nova aba"
              className="mt-2 flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 hover:bg-white/[0.12] hover:border-uniclan-yellow/60 transition-all group"
            >
              <Image
                src="/images/selo-ssl-uniclan.png"
                alt="Selo Secured SSL Encryption"
                width={360}
                height={453}
                className="h-14 w-auto shrink-0 object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
              />
              <div className="min-w-0">
                <p className="font-display text-xs font-extrabold text-white tracking-tight">
                  Site Protegido com SSL
                </p>
                <p className="text-[11px] leading-snug text-zinc-300 mt-0.5">
                  Criptografia HTTPS ativa.{" "}
                  <span className="text-uniclan-yellow font-semibold group-hover:underline">
                    Ver detalhes →
                  </span>
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Barra final de direitos, conformidade e créditos sem linha divisória */}
        <div className="pt-2 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between text-xs text-zinc-300/80">
          <div className="space-y-1">
            <p>
              © {year}{" "}
              <strong className="font-semibold text-white">Grupo Uniclan</strong>{" "}
              — Saúde pra toda família. Todos os direitos reservados.
            </p>
            <p className="text-[11px] text-zinc-300/75">
              Conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº
              13.709/2018).
            </p>
          </div>

          <div className="inline-flex items-center gap-3 self-start lg:self-auto rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 backdrop-blur-sm shrink-0">
            <span className="text-[11px] font-medium tracking-wide text-zinc-300/85 whitespace-nowrap">
              Desenvolvido por
            </span>
            <span aria-hidden="true" className="h-5 w-px bg-white/15" />
            <Image
              src="/images/logo-vinze-filmes.png"
              alt="Vinze Filmes"
              width={420}
              height={199}
              className="h-8 sm:h-9 w-auto object-contain opacity-95"
            />
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
