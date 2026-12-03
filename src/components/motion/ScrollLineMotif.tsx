"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { UNICLAN_MONOGRAM_PATH_LIST } from "@/components/brand/UniclanMonogram";

export type MotifVariant =
  | "ecg-cross"
  | "care-flower"
  | "stethoscope-heart"
  | "three-nodes"
  | "route-pin"
  | "uniclan-heart";

interface ScrollLineMotifProps {
  variant: MotifVariant;
  className?: string;
}

export function ScrollLineMotif({ variant, className }: ScrollLineMotifProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 94%", "center 48%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const accentOpacity = useTransform(smoothProgress, [0.4, 0.9], [0, 1]);
  const haloScale = useTransform(smoothProgress, [0.35, 0.92], [0.5, 1.05]);
  const pathStyle = prefersReduced ? undefined : { pathLength: smoothProgress };
  const accentStyle = prefersReduced ? undefined : { opacity: accentOpacity };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative w-full overflow-hidden py-3 sm:py-5 select-none",
        className
      )}
    >
      <div className="container flex items-center justify-center">
        <svg
          viewBox="0 0 900 96"
          className="h-16 sm:h-24 w-full max-w-5xl overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient
              id={`motif-grad-${variant}`}
              x1="0"
              y1="48"
              x2="900"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#C8102E" stopOpacity="0.1" />
              <stop offset="22%" stopColor="#C8102E" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#C8102E" stopOpacity="0.95" />
              <stop offset="78%" stopColor="#F7B500" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#F7B500" stopOpacity="0.12" />
            </linearGradient>

            <linearGradient
              id={`motif-echo-${variant}`}
              x1="0"
              y1="48"
              x2="900"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F7B500" stopOpacity="0.05" />
              <stop offset="35%" stopColor="#F7B500" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#C8102E" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#C8102E" stopOpacity="0.05" />
            </linearGradient>

            <radialGradient id={`motif-halo-${variant}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F7B500" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#C8102E" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#C8102E" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Halo luminoso suave atrás do ícone central */}
          <motion.circle
            cx="450"
            cy="48"
            r="42"
            fill={`url(#motif-halo-${variant})`}
            style={
              prefersReduced
                ? undefined
                : {
                    opacity: accentOpacity,
                    scale: haloScale,
                    transformOrigin: "450px 48px",
                  }
            }
          />

          {variant === "ecg-cross" && (
            <>
              {/* Linha de eco paralela dourada */}
              <motion.path
                d="M 24 54 C 155 54 240 54 315 54 M 585 54 C 660 54 745 54 876 54"
                stroke={`url(#motif-echo-${variant})`}
                strokeWidth="1.2"
                strokeDasharray="4 4"
                strokeLinecap="round"
                style={pathStyle}
              />
              {/* Onda ECG entrando na cruz */}
              <motion.path
                d="M 12 48 L 290 48 L 312 48 L 328 24 L 346 72 L 364 16 L 382 64 L 398 48 L 424 48"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={pathStyle}
              />
              <motion.path
                d="M 424 40 H 442 V 22 H 458 V 40 H 476 V 56 H 458 V 74 H 442 V 56 H 424 Z"
                stroke="#C8102E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={pathStyle}
              />
              <motion.path
                d="M 476 48 L 888 48"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2.1"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.circle
                cx="450"
                cy="48"
                r="4.2"
                fill="#F7B500"
                style={accentStyle}
              />
            </>
          )}

          {variant === "care-flower" && (
            <>
              <motion.path
                d="M 16 54 C 160 66 280 34 398 48"
                stroke={`url(#motif-echo-${variant})`}
                strokeWidth="1.3"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.path
                d="M 12 48 C 160 48 290 48 408 48"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.path
                d="M 450 15 C 466 15 470 38 450 48 C 430 38 434 15 450 15 Z M 483 48 C 483 64 460 68 450 48 C 460 28 483 32 483 48 Z M 450 81 C 434 81 430 58 450 48 C 470 58 466 81 450 81 Z M 417 48 C 417 32 440 28 450 48 C 440 68 417 64 417 48 Z"
                stroke="#C8102E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={pathStyle}
              />
              <motion.path
                d="M 492 48 C 610 48 740 48 888 48"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.path
                d="M 502 48 C 620 62 740 30 884 42"
                stroke={`url(#motif-echo-${variant})`}
                strokeWidth="1.3"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.circle
                cx="450"
                cy="48"
                r="5"
                fill="#F7B500"
                style={accentStyle}
              />
            </>
          )}

          {variant === "stethoscope-heart" && (
            <>
              <motion.path
                d="M 12 50 C 175 50 305 50 398 50 C 416 50 418 22 434 22 C 444 22 450 32 450 36 C 450 32 456 22 466 22 C 482 22 484 50 502 50 C 595 50 725 50 888 50"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={pathStyle}
              />
              <motion.path
                d="M 450 36 C 442 24 426 26 426 41 C 426 57 450 70 450 70 C 450 70 474 57 474 41 C 474 26 458 24 450 36 Z"
                stroke="#C8102E"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={pathStyle}
              />
              <motion.path
                d="M 60 58 C 190 58 310 58 400 58 M 500 58 C 590 58 710 58 840 58"
                stroke={`url(#motif-echo-${variant})`}
                strokeWidth="1.25"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.circle
                cx="450"
                cy="70"
                r="3.8"
                fill="#F7B500"
                style={accentStyle}
              />
            </>
          )}

          {variant === "three-nodes" && (
            <>
              <motion.path
                d="M 12 54 C 150 54 270 54 360 54 C 390 54 404 32 450 32 C 496 32 510 54 540 54 C 630 54 750 54 888 54"
                stroke={`url(#motif-echo-${variant})`}
                strokeWidth="1.25"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.path
                d="M 12 48 C 145 48 265 48 352 48 C 382 48 398 26 450 26 C 502 26 518 48 548 48 C 635 48 755 48 888 48"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.circle
                cx="388"
                cy="39"
                r="8"
                fill="#FFFFFF"
                stroke="#C8102E"
                strokeWidth="2"
                style={accentStyle}
              />
              <motion.circle
                cx="450"
                cy="26"
                r="9.5"
                fill="#FFFFFF"
                stroke="#F7B500"
                strokeWidth="2.2"
                style={accentStyle}
              />
              <motion.circle
                cx="512"
                cy="39"
                r="8"
                fill="#FFFFFF"
                stroke="#C8102E"
                strokeWidth="2"
                style={accentStyle}
              />
              <motion.circle
                cx="450"
                cy="26"
                r="3.4"
                fill="#C8102E"
                style={accentStyle}
              />
            </>
          )}

          {variant === "route-pin" && (
            <>
              <motion.path
                d="M 12 56 C 150 56 280 74 410 54"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.path
                d="M 450 76 C 450 76 474 52 474 35 C 474 21.7 463.3 11 450 11 C 436.7 11 426 21.7 426 35 C 426 52 450 76 450 76 Z"
                stroke="#C8102E"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={pathStyle}
              />
              <motion.path
                d="M 442 35 A 8 8 0 1 0 458 35 A 8 8 0 1 0 442 35"
                stroke="#F7B500"
                strokeWidth="2"
                style={pathStyle}
              />
              <motion.path
                d="M 490 54 C 620 34 750 56 888 56"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.path
                d="M 60 64 C 210 64 315 80 412 64 M 488 64 C 585 48 690 64 840 64"
                stroke={`url(#motif-echo-${variant})`}
                strokeWidth="1.2"
                strokeDasharray="4 4"
                strokeLinecap="round"
                style={pathStyle}
              />
            </>
          )}

          {variant === "uniclan-heart" && (
            <>
              <defs>
                <linearGradient
                  id="uniclan-official-u-grad"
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
              <motion.path
                d="M 12 48 C 165 48 290 48 408 48"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2"
                strokeLinecap="round"
                style={pathStyle}
              />
              <g transform="translate(425.8125, 16) scale(0.0625)">
                {UNICLAN_MONOGRAM_PATH_LIST.map((d, idx) => (
                  <motion.path
                    key={idx}
                    d={d}
                    stroke="url(#uniclan-official-u-grad)"
                    strokeWidth={38}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={pathStyle}
                  />
                ))}
              </g>
              <motion.path
                d="M 492 48 C 610 48 735 48 888 48"
                stroke={`url(#motif-grad-${variant})`}
                strokeWidth="2"
                strokeLinecap="round"
                style={pathStyle}
              />
              <motion.path
                d="M 70 55 C 195 55 305 55 404 55 M 496 55 C 595 55 705 55 830 55"
                stroke={`url(#motif-echo-${variant})`}
                strokeWidth="1.2"
                strokeLinecap="round"
                style={pathStyle}
              />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
