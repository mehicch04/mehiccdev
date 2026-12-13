"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Clock, Gauge, Handshake, KeyRound, Receipt, Wallet } from "lucide-react";
import { SOFT } from "@/components/ui/kit";
import { WHATSAPP } from "@/lib/contact";

const RATE = 1.95583;
export const PROMO_END = new Date("2027-02-01T00:00:00+01:00").getTime();
const EASE = [0.22, 1, 0.36, 1] as const;

export type Kind = "web" | "app" | "rc";
export type Lang = "bs" | "en";
export type Plan = { name: string; size: string; tag: string; time: string; base?: string; top: string[]; more: string[]; price: number; old?: number; badge: string; what: string };
type Raw = Omit<Plan, "price" | "old" | "badge" | "what">;

export const UI = {
  bs: {
    once: "jednokratno", approx: "oko", popular: "Najčešće",
    showAll: (n: number) => `Još ${n} funkcija`, showLess: "Prikaži manje",
    cta: "Zatražite ponudu", wa: "Pitajte na WhatsAppu",
    waText: (p: string, w: string) => `Pozdrav, zanima me paket ${p} (${w}).`,
    promo: "Novogodišnje cijene do 31. januara 2027.",
    always: ["Bez provizije po rezervaciji", "Bez mjesečne pretplate", "Kod i podaci su vaši", "90+ na Google mjerenju brzine", "50% na početku, 50% po predaji"],
  },
  en: {
    once: "one time", approx: "about", popular: "Most chosen",
    showAll: (n: number) => `${n} more features`, showLess: "Show less",
    cta: "Request an offer", wa: "Ask on WhatsApp",
    waText: (p: string, w: string) => `Hi, I'm interested in the ${p} package (${w}).`,
    promo: "New Year prices until 31 January 2027.",
    always: ["No fee per booking", "No monthly subscription", "Your code and your data", "90+ on Google's speed test", "50% upfront, 50% on delivery"],
  },
};
export const ALWAYS_ICONS = [Receipt, Wallet, KeyRound, Gauge, Handshake];

const PRICES: Record<Kind, { price: number; old?: number }[]> = {
  web: [{ price: 690 }, { price: 990, old: 1290 }, { price: 1490 }],
  app: [{ price: 990 }, { price: 1790, old: 2290 }, { price: 2890 }],
  rc: [{ price: 1290, old: 1490 }, { price: 2190, old: 2490 }, { price: 2990, old: 3490 }],
};
const BADGE: Record<Lang, Record<Kind, string>> = {
  bs: { web: "Uvodna cijena", app: "Uvodna cijena", rc: "Novogodišnja cijena" },
  en: { web: "Launch price", app: "Launch price", rc: "New Year price" },
};
export const KIND_SHORT: Record<Lang, Record<Kind, string>> = {
  bs: { web: "Sajt", app: "Aplikacija", rc: "Rent a car" },
  en: { web: "Website", app: "Web app", rc: "Car rental" },
};
export const KIND_LABEL: Record<Lang, Record<Kind, string>> = {
  bs: { web: "Sajt", app: "Web aplikacija", rc: "Rent a car sistem" },
  en: { web: "Website", app: "Web app", rc: "Car rental system" },
};

