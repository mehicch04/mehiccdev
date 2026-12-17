"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { useLanguage } from "@/components/ui/LanguageProvider";

const LABELS = {
  bs: { services: "Usluge", portfolio: "Portfolio", about: "O nama", saas: "Rent a car", pricing: "Cjenovnik", contact: "Kontakt", book: "Zakaži poziv", call: "Nazovite +387 62 784 029", solutions: "Rješenja", portfolioAll: "Sve reference" },
  en: { services: "Services", portfolio: "Portfolio", about: "About", saas: "Car rental", pricing: "Pricing", contact: "Contact", book: "Book a call", call: "Call +387 62 784 029", solutions: "Solutions", portfolioAll: "All references" },
};

const BOOKING_PAGES = ["/", "/rjesenja/rent-a-car", "/maximum", "/portfolio", "/zakazi", "/cjenovnik", "/o-nama"];


export function Navbar({ overDark = false }: { overDark?: boolean } = {}) {
  const [scrolled,   setScrolled]   = useState(false);
  const [past,       setPast]       = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang }           = useLanguage();
  const L = LABELS[(lang as "bs" | "en")] ?? LABELS.bs;
  const pathname = usePathname();
  const bookHref = BOOKING_PAGES.includes(pathname ?? "") ? "#zakazi" : "/zakazi";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (!overDark) return;
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      setPast(hero ? window.scrollY > hero.offsetTop + hero.offsetHeight - 64 : true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [overDark]);

  const dark = overDark && !past;
  const item = dark
    ? "text-[#CBD5E1] hover:text-white hover:bg-white/[0.07]"
    : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]";

  const NAV_LINKS = [
    { label: L.services,  href: "/#usluge"    },
    { label: L.about,     href: "/o-nama"     },
    { label: L.pricing,   href: "/cjenovnik"  },
  ];

  return (
    <>
      <header className={cn(
        "fixed top-0 inset-x-0 z-50 border-b transition-[background-color,border-color] duration-300",
        dark
          ? (scrolled ? "bg-[#0B1733]/80 border-white/[0.08]" : "bg-transparent border-transparent")
          : (scrolled ? "bg-white border-[#E5E7EB]" : "bg-transparent border-transparent")
      )} style={dark && scrolled ? { backdropFilter: "blur(14px) saturate(140%)", WebkitBackdropFilter: "blur(14px) saturate(140%)" } : undefined}>
        <nav className="max-w-7xl mx-auto h-16 px-6 lg:px-8 flex items-center justify-between">
          <a href="/" className="flex items-center" aria-label="mehiccdev, naslovna"
             onClick={(e) => {
               if (window.location.pathname !== "/") return;
               e.preventDefault();
               setMobileOpen(false);
               if (window.location.hash) history.replaceState(null, "", "/");
               window.scrollTo({ top: 0, behavior: "smooth" });
             }}>
            <Logo variant={dark ? "dark" : "light"} className="h-[17px] w-auto" mark markClassName="h-[30px] w-auto" />
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            <li>
              <a href="/rjesenja/rent-a-car"
                 className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${item}`}>
                {L.saas}
              </a>
            </li>

            <li>
              <a href="/portfolio"
                 className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${item}`}>
                {L.portfolio}
              </a>
            </li>

            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${item}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <div className={`relative flex items-center rounded-full border p-0.5 transition-colors duration-300 ${dark ? "border-white/15 bg-white/[0.06]" : "border-[var(--border)] bg-[var(--surface)]"}`}
                 role="group" aria-label="Language">
              <span aria-hidden
                    className={`absolute top-0.5 bottom-0.5 left-0.5 w-8 rounded-full border
                                transition-transform duration-300 ease-out
                                ${dark ? "bg-white/15 border-white/25" : "bg-brand-600/15 border-brand-600/35"}
                                ${lang === "en" ? "translate-x-8" : ""}`} />
              <button onClick={() => setLang("bs")} aria-label="Bosanski"
                      className={`relative z-10 w-8 h-7 flex items-center justify-center rounded-full
                                  transition-opacity duration-200 ${lang === "en" ? "opacity-45 hover:opacity-80" : ""}`}>
                <FlagBA />
              </button>
              <button onClick={() => setLang("en")} aria-label="English"
                      className={`relative z-10 w-8 h-7 flex items-center justify-center rounded-full
                                  transition-opacity duration-200 ${lang === "bs" ? "opacity-45 hover:opacity-80" : ""}`}>
                <FlagGB />
              </button>
            </div>

            <a
              href={bookHref}
              className={dark
                ? "hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#0F172A] text-sm font-bold transition-colors duration-200 hover:bg-[#E2E8F0]"
                : "hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 text-white text-sm font-bold shadow-lg shadow-brand-600/25 transition-all duration-200 hover:shadow-xl hover:shadow-brand-600/40 hover:-translate-y-0.5"}
            >
              {L.book}
              <ArrowUpRight size={14} />
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-xl transition-colors duration-200 ${dark ? "text-white hover:bg-white/10" : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]"}`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[74px] inset-x-3 z-40 lg:hidden
                       rounded-2xl border border-[var(--border)]
                       bg-[var(--bg)] shadow-2xl shadow-black/20 overflow-hidden"
          >
            <nav className="px-5 py-4 flex flex-col">
              <a href="/rjesenja/rent-a-car" onClick={() => setMobileOpen(false)}
                 className="flex items-center justify-between text-[15px] font-semibold text-[var(--text)] py-3.5
                            border-b border-[var(--border)]">
                {L.saas}
                <ArrowUpRight size={14} className="text-[var(--text-muted)]" />
              </a>

              <a href="/portfolio" onClick={() => setMobileOpen(false)}
                 className="flex items-center justify-between text-[15px] font-semibold text-[var(--text)] py-3.5
                            border-b border-[var(--border)]">
                {L.portfolio}
                <ArrowUpRight size={14} className="text-[var(--text-muted)]" />
              </a>

              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between text-[15px] font-semibold text-[var(--text)] py-3.5
                             border-b border-[var(--border)] last:border-0"
                >
                  <span className="relative inline-block">
                    {link.label}
                  </span>
                  <ArrowUpRight size={14} className="text-[var(--text-muted)]" />
                </a>
              ))}
              <a
                href={bookHref}
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl
                           bg-gradient-to-r from-brand-600 to-brand-500 text-white font-bold
                           shadow-lg shadow-brand-600/25 transition-all"
              >
                {L.book} <ArrowUpRight size={15} />
              </a>
              <a
                href="tel:+38762784029"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-xl border border-[var(--border)]
                           text-[15px] font-semibold text-[var(--text)]"
              >
                {L.call}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function FlagBA() {
  return (
    <svg width="20" height="14" viewBox="0 0 40 28" aria-hidden className="rounded-[3px]">
      <rect width="40" height="28" fill="#002395" />
      <path d="M10 0 L30 0 L30 28 Z" fill="#FECB00" />
      <circle cx="7.5"  cy="4"    r="2.6" fill="#fff" />
      <circle cx="11.5" cy="9.5"  r="2.6" fill="#fff" />
      <circle cx="15.5" cy="15"   r="2.6" fill="#fff" />
      <circle cx="19.5" cy="20.5" r="2.6" fill="#fff" />
    </svg>
  );
}

function FlagGB() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden className="rounded-[3px]">
      <rect width="20" height="14" fill="#012169" />
      <path d="M0 0 L20 14 M20 0 L0 14" stroke="#fff" strokeWidth="2.6" />
      <path d="M0 0 L20 14 M20 0 L0 14" stroke="#C8102E" strokeWidth="1.1" />
      <path d="M10 0 V14 M0 7 H20" stroke="#fff" strokeWidth="4.4" />
      <path d="M10 0 V14 M0 7 H20" stroke="#C8102E" strokeWidth="2.4" />
    </svg>
  );
}
