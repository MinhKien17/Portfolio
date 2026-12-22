import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";

type LoadingScreenProps = {
  onComplete: () => void;
  initials?: string;
};

const MIN_DISPLAY = 900;
const READY_CAP = 550;
const EXIT_DURATION = 0.25;
const EXIT_EASE = [0.22, 1, 0.36, 1] as const;

export default function LoadingScreen({
  onComplete,
  initials = "MK",
}: LoadingScreenProps) {
  const { language, t } = useLanguage();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Hold briefly so visitors see the intro splash while fonts and hero portrait decode.
  useEffect(() => {
    const startedAt = performance.now();
    let settleTimer: number | undefined;
    let cancelled = false;
    let settled = false;

    const settle = () => {
      if (settled || cancelled) return;
      settled = true;
      const wait = Math.max(0, MIN_DISPLAY - (performance.now() - startedAt));
      settleTimer = window.setTimeout(() => {
        if (!cancelled) onCompleteRef.current();
      }, wait);
    };

    const cap = window.setTimeout(settle, READY_CAP);
    const portrait = document.querySelector<HTMLImageElement>(
      ".home-portrait__img",
    );

    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      portrait?.decode().catch(() => undefined) ?? Promise.resolve(),
    ]).then(
      () => {
        window.clearTimeout(cap);
        settle();
      },
      () => {
        window.clearTimeout(cap);
        settle();
      },
    );

    return () => {
      cancelled = true;
      window.clearTimeout(cap);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
    };
  }, []);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={t("loading.ariaLabel")}
      lang={language}
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: EXIT_DURATION, ease: EXIT_EASE }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0f172a]"
    >
      <div className="splash-panel flex w-full max-w-sm flex-col items-center px-6 text-center">
        <div className="relative">
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/30 blur-2xl"
          />
          <div className="splash-tile flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-2xl shadow-indigo-500/30">
            <span className="text-xl font-bold text-white">{initials}</span>
          </div>
          {/* 2px border matches the backdrop so the dot reads as punched out. */}
          <div className="absolute -right-1 -top-1 h-5 w-5 rounded-full border-2 border-[#0f172a] bg-emerald-400" />
        </div>

        <div className="splash-copy mt-7 w-full">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-indigo-300/80">
            {t("loading.eyebrow")}
          </p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-white text-balance">
            {t("loading.title")}
          </p>
          <p className="mt-2 text-sm font-medium text-indigo-200/75">
            {t("loading.subtitle")}
          </p>
        </div>

        <div className="mt-7 h-[2px] w-32 overflow-hidden bg-white/15">
          <span className="splash-progress__bar block h-full w-full bg-emerald-400" />
        </div>

        <p className="mt-3 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-indigo-300/70">
          {t("loading.status")}
        </p>
      </div>
    </motion.div>
  );
}
