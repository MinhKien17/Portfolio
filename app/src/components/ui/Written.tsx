import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

type WrittenProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * The shared line-wipe reveal. The shown clip ends well past the line box so
 * serif strokes and stacked Vietnamese marks are never cut once it settles.
 */
export default function Written({
  children,
  delay = 0,
  className,
}: WrittenProps) {
  return (
    <motion.span
      className={`block ${className ?? ""}`}
      initial={{
        opacity: 0,
        y: "0.35em",
        clipPath: "inset(0% 0% 100% 0%)",
      }}
      animate={{
        opacity: 1,
        y: "0em",
        clipPath: "inset(-30% -6% -40% -6%)",
      }}
      transition={{ delay, duration: 0.52, ease: EASE }}
    >
      {children}
    </motion.span>
  );
}
