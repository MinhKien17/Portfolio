import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type MaskedWordProps = {
  text: string;
  delay?: number;
  className?: string;
};

/**
 * A clip-path typography reveal. The settled clip overshoots the line box on every
 * side, so Merriweather's serifs, descenders and Vietnamese diacritics never clip.
 */
export default function MaskedWord({
  text,
  delay = 0,
  className,
}: MaskedWordProps) {
  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      initial={{
        clipPath: "inset(0% 0% 100% 0%)",
        y: "0.18em",
        opacity: 0,
      }}
      animate={{
        clipPath: "inset(-35% -8% -45% -8%)",
        y: "0em",
        opacity: 1,
      }}
      transition={{ delay, duration: 0.62, ease: EASE }}
    >
      {text}
    </motion.span>
  );
}
