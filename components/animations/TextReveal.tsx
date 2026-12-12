"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  staggerContainerVariants,
  textLineVariants,
  viewportOnce,
} from "@/lib/animations";

interface TextRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  immediate?: boolean;
}

export function TextReveal({
  lines,
  className = "",
  lineClassName = "",
  immediate = false,
}: TextRevealProps) {
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : viewportOnce}
      className={className}
    >
      {lines.map((line, index) => (
        <motion.span
          key={`${line}-${index}`}
          variants={textLineVariants}
          className={`block ${lineClassName}`}
        >
          {line}
        </motion.span>
      ))}
    </motion.div>
  );
}
