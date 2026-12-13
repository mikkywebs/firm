"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds, for revealing a sequence of siblings. */
  delay?: number;
  /** Direction the content slides in from. */
  direction?: "up" | "left" | "right" | "none";
};

const offsets: Record<NonNullable<RevealProps["direction"]>, { x?: number; y?: number }> = {
  up: { y: 24 },
  left: { x: -24 },
  right: { x: 24 },
  none: {},
};

/**
 * Fades + slides content in as it scrolls into view. Wrap any section or
 * card with this instead of hand-rolling IntersectionObserver logic.
 * Animates once, the first time it's seen, so re-scrolling past it doesn't
 * replay the motion.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: RevealProps) {
  const offset = offsets[direction];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
