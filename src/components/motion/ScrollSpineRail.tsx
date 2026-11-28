"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function ScrollSpineRail() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden min-[1380px]:block fixed left-5 top-28 bottom-12 w-7 z-20"
    >
      <svg
        viewBox="0 0 28 600"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
        fill="none"
      >
        <path
          d="M 14 12 C 14 110 8 150 14 210 C 20 270 14 330 14 395 C 14 455 8 505 14 588"
          stroke="#C8102E"
          strokeOpacity="0.12"
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Eco paralelo sutil dourado */}
        <motion.path
          d="M 19 16 C 19 114 13 154 19 214 C 25 274 19 334 19 399 C 19 459 13 509 19 588"
          stroke="#F7B500"
          strokeOpacity="0.32"
          strokeWidth="1"
          strokeDasharray="3 5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: smoothProgress }}
        />

        <motion.path
          d="M 14 12 C 14 110 8 150 14 210 C 20 270 14 330 14 395 C 14 455 8 505 14 588"
          stroke="url(#uniclan-spine-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: smoothProgress }}
        />

        <defs>
          <linearGradient
            id="uniclan-spine-gradient"
            x1="0"
            y1="0"
            x2="0"
            y2="600"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#C8102E" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E11D2E" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#F7B500" stopOpacity="0.95" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
