"use client";

import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { useFloat } from "@/components/ui/useFloat";

export function ScrollTopButton() {
  const { lang } = useLanguage();
  const show = useFloat(900, "#zakazi, #kontakt, #upit, #prijava");
  const wa = useFloat(500, "#zakazi, #kontakt, #upit, #prijava, footer");
  const admin = /^\/(admin|pregled)/.test(usePathname() ?? "");

  if (admin) return null;

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const label = lang === "en" ? "Back to top" : "Na vrh stranice";

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={label}
      tabIndex={show ? undefined : -1}
      title={label}
      className={`fixed right-5 z-40 w-11 h-11 rounded-2xl flex items-center justify-center
                  border border-[var(--border)] text-[var(--text-muted)]
                  bg-[color-mix(in_srgb,var(--surface)_92%,transparent)]
                  shadow-lg shadow-black/25
                  transition-[opacity,transform,border-color,color] duration-300
                  hover:text-[var(--text)] hover:border-brand-600/45 hover:-translate-y-0.5
                  ${wa ? "bottom-24" : "bottom-5"}
                  ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
    >
      <ArrowUp size={18} />
    </button>
  );
}
