"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ScrollTitleAccent } from "@/components/motion/ScrollTitleAccent";
import { Badge } from "@/components/ui/badge";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageBanner({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumbLabel,
}: PageBannerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-clinical-mesh pt-10 pb-14 sm:pt-14 sm:pb-16">
      {/* Linha arquitetônica orgânica sutil no topo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 180"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-24 opacity-80"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M -20 130 C 260 60 510 165 780 95 C 975 45 1100 110 1220 70"
          stroke="#C8102E"
          strokeOpacity="0.14"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="container relative">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs font-medium text-uniclan-slate"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-uniclan-red transition-colors"
          >
            <Home className="h-3.5 w-3.5" />
            Início
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-uniclan-slate/50" />
          <span className="font-semibold text-uniclan-red">
            {breadcrumbLabel}
          </span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <Badge variant="institutional">{eyebrow}</Badge>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-uniclan-ink leading-[1.15] tracking-[-0.02em]">
            {title}{" "}
            {highlight ? (
              <span className="text-uniclan-red">{highlight}</span>
            ) : null}
          </h1>
          <ScrollTitleAccent />
          <p className="text-base sm:text-[1.0625rem] leading-[1.65] text-uniclan-slate max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
