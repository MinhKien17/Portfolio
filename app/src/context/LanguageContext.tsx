import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import en from "../locales/en.json";

export type Language = "en" | "vi";

const STORAGE_KEY = "portfolio.lang";

let cachedVi: unknown = null;
let viPromise: Promise<unknown> | null = null;

function loadViMessages(): Promise<unknown> {
  if (cachedVi) return Promise.resolve(cachedVi);
  if (!viPromise) {
    viPromise = import("../locales/vi.json").then((mod) => {
      cachedVi = mod.default;
      return cachedVi;
    });
  }
  return viPromise;
}

function lookup(source: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((value, part) => {
    if (value && typeof value === "object" && part in value) {
      return (value as Record<string, unknown>)[part];
    }
    return undefined;
  }, source);
}

function format(
  value: string,
  vars?: Record<string, string | number>,
): string {
  if (!vars) return value;
  return value.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Look up a dot-path string, falling back to English and then the key. */
  t: (key: string, vars?: Record<string, string | number>) => string;
  /** Look up an optional dot-path string without falling back to the raw key. */
  tOptional: (
    key: string,
    vars?: Record<string, string | number>,
  ) => string | undefined;
  /** Look up a dot-path string array. */
  tList: (key: string) => string[];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "vi") return stored;
    if (navigator.language.toLowerCase().startsWith("vi")) return "vi";
  } catch {
    /* storage unavailable: fall back to the browser language below */
    if (navigator.language.toLowerCase().startsWith("vi")) return "vi";
  }
  return "en";
}

// Kick off the Vietnamese chunk immediately if the initial locale is VI.
if (typeof window !== "undefined" && getInitialLanguage() === "vi") {
  void loadViMessages();
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [viMessages, setViMessages] = useState<unknown>(() => cachedVi);

  useEffect(() => {
    if (language !== "vi" || viMessages) return;
    let cancelled = false;
    void loadViMessages().then((data) => {
      if (!cancelled) setViMessages(data);
    });
    return () => {
      cancelled = true;
    };
  }, [language, viMessages]);

  const activeMessages = language === "vi" ? viMessages : en;

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const value = lookup(activeMessages, key) ?? lookup(en, key);
      if (import.meta.env.DEV && typeof value !== "string") {
        console.warn(`[i18n] Missing string for "${key}" (${language})`);
      }
      return typeof value === "string" ? format(value, vars) : key;
    },
    [activeMessages, language],
  );

  const tOptional = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const value = lookup(activeMessages, key) ?? lookup(en, key);
      return typeof value === "string" ? format(value, vars) : undefined;
    },
    [activeMessages],
  );

  const tList = useCallback(
    (key: string) => {
      const value = lookup(activeMessages, key) ?? lookup(en, key);
      return Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [];
    },
    [activeMessages],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t("meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"));
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      /* storage unavailable: the choice lasts for this session only */
    }
  }, [language, t]);

  const value = useMemo(
    () => ({ language, setLanguage, t, tOptional, tList }),
    [language, t, tOptional, tList],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }
  return context;
}
