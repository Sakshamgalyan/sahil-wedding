"use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";
import { pageTransitionVariants } from "@/lib/animations";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        variants={pageTransitionVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
