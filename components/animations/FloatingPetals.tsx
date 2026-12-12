"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PetalSpec {
  id: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  rotateTo: number;
  tone: string;
  hideOnMobile?: boolean;
}

const PETALS: PetalSpec[] = [
  { id: 1, leftPercent: 6, size: 15, duration: 15, delay: 0, driftX: 28, rotateTo: 220, tone: "#D9948E" },
  { id: 2, leftPercent: 16, size: 12, duration: 18, delay: 2.4, driftX: -24, rotateTo: 180, tone: "#DFB356", hideOnMobile: true },
  { id: 3, leftPercent: 27, size: 16, duration: 16, delay: 4.5, driftX: 34, rotateTo: 250, tone: "#E5BFA8" },
  { id: 4, leftPercent: 41, size: 13, duration: 19, delay: 1.2, driftX: -30, rotateTo: 200, tone: "#D9948E", hideOnMobile: true },
  { id: 5, leftPercent: 56, size: 14, duration: 17, delay: 3.8, driftX: 22, rotateTo: 240, tone: "#C89F4A" },
  { id: 6, leftPercent: 69, size: 16, duration: 15.5, delay: 0.7, driftX: -28, rotateTo: 210, tone: "#E2B5AC", hideOnMobile: true },
  { id: 7, leftPercent: 81, size: 13, duration: 18.5, delay: 5.1, driftX: 24, rotateTo: 190, tone: "#DFB356" },
  { id: 8, leftPercent: 92, size: 15, duration: 16.5, delay: 2.9, driftX: -22, rotateTo: 230, tone: "#D9948E" },
];

interface FloatingPetalsProps {
  className?: string;
}

export function FloatingPetals({ className = "" }: FloatingPetalsProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, petal.driftX, -petal.driftX * 0.6, petal.driftX * 0.4],
            opacity: [0, 0.7, 0.65, 0],
            rotate: [0, petal.rotateTo],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: `${petal.leftPercent}%` }}
          className={`absolute top-0 will-change-transform ${
            petal.hideOnMobile ? "hidden sm:block" : ""
          }`}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.3}
            viewBox="0 0 18 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 1C13.5 5.5 16.5 11.5 14.5 17.5C13 21.5 9.5 23 9 23C8.5 23 5 21.5 3.5 17.5C1.5 11.5 4.5 5.5 9 1Z"
              fill={petal.tone}
              fillOpacity="0.65"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
