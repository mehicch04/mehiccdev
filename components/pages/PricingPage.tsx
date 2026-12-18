"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Pricing } from "@/components/sections/Pricing";
import { PricingBuilder } from "@/components/sections/PricingBuilder";
import { Faq } from "@/components/sections/Faq";
import { Booking } from "@/components/sections/Booking";


const T = {
  bs: {
    eyebrow: "Cjenovnik", h1: "Platite jednom.", h1b: "Ne svaki mjesec.",
    sub: "Gotove platforme naplaćuju pretplatu dok god ih koristite. Kod nas je sistem vaš, a mjesečno plaćate samo hosting.",
    primary: "Pogledajte cijene", secondary: "Zakažite poziv",
    trust: ["Plaćanje 50% na početku, 50% po predaji", "Bez naše mjesečne pretplate", "Bez provizije po rezervaciji"],
    chart: "Ukupan trošak kroz 3 godine", month: "mjesec", cross: (n: number) => `${n}. mjesec`,
    subL: "Pretplata", subPer: "/mj", once: "mehiccdev, s hostingom",
    note: "Poređenje s tipičnom pretplatom za sistem rezervacija. Zelena linija uključuje i hosting od oko 40 KM mjesečno. Primjer, ne tačna cijena konkurencije.",
    rate: 120, total: 1790, host: 40, money: (n: number) => `${n.toLocaleString("de-DE")} KM`,
  },
  en: {
    eyebrow: "Pricing", h1: "Pay once.", h1b: "Not every month.",
    sub: "Off the shelf platforms charge a subscription for as long as you use them. With us the system is yours, and monthly you pay only for hosting.",
    primary: "See the prices", secondary: "Book a call",
    trust: ["50% upfront, 50% on delivery", "No monthly subscription to us", "No fee per booking"],
    chart: "Total cost over 3 years", month: "month", cross: (n: number) => `month ${n}`,
    subL: "Subscription", subPer: "/mo", once: "mehiccdev, with hosting",
    note: "Compared with a typical booking system subscription. The green line includes about €20 a month of hosting. An example, not a specific competitor's price.",
    rate: 60, total: 915, host: 20, money: (n: number) => `€${n.toLocaleString("en-US")}`,
  },
};

const STARS = Array.from({ length: 70 }, (_, i) => {
  const x = ((i * 37.3) % 100).toFixed(1), y = ((i * 53.7) % 62).toFixed(1), o = (0.15 + ((i * 13) % 10) / 22).toFixed(2);
  return `radial-gradient(1.2px 1.2px at ${x}% ${y}%, rgba(255,255,255,${o}), transparent)`;
}).join(",");

const CARDS = {
  bs: { sub: "Jasne cijene za sajt, aplikaciju i rent a car sistem. Bez provizije i bez naše mjesečne pretplate.", from: "od", go: "Pogledajte pakete", items: [
    { k: "web", tag: "Za firme", t: "Sajt", p: "690 KM", d: "Gotovo za 7 dana do 4 sedmice", href: "#cjenovnik" },
    { k: "rc", tag: "Najtraženije", t: "Rent a car sistem", p: "1.290 KM", d: "Sajt, kalendar flote i panel za vas", href: "/rjesenja/rent-a-car#paketi" },
    { k: "app", tag: "Rezervacije i termini", t: "Web aplikacija", p: "990 KM", d: "Gotovo za 2 do 8 sedmica", href: "#cjenovnik" },
  ], trust: ["50% na početku, 50% po predaji", "Bez provizije po rezervaciji", "Kod i podaci su vaši"] },
  en: { sub: "Clear prices for a website, a web app and a car rental system. No commission and no monthly subscription to us.", from: "from", go: "See the packages", items: [
    { k: "web", tag: "For companies", t: "Website", p: "€350", d: "Ready in 7 days to 4 weeks", href: "#cjenovnik" },
    { k: "rc", tag: "Most requested", t: "Car rental system", p: "€660", d: "Website, fleet calendar and your panel", href: "/rjesenja/rent-a-car#paketi" },
    { k: "app", tag: "Bookings and appointments", t: "Web app", p: "€505", d: "Ready in 2 to 8 weeks", href: "#cjenovnik" },
  ], trust: ["50% upfront, 50% on delivery", "No fee per booking", "Your code and your data"] },
};

function PricingHero() {
  const { lang } = useLanguage();
  const l = lang === "en" ? "en" : "bs";
  const d = T[l];
  const c = CARDS[l];
  return (
    <section data-hero data-dark className="hero-light relative overflow-hidden text-white" style={{ background: "linear-gradient(180deg,#0A1122 0%,#0F1A33 55%,#1A1C38 100%)" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: STARS }} />
      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-32 sm:pt-36 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#94A3B8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />{d.eyebrow}
          </span>
          <h1 className="mt-5 text-[42px] font-semibold leading-[1.03] tracking-[-0.042em] sm:text-[60px]">
            {d.h1}<span className="block text-[#94A3B8]">{d.h1b}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-[16.5px] leading-relaxed text-[#CBD5E1] sm:text-[17.5px]">{c.sub}</p>
        </div>
        <div className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-5">
          {c.items.map((x) => {
            const on = x.k === "rc";
            return (
              <a key={x.k} href={x.href}
                 onClick={() => { if (x.href.startsWith("#")) window.dispatchEvent(new CustomEvent("pricing:pick", { detail: x.k })); }}
                 className={`group flex flex-col rounded-[18px] border p-6 transition-colors sm:p-7 ${on ? "border-white bg-white text-[#0F172A]" : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"} ${on ? "md:order-2" : x.k === "web" ? "md:order-1" : "md:order-3"}`}>
                <span className={`text-[13px] ${on ? "text-[#64748B]" : "text-[#94A3B8]"}`}>{x.tag}</span>
                <span className="mt-1 text-[22px] font-semibold tracking-tight">{x.t}</span>
                <span className={`mt-5 text-[15px] ${on ? "text-[#475569]" : "text-[#CBD5E1]"}`}>{c.from} <span className={`text-[30px] font-semibold tracking-[-0.03em] ${on ? "text-[#0F172A]" : "text-white"}`}>{x.p}</span></span>
                <span className={`mt-1.5 text-[13.5px] ${on ? "text-[#64748B]" : "text-[#94A3B8]"}`}>{x.d}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold">{c.go} <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" /></span>
              </a>
            );
          })}
        </div>
        <ul className="mt-10 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-7">
          {c.trust.map((t) => <li key={t} className="flex items-center gap-2 text-[13.5px] text-[#94A3B8]"><span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />{t}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function PricingPage() {
  return (
    <main className="relative bg-white">
      <PricingHero />
      <PricingBuilder />
      <Pricing extras />
      <Faq />
      <Booking />
    </main>
  );
}
