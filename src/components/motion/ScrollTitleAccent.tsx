"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollTitleAccentProps {
  variant?: "red" | "light";
  align?: "left" | "center";
  className?: string;
}

export function ScrollTitleAccent({
  variant = "red",
  align = "left",
  className,
}: ScrollTitleAccentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "center 64%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    restDelta: 0.001,
  });

  const primaryStroke = variant === "light" ? "#F7B500" : "#C8102E";
  const secondaryStroke =
    variant === "light" ? "rgba(255,255,255,0.65)" : "#F7B500";
  const pathStyle = prefersReduced ? undefined : { pathLength: smooth };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "relative flex items-center pt-1 select-none",
        align === "center" ? "justify-center" : "justify-start",
        className
      )}
    >
      <svg
        viewBox="0 0 180 18"
        className="h-4 w-36 sm:w-44 overflow-visible"
        fill="none"
      >
        <motion.path
          d="M 4 10 C 44 10 82 3 132 9 C 148 11 162 8 172 8"
          stroke={primaryStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          style={pathStyle}
        />
        <motion.path
          d="M 18 15 C 62 15 104 12 152 14"
          stroke={secondaryStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          style={pathStyle}
        />
        <motion.circle
          cx="173"
          cy="8"
          r="2.8"
          fill={variant === "light" ? "#FFFFFF" : "#F7B500"}
          style={prefersReduced ? undefined : { opacity: smooth }}
        />
      </svg>
    </div>
  );
}
