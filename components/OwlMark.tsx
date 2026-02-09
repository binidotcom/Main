"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type OwlMarkProps = {
  className?: string;
  watermark?: boolean;
};

export function OwlMark({ className, watermark = false }: OwlMarkProps) {
  const reduceMotion = useReducedMotion();

  const floatAnimation = reduceMotion
    ? {}
    : {
        y: [0, -4, 0],
        rotate: [0, -1, 0],
        transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
      };

  const blinkAnimation = reduceMotion
    ? {}
    : {
        scaleY: [1, 0.1, 1],
        transition: {
          duration: 0.25,
          repeat: Infinity,
          repeatDelay: 4 + Math.random() * 3
        }
      };

  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={cn(
        "h-40 w-40 text-white",
        watermark && "opacity-10",
        className
      )}
      style={{ color: "white" }}
      animate={floatAnimation}
    >
      <motion.circle
        cx="100"
        cy="110"
        r="60"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="2"
      />
      <motion.path
        d="M40 100c10-32 30-50 60-50s50 18 60 50"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <motion.circle cx="70" cy="110" r="18" stroke="currentColor" strokeWidth="3" fill="none" />
      <motion.circle cx="130" cy="110" r="18" stroke="currentColor" strokeWidth="3" fill="none" />
      <motion.circle
        cx="70"
        cy="110"
        r="8"
        fill="currentColor"
        animate={blinkAnimation}
      />
      <motion.circle
        cx="130"
        cy="110"
        r="8"
        fill="currentColor"
        animate={blinkAnimation}
      />
      <motion.path
        d="M100 128l-10 12h20l-10-12z"
        fill="currentColor"
      />
      <motion.path
        d="M60 58l-18-20M140 58l18-20"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}
