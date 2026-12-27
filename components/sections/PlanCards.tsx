"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Btn } from "@/components/home/Btn";
import { euro, halves, money } from "@/components/home/money";
import { WHATSAPP } from "@/lib/contact";
import { useKampanja } from "@/components/kampanja/Provider";
import { FULL, dayLabel, type Active } from "@/lib/kampanja";

const RATE = 1.95583;

export type Kind = "web" | "app" | "rc";
export type Lang = "bs" | "en";
export type Plan = { name: string; size: string; tag: string; time: string; base?: string; top: string[]; more: string[]; price: number; old?: number; what: string };
type Raw = Omit<Plan, "price" | "old" | "what">;

export const UI = {
  bs: {
    once: "jednokratno", approx: "oko", ready: "Gotovo za", popular: "Preporučujemo",
    showAll: (n: number) => (n === 1 ? "Još jedna stavka" : n < 5 ? `Još ${n} stavke` : `Još ${n} stavki`), showLess: "Prikažite manje",
    cta: "Zatražite ponudu", wa: "Pitajte na WhatsAppu",
    waText: (p: string, w: string) => `Pozdrav, zanima me paket ${p} (${w}).`,
    always: ["Bez provizije po rezervaciji", "Bez mjesečne pretplate", "Podaci su vaši", "90+ na Google mjerenju brzine"],
  },
  en: {
    once: "one time", approx: "about", ready: "Ready in", popular: "Recommended",
    showAll: (n: number) => (n === 1 ? "One more item" : `${n} more items`), showLess: "Show less",
    cta: "Request an offer", wa: "Ask on WhatsApp",
    waText: (p: string, w: string) => `Hi, I'm interested in the ${p} package (${w}).`,
    always: ["No fee per booking", "No monthly subscription", "Your data is yours", "90+ on Google's speed test"],
  },
};