const RAW: Record<Lang, Record<Kind, Raw[]>> = {
  bs: {
    web: [
      { name: "Vizitka", size: "Za obrte i male firme", tag: "Jedna stranica koja vas predstavi i donosi pozive.", time: "7 do 10 dana",
        top: ["Sve bitno o vama na jednoj stranici", "Upiti stižu direktno na vaš email", "Dugme za poziv i WhatsApp", "Savršeno na telefonu"],
        more: ["Google mapa i radno vrijeme", "Domena i SSL podešeni"] },
      { name: "Sajt", size: "Za firme koje rastu", tag: "Pravi sajt firme, a tekst i slike mijenjate sami.", time: "2 do 3 sedmice", base: "Sve iz Vizitke, plus:",
        top: ["Do 6 stranica: usluge, o nama, galerija", "Tekst i slike mijenjate sami", "Dva jezika po izboru", "Vidljivost na Googleu i Google Business profil"],
        more: ["Brzina 90+ na Google mjerenju", "1 mjesec podrške gratis"] },
      { name: "Sajt Plus", size: "Za firme s ponudom", tag: "Sajt s katalogom i blogom koji dovodi kupce s Googlea.", time: "3 do 4 sedmice", base: "Sve iz paketa Sajt, plus:",
        top: ["Neograničeno stranica", "Katalog ili meni s cijenama", "Blog za bolju poziciju na Googleu", "Tri jezika po izboru"],
        more: ["Analitika posjeta", "2 mjeseca podrške gratis"] },
    ],
    app: [
      { name: "Starter", size: "Evidencija, katalog ili upiti", tag: "Jedan alat koji rješava jedan problem.", time: "2 do 3 sedmice",
        top: ["Jedna glavna funkcija po vašoj mjeri", "Prijava lozinkom za vas i tim", "Panel za unos i izmjenu podataka", "Radi na telefonu i računaru"],
        more: ["Forma preko koje klijenti šalju upite"] },
      { name: "Business", size: "Rezervacije i termini", tag: "Klijenti rezervišu sami, vi samo potvrdite.", time: "3 do 5 sedmica", base: "Sve iz Startera, plus:",
        top: ["Nikad više dupli termin", "Klijent bira termin, vi potvrdite jednim klikom", "Email i WhatsApp obavijest za svaku rezervaciju", "Posebne uloge za vlasnika i osoblje"],
        more: ["Do 4 jezika po izboru", "SEO i Google vidljivost", "2 mjeseca podrške gratis"] },
      { name: "Premium", size: "Online plaćanje i automatizacije", tag: "Aplikacija napravljena tačno oko vašeg posla.", time: "5 do 8 sedmica", base: "Sve iz Business paketa, plus:",
        top: ["Online plaćanje i depozit", "Povezivanje s Google Calendarom i drugim alatima", "Rutinski poslovi se rade sami", "Dozvole po članu tima"],
        more: ["Prioritetna podrška"] },
    ],
    rc: [
      {
        name: "Start", size: "3 do 9 vozila", tag: "Gosti rezervišu preko sajta, ne preko poruka.", time: "2 do 3 sedmice",
        top: ["Sajt na 2 jezika, savršen na telefonu", "Gost pošalje upit s datumima za minut", "Upit stiže i kad su sva vozila zauzeta", "Vozila i cijene mijenjate sami"],
        more: ["Mail vama i potvrda gostu odmah", "Galerija i cijena za svako vozilo", "Slike ubacujete s telefona, sistem ih sam smanji", "Zaštita od lažnih upita i botova", "Dugme za poziv i WhatsApp", "1 mjesec podrške gratis"],
      },
      {
        name: "Pro", size: "10 do 20 vozila", tag: "Bacite svesku i Excel. Sve je u jednom sistemu.", time: "3 do 4 sedmice", base: "Sve iz Start paketa, plus:",
        top: ["Nikad više dupla rezervacija", "Cijela flota u jednom kalendaru, po tablicama", "Ljetne cijene i popusti se računaju sami", "Stigla kazna? Za sekundu znate ko je vozio"],
        more: ["Potvrda jednim klikom, gost dobije mail i WhatsApp", "Ugovor jednim klikom, s imenom vozača", "Sajt na 3 jezika, cijene u KM i EUR", "Pauza između najmova i tolerancija za kašnjenje", "Dostava na adresu, ruta i kilometraža", "Podsjetnik prije isteka registracije", "Zvončić s upozorenjima u panelu", "Analitika i izvoz u Excel", "2 mjeseca podrške gratis"],
      },
      {
        name: "Premium", size: "20+ vozila, više lokacija", tag: "Više zarade od iste flote, i kad niste tu.", time: "4 do 6 sedmica", base: "Sve iz Pro paketa, plus:",
        top: ["Duži najam ne gubite zbog kratkog", "Prazni dani između najmova prodaju se skuplje", "Radnici vide samo kalendar, cijene ne", "Više poslovnica u jednom panelu"],
        more: ["Ista vozila kao jedan model, slobodno auto se dodijeli samo", "Traka Čeka vozilo, nijedna rezervacija se ne izgubi", "Minimalan broj dana u sezoni", "Partnerska vozila i arhiva prodanih", "Sajt na 4 jezika", "Stranica za parking i transfere", "3 mjeseca podrške gratis i prioritet"],
      },
    ],
  },
  en: {
    web: [
      { name: "Card", size: "For trades and small firms", tag: "One page that introduces you and brings in calls.", time: "7 to 10 days",
        top: ["Everything about you on one page", "Inquiries go straight to your email", "Call and WhatsApp buttons", "Perfect on phones"],
        more: ["Google map and opening hours", "Domain and SSL set up"] },
      { name: "Website", size: "For growing firms", tag: "A proper company site, and you edit text and photos yourself.", time: "2 to 3 weeks", base: "Everything in Card, plus:",
        top: ["Up to 6 pages: services, about, gallery", "Edit text and photos yourself", "Two languages of your choice", "Google visibility and a Google Business profile"],
        more: ["90+ on Google's speed test", "1 month of free support"] },
      { name: "Website Plus", size: "For firms with a catalogue", tag: "A site with a catalogue and a blog that brings buyers from Google.", time: "3 to 4 weeks", base: "Everything in Website, plus:",
        top: ["Unlimited pages", "Catalogue or menu with prices", "Blog for better Google ranking", "Three languages of your choice"],
        more: ["Visitor analytics", "2 months of free support"] },
    ],
    app: [
      { name: "Starter", size: "Records, catalogue or inquiries", tag: "One tool that solves one problem.", time: "2 to 3 weeks",
        top: ["One main feature, built for you", "Password login for you and your team", "Panel to add and edit data", "Works on phone and desktop"],
        more: ["Form for client inquiries"] },
      { name: "Business", size: "Bookings and appointments", tag: "Clients book on their own, you just confirm.", time: "3 to 5 weeks", base: "Everything in Starter, plus:",
        top: ["No more double bookings", "Clients pick a slot, you confirm in one click", "Email and WhatsApp alert for every booking", "Separate roles for owner and staff"],
        more: ["Up to 4 languages of your choice", "SEO and Google visibility", "2 months of free support"] },
      { name: "Premium", size: "Online payments and automation", tag: "An app built exactly around your business.", time: "5 to 8 weeks", base: "Everything in Business, plus:",
        top: ["Online payment and deposit", "Google Calendar and other tool integrations", "Routine work done automatically", "Permissions per team member"],
        more: ["Priority support"] },
    ],
    rc: [
      {
        name: "Start", size: "3 to 9 vehicles", tag: "Guests book through your site, not through messages.", time: "2 to 3 weeks",
        top: ["Site in 2 languages, perfect on phones", "Guests send a request with dates in a minute", "Requests arrive even when every car is booked", "You change cars and prices yourself"],
        more: ["Email to you and confirmation to the guest, instantly", "Gallery and price for every car", "Upload photos from your phone, the system shrinks them", "Protection from fake requests and bots", "Call and WhatsApp buttons", "1 month of free support"],
      },
      {
        name: "Pro", size: "10 to 20 vehicles", tag: "Drop the notebook and Excel. Everything in one system.", time: "3 to 4 weeks", base: "Everything in Start, plus:",
        top: ["No more double bookings", "The whole fleet in one calendar, by plate", "Summer prices and discounts calculated for you", "Got a fine? Know who drove in a second"],
        more: ["One click confirmation, guest gets email and WhatsApp", "Contract in one click, with the driver's name", "Site in 3 languages, prices in BAM and EUR", "Buffer between rentals and grace time for late returns", "Delivery to an address, route and mileage", "Reminder before registration expires", "Alert bell in the panel", "Analytics and Excel export", "2 months of free support"],
      },
      {
        name: "Premium", size: "20+ vehicles, several locations", tag: "More revenue from the same fleet, even when you're away.", time: "4 to 6 weeks", base: "Everything in Pro, plus:",
        top: ["Never lose a long rental to a short one", "Empty days between rentals sell at a higher price", "Staff see the calendar, not your prices", "Several branches in one panel"],
        more: ["Identical cars as one model, a free car is assigned for you", "Waiting for a car lane, no booking gets lost", "Minimum days in season", "Partner vehicles and an archive of sold cars", "Site in 4 languages", "Parking and transfers page", "3 months of free support and priority"],
      },
    ],
  },
};

