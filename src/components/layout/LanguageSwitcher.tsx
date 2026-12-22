import { useLanguage, type Language } from "../../context/LanguageContext";

const options: Language[] = ["en", "vi"];

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className="flex items-center rounded-full border border-line bg-bg p-0.5 transition-colors duration-200"
    >
      {options.map((option) => {
        const active = language === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setLanguage(option)}
            aria-pressed={active}
            className={`rounded-full px-2 py-1 font-mono text-[0.6875rem] font-semibold leading-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              active
                ? "bg-accent text-accent-fg"
                : "text-muted hover:text-fg"
            }`}
          >
            {option.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
