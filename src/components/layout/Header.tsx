"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, Phone } from "lucide-react";
import { UniclanLogo } from "@/components/brand/UniclanLogo";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS, SITE_CONFIG } from "@/data/uniclan";
import { trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    SITE_CONFIG.defaultWhatsApp,
    "Olá! Visitei o site do Grupo Uniclan e gostaria de informações sobre benefícios e adesão."
  );

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Faixa superior institucional */}
      <div className="hidden md:block bg-uniclan-ink text-white/90 text-xs">
        <div className="container flex h-9 items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-white/80">
            <MapPin className="h-3.5 w-3.5 text-uniclan-yellow" />
            <span>
              Unidades em{" "}
              <strong className="font-semibold text-white">
                Assis, Bauru, Chavantes, Ourinhos e Santa Cruz do Rio Pardo
              </strong>
            </span>
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/unidades"
              className="hover:text-uniclan-yellow transition-colors"
            >
              Ver telefones e endereços
            </Link>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("whatsapp_click", {
                  source: "header_topbar",
                })
              }
              className="inline-flex items-center gap-1.5 font-semibold text-uniclan-yellow hover:text-uniclan-yellow-bright transition-colors"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              Atendimento WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Navbar principal */}
      <div
        className={cn(
          "relative transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-soft"
            : "bg-white/90 backdrop-blur-sm"
        )}
      >
        <ScrollProgressBar />
        <div className="container flex h-[74px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Grupo Uniclan — Página Inicial"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-red rounded-lg shrink-0"
          >
            <UniclanLogo variant="light" />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-uniclan-red after:transition-all",
                    isActive
                      ? "text-uniclan-red font-bold after:w-full"
                      : "text-uniclan-slate hover:text-uniclan-red after:w-0 hover:after:w-full"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Link href="/unidades">
              <Button variant="outline" size="sm" className="gap-1.5">
                <Phone className="h-3.5 w-3.5 text-uniclan-red" />
                Unidades
              </Button>
            </Link>
            <Link
              href="/contato"
              onClick={() =>
                trackConversionEvent("cta_click", {
                  source: "header_associar",
                })
              }
            >
              <Button variant="cta" size="sm" className="px-4 h-10 text-sm">
                Quero me Associar
              </Button>
            </Link>
          </div>

          {/* Mobile / Tablet Drawer */}
          <div className="flex xl:hidden items-center gap-2">
            <Link
              href="/contato"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-uniclan-yellow px-3 text-xs font-bold text-uniclan-ink shadow-sm"
            >
              Associar
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Abrir menu de navegação"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-uniclan-hairline bg-white text-uniclan-ink hover:bg-uniclan-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-red"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent>
                <SheetTitle className="sr-only">
                  Menu Grupo Uniclan
                </SheetTitle>
                <div className="pt-2 pb-6 border-b border-uniclan-hairline">
                  <UniclanLogo variant="light" showSlogan />
                </div>
                <nav
                  aria-label="Menu mobile"
                  className="flex flex-col gap-1 py-6 overflow-y-auto"
                >
                  <SheetClose asChild>
                    <Link
                      href="/"
                      className={cn(
                        "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                        pathname === "/"
                          ? "bg-uniclan-red-tint text-uniclan-red"
                          : "text-uniclan-ink hover:bg-uniclan-red-tint hover:text-uniclan-red"
                      )}
                    >
                      Início
                    </Link>
                  </SheetClose>
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <SheetClose asChild key={link.href}>
                        <Link
                          href={link.href}
                          className={cn(
                            "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                            isActive
                              ? "bg-uniclan-red-tint text-uniclan-red"
                              : "text-uniclan-ink hover:bg-uniclan-red-tint hover:text-uniclan-red"
                          )}
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>
                <div className="mt-auto flex flex-col gap-3 pt-4 border-t border-uniclan-hairline">
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent("whatsapp_click", {
                        source: "mobile_drawer",
                      })
                    }
                  >
                    <Button variant="whatsapp" className="w-full">
                      <WhatsAppIcon className="h-4 w-4" />
                      Falar pelo WhatsApp
                    </Button>
                  </a>
                  <SheetClose asChild>
                    <Link href="/contato">
                      <Button variant="cta" className="w-full">
                        Solicitar Contato
                      </Button>
                    </Link>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
