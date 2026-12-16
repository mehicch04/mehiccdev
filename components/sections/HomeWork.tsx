"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";

type L = "bs" | "en";
type Item = { name: string; tag: string; img: string; shot: string; href: string; desc: string; stats: { v: string; l: string }[] };

const T: Record<L, { label: string; h: string; sub: string; all: string; open: string; items: Item[] }> = {
  bs: {
    label: "Projekti",
    h: "Sistemi koji rade svaki dan",
    sub: "Dva rent a cara, dvije flote, isti cilj: manje poruka, više rezervacija.",
    all: "Svi projekti",
    open: "Pogledajte projekat",
    items: [
      {
        name: "Fast & Furious", tag: "Premium paket · Banja Luka", img: "/portfolio/ff-kalendar-svijetla.webp", shot: "Kalendar flote", href: "/fast-furious",
        desc: "Gost sam bira auto i termin na tri jezika, a vlasnik cijelu flotu vidi na jednoj vremenskoj liniji.",
        stats: [{ v: "35", l: "automobila u sistemu" }, { v: "6", l: "mjesta preuzimanja" }, { v: "3", l: "jezika" }],
      },
      {
        name: "Maximum", tag: "Business paket · Mostar", img: "/portfolio/maximum-admin-desktop-svijetla.webp", shot: "Panel vlasnika", href: "/maximum",
        desc: "Stari sajt se otvarao 21,6 sekundi. Novi se otvara za 3,2, a vlasnik rezervaciju potvrđuje jednim klikom.",
        stats: [{ v: "3,2 s", l: "učitavanje" }, { v: "100", l: "Google brzina" }, { v: "4", l: "jezika" }],
      },
    ],
  },
  en: {
    label: "Projects",
    h: "Systems that work every day",
    sub: "Two car rentals, two fleets, one goal: fewer messages, more bookings.",
    all: "All projects",
    open: "See the project",
    items: [
      {
        name: "Fast & Furious", tag: "Premium package · Banja Luka", img: "/portfolio/ff-kalendar-svijetla.webp", shot: "Fleet calendar", href: "/fast-furious",
        desc: "Guests pick a car and dates in three languages, and the owner sees the whole fleet on one timeline.",
        stats: [{ v: "35", l: "cars in the system" }, { v: "6", l: "pickup points" }, { v: "3", l: "languages" }],
      },
      {
        name: "Maximum", tag: "Business package · Mostar", img: "/portfolio/maximum-admin-desktop-svijetla.webp", shot: "Owner panel", href: "/maximum",
        desc: "The old site took 21.6 seconds to open. The new one opens in 3.2, and the owner confirms a booking in one click.",
        stats: [{ v: "3.2 s", l: "load time" }, { v: "100", l: "Google speed" }, { v: "4", l: "languages" }],
      },
    ],
  },
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeWork() {
  const { lang } = useLanguage();
  const l: L = lang === "en" ? "en" : "bs";
  const d = T[l];
  const reduce = useReducedMotion() ?? false;

  return (
    <section id="portfolio" aria-label={d.label} className="relative scroll-mt-24 bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">{d.label}</p>
            <h2 className="mt-3 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0F172A] sm:text-[40px]">{d.h}</h2>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#475569]">{d.sub}</p>
          </div>
          <a href="/portfolio" className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:text-[#0F3554]">
            {d.all} <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {d.items.map((it, i) => (
            <motion.a key={it.name} href={it.href}
              initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white outline-none transition-[border-color,box-shadow] duration-300 hover:border-[#CBD5E1] hover:shadow-[0_1px_2px_rgba(15,23,42,0.05),0_24px_48px_-28px_rgba(15,23,42,0.4)] focus-visible:ring-2 focus-visible:ring-[#0F172A] focus-visible:ring-offset-4">
              <span className="relative block aspect-[16/10] overflow-hidden border-b border-[#EEF2F6] bg-[#F1F5F9]">
                <Image src={it.img} alt={`${it.name} · ${it.shot}`} fill sizes="(max-width: 1024px) 100vw, 560px" quality={85}
                  className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              </span>
              <span className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="text-[12.5px] font-medium text-[#64748B]">{it.tag}</span>
                <span className="mt-1.5 text-[22px] font-bold tracking-[-0.02em] text-[#0F172A]">{it.name}</span>
                <span className="mt-2 text-[15px] leading-relaxed text-[#475569]">{it.desc}</span>
                <span className="mt-6 grid grid-cols-3 divide-x divide-[#E2E8F0] border-y border-[#E2E8F0] py-4">
                  {it.stats.map((s) => (
                    <span key={s.l} className="px-3 first:pl-0">
                      <span className="block text-[22px] font-bold tabular-nums tracking-[-0.02em] text-[#0F172A] sm:text-[24px]">{s.v}</span>
                      <span className="mt-0.5 block text-[12px] leading-snug text-[#64748B]">{s.l}</span>
                    </span>
                  ))}
                </span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0F172A]">
                  {d.open} <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
