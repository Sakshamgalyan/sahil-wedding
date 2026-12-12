"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  fadeDownVariants,
  fadeInVariants,
  fadeUpVariants,
  imageRevealVariants,
  scaleRevealVariants,
  sectionRevealVariants,
  viewportOnce,
} from "@/lib/animations";

type RevealPreset =
  | "fadeIn"
  | "fadeUp"
  | "fadeDown"
  | "scale"
  | "image"
  | "section";

const presetMap: Record<RevealPreset, Variants> = {
  fadeIn: fadeInVariants,
  fadeUp: fadeUpVariants,
  fadeDown: fadeDownVariants,
  scale: scaleRevealVariants,
  image: imageRevealVariants,
  section: sectionRevealVariants,
};

interface ScrollRevealProps {
  children: React.ReactNode;
  preset?: RevealPreset;
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  preset = "fadeUp",
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const variants = presetMap[preset];

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={delay ? { delay } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
