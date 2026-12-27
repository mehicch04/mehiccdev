"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
}

const KEY = "mehiccdev-lang";
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children, force }: { children: React.ReactNode; force?: Language }) {
  const [own, setLangState] = useState<Language>("bs");
  const lang = force ?? own;

  useEffect(() => {
    if (force) return;
    try {
      if (localStorage.getItem(KEY) === "en") setLangState("en");
    } catch {}
  }, [force]);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = (next: Language) => {
    if (force) return;
    setLangState(next);
    try { localStorage.setItem(KEY, next); } catch {}
  };

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