const PRICES: Record<Kind, number[]> = {
  web: [490, FULL.web, 1490],
  app: [990, FULL.app, 2890],
  rc: [1290, FULL.rc, 2990],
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
      { name: "Vizitka", size: "Za obrte i male firme", tag: "Jedna stranica na kojoj kupac odmah nađe šta radite i kako da vas dobije.", time: "7 do 10 dana",
        top: ["Usluge, cijene i kontakt na jednom mjestu", "Upiti stižu direktno na vaš email", "Dugme za poziv i WhatsApp", "Uredno na svakom telefonu"],
        more: ["Google mapa i radno vrijeme", "Domena i SSL podešeni"] },
      { name: "Sajt", size: "Za firme koje rastu", tag: "Sajt s više stranica koji poslije sami uređujete.", time: "2 do 3 sedmice", base: "Sve iz Vizitke, plus:",
        top: ["Do 6 stranica: usluge, o nama, galerija", "Tekst i slike mijenjate sami", "Dva jezika po izboru", "Podešen za Google pretragu i Google Business profil"],
        more: ["Ocjena 90+ na Google mjerenju brzine", "1 mjesec besplatne podrške"] },
      { name: "Sajt Plus", size: "Za firme s ponudom", tag: "Sajt s katalogom i blogom, da vas kupci lakše nađu na Googleu.", time: "3 do 4 sedmice", base: "Sve iz paketa Sajt, plus:",
        top: ["Stranica koliko vam treba", "Katalog ili meni s cijenama", "Blog za bolju poziciju na Googleu", "Tri jezika po izboru"],
        more: ["Analitika posjeta", "2 mjeseca besplatne podrške"] },
    ],
    app: [
      { name: "Starter", size: "Evidencija, katalog ili upiti", tag: "Jedan alat koji rješava jedan problem.", time: "2 do 3 sedmice",
        top: ["Jedna glavna funkcija, napravljena za vaš posao", "Prijava lozinkom za vas i tim", "Panel za unos i izmjenu podataka", "Radi na telefonu i računaru"],
        more: ["Forma preko koje klijenti šalju upite"] },
      { name: "Business", size: "Rezervacije i termini", tag: "Klijenti rezervišu sami, vi samo potvrdite.", time: "3 do 5 sedmica", base: "Sve iz Startera, plus:",
        top: ["Nema duplih termina", "Klijent bira termin, vi potvrdite jednim klikom", "Email i WhatsApp obavijest za svaku rezervaciju", "Posebne uloge za vlasnika i osoblje"],
        more: ["Do 4 jezika po izboru", "Podešena za Google pretragu", "2 mjeseca besplatne podrške"] },
      { name: "Premium", size: "Online plaćanje i automatizacije", tag: "Aplikacija koja prati cijeli vaš posao, i naplatu.", time: "5 do 8 sedmica", base: "Sve iz Business paketa, plus:",
        top: ["Online plaćanje i depozit", "Povezivanje s Google Calendarom i drugim alatima", "Poslovi koji se ponavljaju rade se sami", "Dozvole po članu tima"],
        more: ["Prioritetna podrška"] },
    ],
    rc: [
      {
        name: "Start", size: "3 do 9 vozila", tag: "Osnovni sajt preko kojeg stižu upiti.", time: "2 do 3 sedmice",
        top: ["Vozila sa slikama i cijenama", "Gost pošalje upit s datumima", "Upit stiže na vaš email", "Dugme za poziv i WhatsApp"],
        more: ["Vozila i cijene mijenjate sami", "Sajt na 2 jezika", "Zaštita od lažnih upita i botova", "1 mjesec besplatne podrške"],
      },
      {
        name: "Pro", size: "10 do 20 vozila", tag: "Bacite svesku i Excel. Sve je u jednom sistemu.", time: "3 do 4 sedmice", base: "Sve iz Start paketa, plus:",
        top: ["Cijela flota u jednom kalendaru, po tablicama", "Nema duplih rezervacija", "Potvrda jednim klikom, gost dobije email i WhatsApp", "Ugovor jednim klikom, s imenom vozača", "Ljetne cijene i popusti se računaju sami", "Stigla kazna? Za sekundu znate ko je vozio"],
        more: ["Upit stiže i kad su sva vozila zauzeta", "Gost odmah dobije email da je upit stigao", "Sajt na 3 jezika, cijene u KM i EUR", "Pauza između najmova i tolerancija za kašnjenje", "Dostava na adresu, ruta i kilometraža", "Podsjetnik prije isteka registracije", "Zvončić s upozorenjima u panelu", "Analitika i izvoz u Excel", "Slike ubacujete s telefona, sistem ih sam smanji", "2 mjeseca besplatne podrške"],
      },
      {
        name: "Premium", size: "20+ vozila, više lokacija", tag: "Za velike flote: više zarade od istih vozila.", time: "4 do 6 sedmica", base: "Sve iz Pro paketa, plus:",
        top: ["Duži najam ne gubite zbog kratkog", "Prazni dani između najmova prodaju se skuplje", "Ista vozila kao jedan model, slobodno auto se dodijeli samo", "Radnici vide samo kalendar, cijene ne", "Više poslovnica u jednom panelu"],
        more: ["Lista „Čeka vozilo“, da se nijedna rezervacija ne izgubi", "Minimalan broj dana u sezoni", "Partnerska vozila i arhiva prodanih", "Sajt na 4 jezika", "Stranica za parking i transfere", "3 mjeseca besplatne podrške, s prednošću"],
      },
    ],
  },
  en: {
    web: [
      { name: "Card", size: "For trades and small firms", tag: "One page where a customer sees what you do and how to reach you.", time: "7 to 10 days",
        top: ["Services, prices and contact in one place", "Inquiries go straight to your email", "Call and WhatsApp buttons", "Clean on every phone"],
        more: ["Google map and opening hours", "Domain and SSL set up"] },
      { name: "Website", size: "For growing firms", tag: "A site with several pages that you edit yourself afterwards.", time: "2 to 3 weeks", base: "Everything in Card, plus:",
        top: ["Up to 6 pages: services, about, gallery", "Edit text and photos yourself", "Two languages of your choice", "Set up for Google search and a Google Business profile"],
        more: ["90+ on Google's speed test", "1 month of free support"] },
      { name: "Website Plus", size: "For firms with a catalogue", tag: "A site with a catalogue and a blog, so buyers find you on Google more easily.", time: "3 to 4 weeks", base: "Everything in Website, plus:",
        top: ["As many pages as you need", "Catalogue or menu with prices", "Blog for better Google ranking", "Three languages of your choice"],
        more: ["Visitor analytics", "2 months of free support"] },
    ],
    app: [
      { name: "Starter", size: "Records, catalogue or inquiries", tag: "One tool that solves one problem.", time: "2 to 3 weeks",
        top: ["One main feature, built for you", "Password login for you and your team", "Panel to add and edit data", "Works on phone and desktop"],
        more: ["Form for client inquiries"] },
      { name: "Business", size: "Bookings and appointments", tag: "Clients book on their own, you just confirm.", time: "3 to 5 weeks", base: "Everything in Starter, plus:",
        top: ["No double bookings", "Clients pick a slot, you confirm in one click", "Email and WhatsApp alert for every booking", "Separate roles for owner and staff"],
        more: ["Up to 4 languages of your choice", "Set up for Google search", "2 months of free support"] },
      { name: "Premium", size: "Online payments and automation", tag: "An app that covers your whole business, payments included.", time: "5 to 8 weeks", base: "Everything in Business, plus:",
        top: ["Online payment and deposit", "Google Calendar and other tool integrations", "Repeating tasks done automatically", "Permissions per team member"],
        more: ["Priority support"] },
    ],
    rc: [
      {
        name: "Start", size: "3 to 9 vehicles", tag: "A basic site that brings in requests.", time: "2 to 3 weeks",
        top: ["Cars with photos and prices", "Guests send a request with dates", "Requests arrive in your email", "Call and WhatsApp buttons"],
        more: ["You change cars and prices yourself", "Site in 2 languages", "Protection from fake requests and bots", "1 month of free support"],
      },
      {
        name: "Pro", size: "10 to 20 vehicles", tag: "Drop the notebook and Excel. Everything in one system.", time: "3 to 4 weeks", base: "Everything in Start, plus:",
        top: ["The whole fleet in one calendar, by plate", "No double bookings", "One click confirmation, guest gets email and WhatsApp", "Contract in one click, with the driver's name", "Summer prices and discounts calculated for you", "Got a fine? Know who drove in a second"],
        more: ["Requests arrive even when every car is booked", "Guests get an email right away that the request arrived", "Site in 3 languages, prices in BAM and EUR", "Buffer between rentals and grace time for late returns", "Delivery to an address, route and mileage", "Reminder before registration expires", "Alert bell in the panel", "Analytics and Excel export", "Upload photos from your phone, the system shrinks them", "2 months of free support"],
      },
      {
        name: "Premium", size: "20+ vehicles, several locations", tag: "For large fleets: more revenue from the same cars.", time: "4 to 6 weeks", base: "Everything in Pro, plus:",
        top: ["Never lose a long rental to a short one", "Empty days between rentals sell at a higher price", "Identical cars as one model, a free car is assigned for you", "Staff see the calendar, not your prices", "Several branches in one panel"],
        more: ["A “waiting for a car” list, so no booking gets lost", "Minimum days in season", "Partner vehicles and an archive of sold cars", "Site in 4 languages", "Parking and transfers page", "3 months of free support and priority"],
      },
    ],
  },
};

