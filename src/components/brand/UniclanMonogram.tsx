"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Traçados vetoriais oficiais do monograma "U" entrelaçado do Grupo Uniclan
 * no sistema de coordenadas 774 x 1024.
 */
export const UNICLAN_MONOGRAM_PATHS = {
  archesAndBridge:
    "M 18.5 620 V 141.25 A 122.75 122.75 0 0 1 264 141.25 V 620 C 264 715 325 759 387 759 C 449 759 509.5 715 509.5 620 V 141.25 A 122.75 122.75 0 0 1 755 141.25 V 620",
  outerRim:
    "M 18.5 620 C 18.5 880 168 1005 387 1005 C 606 1005 755 880 755 620",
  crossLeftToRight:
    "M 18.5 620 C 18.5 840 232 936 387 849 C 466 805 509.5 722 509.5 620",
  crossRightToLeft:
    "M 755 620 C 755 840 542 936 387 849 C 308 805 264 722 264 620",
} as const;

export const UNICLAN_MONOGRAM_PATH_LIST = [
  UNICLAN_MONOGRAM_PATHS.archesAndBridge,
  UNICLAN_MONOGRAM_PATHS.outerRim,
  UNICLAN_MONOGRAM_PATHS.crossLeftToRight,
  UNICLAN_MONOGRAM_PATHS.crossRightToLeft,
] as const;

interface UniclanMonogramProps {
  className?: string;
  animated?: boolean;
  strokeColor?: string;
  strokeWidth?: number;
}

export function UniclanMonogram({
  className,
  animated = false,
  strokeColor,
  strokeWidth = 38,
}: UniclanMonogramProps) {
  const gradId = useId();
  const strokeRef = strokeColor || `url(#${gradId})`;

  return (
    <svg
      viewBox="0 0 774 1024"
      className={cn("overflow-visible", className)}
      fill="none"
      aria-hidden="true"
    >
      {!strokeColor ? (
        <defs>
          <linearGradient
            id={gradId}
            x1="0"
            y1="0"
            x2="774"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#668138" />
            <stop offset="48%" stopColor="#A66226" />
            <stop offset="100%" stopColor="#E11826" />
          </linearGradient>
        </defs>
      ) : null}

      {UNICLAN_MONOGRAM_PATH_LIST.map((d, idx) =>
        animated ? (
          <motion.path
            key={idx}
            d={d}
            stroke={strokeRef}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: {
                duration: idx === 0 ? 0.42 : 0.34,
                delay: idx === 0 ? 0 : 0.06 + (idx - 1) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              },
              opacity: { duration: 0.16 },
            }}
          />
        ) : (
          <path
            key={idx}
            d={d}
            stroke={strokeRef}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )
      )}
    </svg>
  );
}
