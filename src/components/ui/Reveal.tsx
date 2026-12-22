import { motion } from "motion/react";
import type { ReactNode } from "react";

const ENTER_EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * One-shot below-the-fold scroll reveal using only transform and opacity.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay, ease: ENTER_EASE }}
    >
      {children}
    </motion.div>
  );
}