export function plansFor(kind: Kind, lang: Lang, k: Active | null): Plan[] {
  return RAW[lang][kind].map((p, i) => {
    const full = PRICES[kind][i];
    const sale = i === 1 ? k?.prices[kind] : undefined;
    return { ...p, ...(sale ? { price: sale, old: full } : { price: full }), what: KIND_LABEL[lang][kind] };
  });
}

export const saving = (p: Plan, l: Lang) => {
  if (!p.old) return "";
  return l === "bs" ? `Ušteda ${money(p.old - p.price, l)}` : `Save €${(euro(p.old) - euro(p.price)).toLocaleString("en-US")}`;
};

export function SaleNote({ k, lang, c = "sale-n" }: { k: Active; lang: Lang; c?: string }) {
  return <p className={c}>{k.title[lang]} {lang === "bs" ? "do" : "until"} {dayLabel(k.to, lang)}</p>;
}

const other = (n: number, l: Lang) => (l === "en" ? `${n.toLocaleString("en-US")} KM` : `${(Math.round(n / RATE / 5) * 5).toLocaleString("de-DE")} €`);

export function PlanCard({ p, i, lang, href }: { p: Plan; i: number; lang: Lang; href: string }) {
  const d = UI[lang];
  const k = useKampanja();
  const [open, setOpen] = useState(false);
  const id = useId();
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(d.waText(p.name, p.what))}`;

  return (
    <article className="pl" data-main={i === 1 || undefined} data-lite={i === 0 || undefined}>
      <p className="pl-s">{p.size}{i === 1 && <mark>{d.popular}</mark>}</p>
      <h3>{p.name}</h3>
      {p.old && k && <p className="sale-l"><span>{k.label[lang]}</span><b>{saving(p, lang)}</b></p>}
      <p className="pl-c"><b>{money(p.price, lang)}</b>{p.old && <s>{money(p.old, lang)}</s>}</p>
      <p className="pl-h">{halves(p.price, lang).map((x) => <span key={x}>{x} </span>)}</p>
      <p className="pl-t">{d.once}, {d.approx} {other(p.price, lang)}<br />{d.ready} {p.time}</p>
      <p className="pl-g">{p.tag}</p>
      <ul>
        {p.base && <li className="b">{p.base}</li>}
        {p.top.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <div className="pl-m" data-on={open || undefined} id={id} inert={open ? undefined : ("" as unknown as boolean)}>
        <ul>{p.more.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        {open ? d.showLess : d.showAll(p.more.length)}<ChevronDown size={17} aria-hidden />
      </button>
      <div className="pl-a">
        <Btn href={href} tone={i === 1 ? undefined : i === 0 ? "line" : "navy"}>{d.cta}</Btn>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="hm-link">{d.wa}</a>
      </div>
    </article>
  );
}