export function plansFor(kind: Kind, lang: Lang): Plan[] {
  return RAW[lang][kind].map((p, i) => ({ ...p, ...PRICES[kind][i], badge: BADGE[lang][kind], what: KIND_LABEL[lang][kind] }));
}

const km = (n: number) => `${n.toLocaleString("de-DE")} KM`;
const eur = (n: number, lang: string) => {
  const v = Math.round(n / RATE / 5) * 5;
  return lang === "en" ? `€${v.toLocaleString("en-US")}` : `€${v.toLocaleString("de-DE")}`;
};

export function PlanCard({ p, i, lang, promo, href }: { p: Plan; i: number; lang: "bs" | "en"; promo: boolean; href: string }) {
  const d = UI[lang];
  const deal = promo && p.old !== undefined;
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion() ?? false;
  const dark = i === 1;
  const price = deal ? p.price : (p.old ?? p.price);
  const main = lang === "en" ? eur(price, lang) : km(price);
  const sub = lang === "en" ? km(price) : eur(price, lang);
  const old = p.old ? (lang === "en" ? eur(p.old, lang) : km(p.old)) : "";
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(d.waText(p.name, p.what))}`;
  const ink = dark ? "text-white" : "text-[#0F172A]";
  const mute = dark ? "text-[#94A3B8]" : "text-[#64748B]";
  const line = dark ? "border-white/10" : "border-[#EEF2F6]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.55, delay: i * 0.08, ease: EASE }}
      className={`relative flex flex-col rounded-[24px] p-6 sm:p-7 ${dark ? "order-first lg:order-none " : ""}${dark ? "bg-[#0F172A]" : "border border-[#E5E7EB] bg-white"}`}
      style={{ boxShadow: dark ? "0 1px 2px rgba(15,23,42,0.08), 0 30px 60px -30px rgba(15,23,42,0.55)" : SOFT }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={`text-[20px] font-semibold tracking-[-0.02em] ${ink}`}>{p.name}</h3>
          <p className={`mt-0.5 text-[13.5px] font-medium ${dark ? "text-[#CBD5E1]" : "text-[#0F3554]"}`}>{p.size}</p>
        </div>
        {dark && <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-white">{d.popular}</span>}
      </div>
      <p className={`mt-3 text-[14.5px] font-medium leading-snug lg:min-h-[3.1em] ${dark ? "text-white" : "text-[#0F172A]"}`}>{p.tag}</p>

      <div className="mt-5">
        {deal && (
          <p className="flex flex-wrap items-center gap-2">
            <span className={`text-[13.5px] line-through decoration-1 ${mute}`}>{old}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${dark ? "bg-[#16A34A]/20 text-[#4ADE80]" : "bg-[#DCFCE7] text-[#15803D]"}`}>{p.badge}</span>
          </p>
        )}
        <p className={`${deal ? "mt-1.5" : "mt-1.5 lg:mt-[30px]"} text-[34px] font-semibold leading-none tracking-[-0.035em] tabular-nums ${ink}`}>{main}</p>
        <p className={`mt-2 flex items-center gap-x-1.5 whitespace-nowrap text-[12px] ${mute}`}>{d.once} · {d.approx} {sub} <span aria-hidden>·</span> <Clock size={12} className="shrink-0" /> {p.time}</p>
      </div>

      <div className={`mt-5 border-t pt-5 ${line}`}>
        {p.base && <p className={`mb-2.5 text-[13px] font-semibold ${ink}`}>{p.base}</p>}
        <ul className="space-y-2">
          {p.top.map((f) => (
            <li key={f} className={`flex items-start gap-2.5 text-[14px] leading-snug ${dark ? "text-[#E2E8F0]" : "text-[#334155]"}`}>
              <Check size={15} strokeWidth={2.5} className={`mt-[3px] shrink-0 ${dark ? "text-[#4ADE80]" : "text-[#16A34A]"}`} />{f}
            </li>
          ))}
        </ul>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              key="more"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              {p.more.map((f) => (
                <li key={f} className={`flex items-start gap-2.5 pt-2 text-[14px] leading-snug ${dark ? "text-[#E2E8F0]" : "text-[#334155]"}`}>
                  <Check size={15} strokeWidth={2.5} className={`mt-[3px] shrink-0 ${dark ? "text-[#4ADE80]" : "text-[#16A34A]"}`} />{f}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
                className={`mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${dark ? "text-[#CBD5E1] hover:text-white" : "text-[#0F3554] hover:text-[#0F172A]"}`}>
          {open ? d.showLess : d.showAll(p.more.length)}
          <ChevronDown size={15} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div className="mt-auto flex gap-2 pt-6">
        <a href={href} className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-[14px] font-semibold transition-colors ${dark ? "bg-[#DC2626] text-white hover:bg-[#B91C1C]" : "bg-[#0F172A] text-white hover:bg-[#1E293B]"}`}>
          {d.cta} <ArrowRight size={15} />
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={d.wa} title={d.wa}
           className={`grid w-12 shrink-0 place-items-center rounded-xl border transition-colors ${dark ? "border-white/15 text-white hover:bg-white/10" : "border-[#E5E7EB] text-[#16A34A] hover:bg-[#F0FDF4]"}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.5.3-.5a.5.5 0 0 0 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3 3 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.7a11.8 11.8 0 0 0 5.6 1.4A11.8 11.8 0 0 0 20.4 3.6z" /></svg>
        </a>
      </div>
    </motion.article>
  );
}

