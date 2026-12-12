"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ParticleSpec {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  hideOnMobile?: boolean;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, x: 10, y: 18, size: 4, duration: 5.5, delay: 0.2 },
  { id: 2, x: 22, y: 74, size: 3, duration: 6.2, delay: 1.4, hideOnMobile: true },
  { id: 3, x: 35, y: 28, size: 5, duration: 4.8, delay: 0.9 },
  { id: 4, x: 48, y: 82, size: 3.5, duration: 6.8, delay: 2.1, hideOnMobile: true },
  { id: 5, x: 61, y: 20, size: 4.5, duration: 5.2, delay: 0.6 },
  { id: 6, x: 74, y: 65, size: 3, duration: 6.4, delay: 1.8, hideOnMobile: true },
  { id: 7, x: 86, y: 34, size: 5, duration: 5.0, delay: 1.1 },
  { id: 8, x: 91, y: 78, size: 4, duration: 5.9, delay: 2.5 },
  { id: 9, x: 15, y: 48, size: 3.5, duration: 6.0, delay: 1.9, hideOnMobile: true },
  { id: 10, x: 79, y: 14, size: 4, duration: 5.4, delay: 0.4 },
];

interface GoldParticlesProps {
  className?: string;
}

export function GoldParticles({ className = "" }: GoldParticlesProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: [0.15, 0.85, 0.2],
            scale: [0.8, 1.25, 0.8],
            y: [0, -14, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          className={`absolute rounded-full bg-gold-bright shadow-[0_0_8px_rgba(217,182,107,0.8)] will-change-transform ${
            p.hideOnMobile ? "hidden sm:block" : ""
          }`}
        />
      ))}
    </div>
  );
}
