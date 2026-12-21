"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { LANG_COOKIE, plural, tr, type Lang } from "@/lib/leads/i18n";
import { fmtAgo, fmtWhen } from "@/lib/leads/format";

const Ctx = createContext<Lang>("bs");

export function I18nProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>;
}

export function setLang(l: Lang) {
  document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  window.location.reload();
}

export function useT() {
  const lang = useContext(Ctx);
  const t = useCallback((s: string, v?: Record<string, string | number>) => tr(lang, s, v), [lang]);
  return useMemo(
    () => ({
      lang,
      t,
      when: (iso: string | null) => fmtWhen(iso, lang),
      ago: (iso: string) => fmtAgo(iso, lang),
      p: (n: number, bs: [string, string, string], en: [string, string]) => `${n} ${plural(lang, n, bs, en)}`,
    }),
    [lang, t],
  );
}
