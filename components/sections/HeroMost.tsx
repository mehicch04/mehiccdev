"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { FlagIcon } from "@/components/ui/Flags";

type L = "bs" | "en";

const T = {
  bs: {
    pill: ["Iskustvo iz ", "SAD i Japana", ", sada u Mostaru"],
    h1a: "Sajtovi i sistemi za rezervacije,",
    h1b: "napravljeni u Mostaru.",
    sub: "Za firme koje žele više upita, a manje poruka i papira. Plaćate jednom, bez provizije i mjesečne pretplate.",
    cta: "Zakažite besplatan poziv",
    cta2: "Pogledajte projekte",
    trust: ["Prije mehiccdev-a: ", "2 godine", " u timu agencije iz SAD i ", "QA", " za firmu iz Yokohame"],
    with: "Rade s nama",
    about: "O nama: iskustvo iz SAD i Japana",
  },
  en: {
    pill: ["Experience from ", "the US and Japan", ", now in Mostar"],
    h1a: "Websites and booking systems,",
    h1b: "built in Mostar.",
    sub: "For businesses that want more inquiries and fewer messages and paperwork. You pay once, with no commission and no monthly subscription.",
    cta: "Book a free call",
    cta2: "See our work",
    trust: ["Before mehiccdev: ", "2 years", " on a US agency team and ", "QA", " for a company in Yokohama"],
    with: "Working with us",
    about: "About us: experience from the US and Japan",
  },
};

const CLIENTS = [
  { n: "Fast & Furious", h: "/fast-furious" },
  { n: "Maximum", h: "/maximum" },
  { n: "Adnan Gosto", h: "/portfolio" },
  { n: "OxyBaric", h: "/portfolio" },
  { n: "Roobet", h: "/portfolio" },
];

const STARS = [
  [12, 18, 1.2], [28, 34, 1], [46, 12, 1.3], [63, 28, 1], [81, 16, 1.2], [92, 40, 1],
  [7, 46, 1], [37, 52, 1], [72, 50, 1], [18, 8, 1], [55, 42, 1.1], [88, 6, 1], [3, 26, 1.1], [97, 22, 1],
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroMost() {
  const { lang } = useLanguage();
  const d = T[(lang === "en" ? "en" : "bs") as L];
  const reduce = useReducedMotion() ?? false;
  const up = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.05 + i * 0.07, ease: EASE } };

  return (
    <section data-hero data-dark aria-labelledby="hero-title"
      className="hero-light relative isolate min-h-[100svh] overflow-hidden bg-[#0B1324] pb-[250px] text-white sm:pb-[330px] lg:min-h-[max(100svh,800px)] lg:pb-[340px]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0A1222_0%,#101C33_55%,#2A2A48_78%,#4A3550_100%)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[60%]">
        {STARS.map(([x, y, r], i) => (
          <span key={i} className="absolute rounded-full bg-white/60" style={{ left: `${x}%`, top: `${y}%`, width: r * 2, height: r * 2 }} />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-28 text-center sm:px-6 sm:pt-36">
        <motion.a {...up(0)} href="/o-nama" aria-label={d.about}
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#0F172A]/50 py-1.5 pl-2 pr-3 text-[12px] text-[#CBD5E1] transition-colors hover:border-white/30 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-[14.5px]">
          <span className="flex gap-1"><FlagIcon f="us" /><FlagIcon f="jp" /></span>
          <span>{d.pill[0]}<b className="font-semibold text-white">{d.pill[1]}</b>{d.pill[2]}</span>
          <ArrowRight size={14} className="shrink-0 text-[#94A3B8] transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
        </motion.a>

        <h1 id="hero-title" className="mt-6 text-[36px] font-bold leading-[1.05] tracking-[-0.04em] min-[400px]:text-[40px] sm:text-[54px] lg:text-[64px]" style={{ textWrap: "balance" }}>
          {d.h1a} <br className="hidden sm:block" />{d.h1b}
        </h1>

        <motion.p {...up(1)} className="mx-auto mt-5 max-w-[620px] text-[16.5px] leading-relaxed text-[#CBD5E1] sm:text-[19px]">
          {d.sub}
        </motion.p>

        <motion.div {...up(2)} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#zakazi" className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#DC2626] px-7 text-[16px] font-semibold text-white transition-colors hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1324]">
            {d.cta} <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <a href="#portfolio" className="inline-flex h-[52px] items-center justify-center rounded-xl border border-white/[0.22] px-7 text-[16px] font-semibold text-white transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            {d.cta2}
          </a>
        </motion.div>

        <motion.p {...up(3)} className="mt-6 hidden text-[14.5px] text-[#94A3B8] sm:block">
          {d.trust[0]}<b className="font-semibold text-[#E2E8F0]">{d.trust[1]}</b>{d.trust[2]}<b className="font-semibold text-[#E2E8F0]">{d.trust[3]}</b>{d.trust[4]}
        </motion.p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-full">
        <div aria-hidden className="pointer-events-none absolute bottom-[-40px] left-1/2 w-[1100px] -translate-x-1/2 [mask-image:linear-gradient(180deg,transparent_0,#000_22%)] sm:bottom-[-70px] sm:w-[1400px] lg:bottom-[-90px] lg:w-[max(1520px,105vw)]">
          <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15, ease: EASE }}>
            <Image src="/hero/most-sumrak.svg" alt="" width={1520} height={463} unoptimized priority className="block h-auto w-full" />
          </motion.div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-[#0B1324]" />
        <nav aria-label={d.with} className="absolute inset-x-0 bottom-5 z-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-5 text-[13px] font-semibold sm:bottom-7 sm:gap-x-10 sm:text-[15px]">
          <span className="w-full text-center font-medium text-[#64748B] sm:w-auto">{d.with}</span>
          {CLIENTS.map((c) => (
            <a key={c.n} href={c.h} className="text-[#CBD5E1] transition-colors hover:text-white">{c.n}</a>
          ))}
        </nav>
      </div>
    </section>
  );
}
