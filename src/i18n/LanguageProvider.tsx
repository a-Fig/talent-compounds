import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { en, vi, type Strings } from "./strings";

export type Lang = "en" | "vi";

const STORAGE_KEY = "tc-lang";

const dictionaries: Record<Lang, Strings> = { en, vi };

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Strings;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "vi" || stored === "en" ? stored : "en";
  } catch {
    return "en";
  }
}

/**
 * Hand-rolled i18n context (no deps). Persists the active language to
 * localStorage (`tc-lang`), default "en". Wraps the whole app in main.tsx.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // localStorage unavailable (private browsing, etc.) — non-fatal for v0
    }
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Returns the active language, setter, and typed strings object. */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}

/** Convenience hook for the common case of just needing the strings object. */
export function useT(): Strings {
  return useLanguage().t;
}
