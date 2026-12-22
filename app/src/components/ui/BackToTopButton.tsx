import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function BackToTopButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("actions.backToTop")}
      aria-hidden={!visible || undefined}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-fg shadow-[0_12px_28px_-12px_rgba(8,6,22,0.32)] backdrop-blur-sm transition-all duration-200 hover:border-accent-secondary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
      <span>{t("actions.backToTop")}</span>
    </button>
  );
}
