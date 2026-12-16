"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";

type L = "bs" | "en";
type Row = { name: string; desc: string; price: string; time: string; href: string };

const T: Record<L, { label: string; h: string; sub: string; foot: string; rows: Row[] }> = {
  bs: {
    label: "Usluge",
    h: "Šta radimo",
    sub: "Svaki projekat vodimo od prvog razgovora do objave, i ostajemo uz vas i poslije.",
    foot: "Dizajn i prilagođavanje za mobitel su uključeni u svaku cijenu.",
    rows: [
      { name: "Sajtovi", desc: "Brz sajt firme koji se dobro vidi na Googleu i donosi pozive.", price: "od 690 KM", time: "7 dana do 4 sedmice", href: "#cjenovnik" },
      { name: "Web aplikacije", desc: "Rezervacije, termini, evidencija i plaćanje, napravljeni tačno oko vašeg posla.", price: "od 990 KM", time: "2 do 8 sedmica", href: "#cjenovnik" },
      { name: "Rent a car sistem", desc: "Sajt za goste i panel za vlasnika: kalendar flote, ugovori, kazne i izvještaji.", price: "od 1.290 KM", time: "2 do 6 sedmica", href: "/rjesenja/rent-a-car" },
      { name: "Marketing", desc: "Instagram, Facebook i oglasi koji dovode kupce na vaš novi sajt.", price: "po dogovoru", time: "mjesečno", href: "#zakazi" },
    ],
  },
  en: {
    label: "Services",
    h: "What we do",
    sub: "We run every project from the first call to launch, and we stay with you after.",
    foot: "Design and mobile optimisation are included in every price.",
    rows: [
      { name: "Websites", desc: "A fast company website that ranks well on Google and brings in calls.", price: "from €350", time: "7 days to 4 weeks", href: "#cjenovnik" },
      { name: "Web apps", desc: "Bookings, appointments, records and payments, built around the way you work.", price: "from €510", time: "2 to 8 weeks", href: "#cjenovnik" },
      { name: "Rent a car system", desc: "A site for guests and a panel for the owner: fleet calendar, contracts, fines and reports.", price: "from €660", time: "2 to 6 weeks", href: "/rjesenja/rent-a-car" },
      { name: "Marketing", desc: "Instagram, Facebook and ads that bring customers to your new site.", price: "on request", time: "monthly", href: "#zakazi" },
    ],
  },
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeServices() {
  const { lang } = useLanguage();
  const l: L = lang === "en" ? "en" : "bs";
  const d = T[l];
  const reduce = useReducedMotion() ?? false;

  return (
    <section id="usluge" aria-label={d.label} className="relative scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">{d.label}</p>
            <h2 className="mt-3 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0F172A] sm:text-[40px]">{d.h}</h2>
          </div>
          <p className="max-w-md text-[16px] leading-relaxed text-[#475569] lg:justify-self-end">{d.sub}</p>
        </div>

        <ul className="mt-10 border-b border-[#E2E8F0]">
          {d.rows.map((r, i) => (
            <motion.li key={r.name} className="border-t border-[#E2E8F0]"
              initial={reduce ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}>
              <a href={r.href}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 outline-none transition-colors focus-visible:bg-[#F8FAFC] sm:py-7 lg:grid-cols-[260px_1fr_170px_44px] lg:gap-x-10">
                <span className="text-[21px] font-bold tracking-[-0.02em] text-[#0F172A] sm:text-[24px]">{r.name}</span>
                <span className="col-span-2 row-start-2 text-[15px] leading-relaxed text-[#475569] lg:col-span-1 lg:row-start-auto">{r.desc}</span>
                <span className="col-start-2 row-start-1 text-right lg:col-start-auto lg:row-start-auto lg:text-left">
                  <span className="block text-[15px] font-semibold tabular-nums text-[#0F172A]">{r.price}</span>
                  <span className="block text-[12.5px] text-[#64748B]">{r.time}</span>
                </span>
                <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] text-[#0F172A] transition-colors duration-200 group-hover:border-[#0F172A] group-hover:bg-[#0F172A] group-hover:text-white lg:flex">
                  <ArrowUpRight size={18} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
        <p className="mt-5 text-[13.5px] text-[#64748B]">{d.foot}</p>
      </div>
    </section>
  );
}
