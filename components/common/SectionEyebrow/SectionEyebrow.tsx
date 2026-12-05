"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type SectionEyebrowProps = {
  children: ReactNode;
  className?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export const SectionEyebrow = ({
  children,
  className = "",
}: SectionEyebrowProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        ease: EASE,
      }}
      className={`inline-flex items-center gap-3 rounded-full border border-[#CBEAD9] bg-[#F0FBF5] px-5 py-2 text-[#087A43] ${className}`}
    >
      <span className="inline-flex flex-wrap items-center justify-center gap-2 font-poppins text-sm font-semibold sm:text-base">
        {children}
      </span>
    </motion.div>
  );
};
