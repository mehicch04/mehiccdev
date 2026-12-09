"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Star, Moon, Sun, Check, Layers, Hourglass, UserCog, Plane, Tags, Clock, FileText, Route, BellRing, ArrowUpWideNarrow, CalendarRange, Timer, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Booking } from "@/components/sections/Booking";
import { Backdrop, Head, Fade, BrowserFrame, PhoneMockup, Lightbox, SOFT, preloadImage, type ZoomState } from "@/components/ui/kit";

const T = {
  bs: {
    eyebrow: "Case study · Rent a car",
    h1a: "Fast & Furious Rent a Car,",
    h1b: "sistem za lidera iz Banja Luke",
    sub: "Rent a car kod aerodroma Banja Luka, s 35 automobila i ocjenom 5,0 na 325 Google recenzija. Dobili su sajt na tri jezika na kojem gost sam bira vozilo i termin, i panel u kojem vlasnik cijelu flotu vidi na jednoj vremenskoj liniji.",
    meta: ["Next.js i TypeScript", "Tri jezika: BS, EN i DE", "Cijene u KM i EUR", "Uživo od 2026."],
    visit: "Otvorite sajt",
    premiumTag: "Premium paket",
    stats: [
      { n: 5, dec: 1, l: "Google ocjena, 325 recenzija" },
      { n: 35, dec: 0, l: "automobila u ponudi" },
      { n: 6, dec: 0, l: "mjesta preuzimanja, od aerodroma do adrese gosta" },
      { n: 3, dec: 0, l: "jezika za domaće i strane goste" },
    ],
    flow: {
      label: "Kako gost rezerviše",
      h1: "Od pretrage do upita,",
      h2: "u tri koraka",
      sub: "Većina gostiju auto traži s telefona, često odmah nakon slijetanja. Zato svaki korak jednako dobro radi na telefonu i na računaru.",
      hint: "Kliknite na sliku za uvećanje",
      steps: [
        { t: "Vozni park", d: "Gost unese datume i odmah vidi šta je slobodno. Može filtrirati po klasi, mjenjaču i gorivu, a cijene gledati u KM ili EUR." },
        { t: "Vozilo", d: "Galerija, oprema i kalendar dostupnosti na jednom mjestu. Cijena se računa za tačan broj dana, uz sezonske cijene i akcije." },
        { t: "Upit", d: "Ostaje samo ime i broj telefona. Nema plaćanja online ni blokiranja kartice, a agencija potvrđuje termin." },
      ],
    },
    admin: {
      label: "Kalendar flote",
      h1: "Cijela flota,",
      h2: "na jednoj liniji",
      sub: "Svako vozilo ima svoj red, označen tablicama. Rezervacije su trake koje se prevlače mišem, a servis, oštećenje ili rezervacija primljena telefonom upisuju se kao blokada. Pregled po sedmici, mjesecu ili cijeloj godini.",
      dark: "Tamna tema",
      light: "Svijetla tema",
      deskCap: "Na računaru · decembar po sedmicama, na vrhu traka Čeka vozilo",
      mobCap: "Na telefonu · isti kalendar za radnike na terenu",
      note: "Prikazani podaci su testni unosi, ne stvarni gosti.",
    },
    fine: {
      label: "Kazne",
      h1: "Stigla je kazna?",
      h2: "Sistem zna ko je vozio.",
      sub: "Upišete tablice, datum i vrijeme prekršaja i za sekundu vidite gosta koji je tada imao vozilo. Bez listanja ugovora i poruka.",
      points: [
        "Ime, telefon, email i broj rezervacije na jednom mjestu",
        "Prikazuje i najbliže najmove prije i poslije prekršaja",
        "Završeni najmovi se ne brišu, pa pretraga radi i za stare kazne",
      ],
      cap: "Pretraga po tablicama, datumu i vremenu prekršaja",
    },
    bentoLabel: "Napredne funkcije",
    bentoH1: "Više od rezervacija,",
    bentoH2: "dvanaest stvari koje štede vrijeme",
    bentoSub: "Osnova je naš rent a car sistem, isti koji koristi i Maximum. Ovo smo razvili za firmu s većom flotom i više gostiju, a danas može raditi i kod vas.",
    bentoLink: "Pogledajte i Maximum case study",
    modules: [
      { k: "group", t: "Ista vozila kao jedan model", d: "Više istih automobila gost vidi kao jedan model. Kad stigne upit, sistem sam dodijeli slobodno vozilo, a vlasnik ga uvijek može zamijeniti." },
      { k: "wait", t: "Traka Čeka vozilo", d: "Rezervacija kojoj još nije dodijeljen auto ne nestaje. Stoji na vrhu kalendara dok joj ne dodijelite vozilo." },
      { k: "bump", t: "Duži najam ima prednost", d: "Kad je sve zauzeto, a neko traži duži najam, sajt mu ipak ponudi auto koji ima samo jednu kratku rezervaciju. Kratka se prebaci na drugo vozilo, a veći posao ostaje u firmi." },
      { k: "gap", t: "Cijena za rupe u kalendaru", d: "Slobodan dan ili dva između dva najma prodaju se po višoj cijeni, uz ograničenu kilometražu za jednodnevni najam. Koliko, bira vlasnik." },
      { k: "tariff", t: "Sezona, akcije i popusti", d: "Ljetne cijene, minimalan broj dana u sezoni i popust samo na izabrana vozila računaju se sami, i na sajtu i u panelu." },
      { k: "pause", t: "Pauza i tolerancija", d: "Auto ostaje nedostupan onoliko koliko treba za pregled i pripremu, a gost koji kasni sat ili dva ne plaća novi dan." },
      { k: "staff", t: "Nalozi za radnike", d: "Radnik se prijavljuje svojim imenom i šifrom i vidi samo kalendar: koji auto izdaje, a koji vraća. Cijene i postavke ne vidi." },
      { k: "hold", t: "Gost nije došao ili kasni", d: "Jednim klikom oslobodite auto ili ga zadržite blokiranim još 24 sata, da se sljedeći najam ne preklopi." },
      { k: "contract", t: "Ugovor jednim klikom", d: "Iz rezervacije nastaje ugovor s podacima gosta, vozača i vozila, spreman za štampu." },
      { k: "transfer", t: "Parking i transferi", d: "Posebna stranica za parking kod aerodroma i transfere do pet aerodroma, s upitom direktno na WhatsApp." },
      { k: "route", t: "Dostava i plan puta", d: "Gost može zatražiti dostavu na svoju adresu te upisati rutu i okvirnu kilometražu, pa agencija sve zna prije poziva." },
      { k: "notify", t: "Zvončić i obavijesti", d: "Novi upiti, poruke i upozorenja stižu na zvončić u panelu i na email vlasnika, a gost dobija potvrdu na svom jeziku. Forme su zaštićene od botova." },
    ],
    ctaH: "Želite ovakav sistem za svoju flotu?",
    ctaSub: "Fast & Furious koristi Premium paket, namijenjen flotama od 20 vozila naviše. Isti sistem prilagođavamo vašim vozilima, cijenama i lokacijama.",
    pkgName: "Premium paket",
    pkgPrice: "od 2.990 KM",
    pkgNote: "jednokratno",
    ctaBtn: "Pogledajte sve pakete",
    ctaContact: "Zakažite poziv",
    imgAlt: "Fast & Furious Rent a Car, naslovna stranica",
    close: "Zatvori",
  },
  en: {
    eyebrow: "Case study · Car rental",
    h1a: "Fast & Furious Rent a Car,",
    h1b: "a system for the leader in Banja Luka",
    sub: "A car rental company at Banja Luka airport with 35 cars and a 5.0 rating from 325 Google reviews. They got a website in three languages where guests pick a car and dates on their own, and a panel where the owner sees the whole fleet on one timeline.",
    meta: ["Next.js and TypeScript", "Three languages: BS, EN and DE", "Prices in BAM and EUR", "Live since 2026"],
    visit: "Open the site",
    premiumTag: "Premium package",
    stats: [
      { n: 5, dec: 1, l: "Google rating, 325 reviews" },
      { n: 35, dec: 0, l: "cars on offer" },
      { n: 6, dec: 0, l: "pickup points, from the airport to the guest's address" },
      { n: 3, dec: 0, l: "languages for local and foreign guests" },
    ],
    flow: {
      label: "How a guest books",
      h1: "From search to request,",
      h2: "in three steps",
      sub: "Most guests look for a car on their phone, often right after landing. So every step works just as well on a phone as on a computer.",
      hint: "Click the image to enlarge",
      steps: [
        { t: "Fleet", d: "The guest enters dates and instantly sees what is free. They can filter by class, gearbox and fuel, and see prices in BAM or EUR." },
        { t: "Car", d: "Gallery, equipment and an availability calendar in one place. The price is calculated for the exact number of days, with seasonal rates and deals." },
        { t: "Request", d: "All that is left is a name and a phone number. No online payment and no card hold, and the agency confirms the booking." },
      ],
    },
    admin: {
      label: "Fleet calendar",
      h1: "The whole fleet,",
      h2: "on one timeline",
      sub: "Every car has its own row, marked by its plate. Bookings are bars you drag with the mouse, and service, damage or a booking taken by phone go in as a block. View by week, month or the whole year.",
      dark: "Dark theme",
      light: "Light theme",
      deskCap: "On a computer · December by week, with the Waiting for a car lane on top",
      mobCap: "On a phone · the same calendar for staff in the field",
      note: "The data shown are test entries, not real guests.",
    },
    fine: {
      label: "Fines",
      h1: "Got a traffic fine?",
      h2: "The system knows who drove.",
      sub: "Enter the plate, date and time of the offence and in a second you see the guest who had the car. No digging through contracts and messages.",
      points: [
        "Name, phone, email and booking number in one place",
        "Also shows the closest rentals before and after the offence",
        "Finished rentals are never deleted, so the search works for old fines too",
      ],
      cap: "Search by plate, date and time of the offence",
    },
    bentoLabel: "Advanced features",
    bentoH1: "More than bookings,",
    bentoH2: "twelve things that save time",
    bentoSub: "The base is our car rental system, the same one Maximum uses. We built this for a company with a bigger fleet and more guests, and today it can run for you too.",
    bentoLink: "See the Maximum case study too",
    modules: [
      { k: "group", t: "Identical cars as one model", d: "Guests see several identical cars as one model. When a request comes in, the system assigns a free car, and the owner can always swap it." },
      { k: "wait", t: "Waiting for a car lane", d: "A booking without an assigned car never disappears. It stays on top of the calendar until you give it a car." },
      { k: "bump", t: "Longer rentals come first", d: "When everything is booked and someone asks for a longer rental, the site still offers a car that has just one short booking. The short one moves to another car and the bigger deal stays with the company." },
      { k: "gap", t: "Pricing for calendar gaps", d: "A free day or two between rentals sells at a higher rate, with limited mileage for one day rentals. The owner decides how much." },
      { k: "tariff", t: "Seasons, deals and discounts", d: "Summer rates, a minimum number of days in season and discounts on selected cars only are calculated automatically, on the site and in the panel." },
      { k: "pause", t: "Buffer and grace time", d: "A car stays unavailable as long as it takes to check and prepare it, and a guest who is an hour or two late does not pay an extra day." },
      { k: "staff", t: "Staff accounts", d: "Staff log in with their own name and password and see only the calendar: which car goes out and which comes back. No prices, no settings." },
      { k: "hold", t: "No show or late return", d: "One click frees the car or keeps it blocked for another 24 hours, so the next rental never overlaps." },
      { k: "contract", t: "Contract in one click", d: "A booking turns into a contract with guest, driver and car details, ready to print." },
      { k: "transfer", t: "Parking and transfers", d: "A separate page for airport parking and transfers to five airports, with requests going straight to WhatsApp." },
      { k: "route", t: "Delivery and route plan", d: "Guests can ask for delivery to their address and enter the route and rough mileage, so the agency knows everything before the call." },
      { k: "notify", t: "Bell and notifications", d: "New requests, messages and warnings land on the bell in the panel and in the owner's email, and the guest gets a confirmation in their language. Forms are protected from bots." },
    ],
    ctaH: "Want a system like this for your fleet?",
    ctaSub: "Fast & Furious runs on the Premium package, made for fleets of 20 cars and more. We adapt the same system to your cars, prices and locations.",
    pkgName: "Premium package",
    pkgPrice: "from €1,530",
    pkgNote: "one time",
    ctaBtn: "See all packages",
    ctaContact: "Book a call",
    imgAlt: "Fast & Furious Rent a Car home page",
    close: "Close",
  },
} as const;

const SITE = "https://ff-rentacar.com";
const HOST = "ff-rentacar.com";
const IMG = {
  hero: "/portfolio/ff-hero.webp",
  heroMob: "/portfolio/ff-hero-mob.webp",
  flow: [
    { desk: "/portfolio/ff-vozila.webp", mob: "/portfolio/ff-vozila-mob.webp", path: "/vozila" },
    { desk: "/portfolio/ff-vozilo.webp", mob: "/portfolio/ff-vozilo-mob.webp", path: "/vozila/audi-a6" },
    { desk: "/portfolio/ff-rezervacija.webp", mob: "/portfolio/ff-rezervacija-mob.webp", path: "/vozila/audi-a6/rezervacija" },
  ],
  admin: { light: "/portfolio/ff-kalendar-svijetla.webp", dark: "/portfolio/ff-kalendar-tamna.webp" },
  adminMob: { light: "/portfolio/ff-kalendar-mob-svijetla.webp", dark: "/portfolio/ff-kalendar-mob-tamna.webp" },
  fine: "/portfolio/ff-kazne.webp",
};
const MODULE_ICONS: Record<string, LucideIcon> = { bump: ArrowUpWideNarrow, gap: CalendarRange, pause: Timer, group: Layers, wait: Hourglass, staff: UserCog, transfer: Plane, tariff: Tags, hold: Clock, contract: FileText, route: Route, notify: BellRing };
const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 5200;

type Copy = (typeof T)["bs"] | (typeof T)["en"];
type Zoom = (z: ZoomState) => void;

const fmt = (n: number, dec: number, lang: string) => n.toFixed(dec).replace(".", lang === "en" ? "." : ",");

function Count({ n, dec, lang, delay }: { n: number; dec: number; lang: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion() ?? false;
  useEffect(() => {
    if (!reduce && !seen && ref.current) ref.current.textContent = fmt(0, dec, lang);
  }, [reduce, seen, dec, lang]);
  useEffect(() => {
    const el = ref.current;
    if (!el || !seen) return;
    if (reduce) { el.textContent = fmt(n, dec, lang); return; }
    const c = animate(0, n, { duration: 1.1, delay, ease: EASE, onUpdate: (v) => { el.textContent = fmt(v, dec, lang); } });
    return () => c.stop();
  }, [seen, reduce, n, dec, lang, delay]);
  return <span ref={ref}>{fmt(n, dec, lang)}</span>;
}

function Shot({ src, alt, url, onZoom, priority = false }: { src: string; alt: string; url?: string; onZoom: Zoom; priority?: boolean }) {
  return (
    <button type="button" onPointerEnter={() => preloadImage(src)} onClick={() => onZoom({ src, alt })} aria-label={alt} className="block w-full cursor-zoom-in text-left">
      <BrowserFrame url={url}>
        <span className="relative block aspect-[16/10]">
          <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 1024px) 100vw, 1100px" quality={85} className="object-cover object-top" />
        </span>
      </BrowserFrame>
    </button>
  );
}

function PhoneShot({ src, alt, bar, onZoom, className = "w-full" }: { src: string; alt: string; bar?: "light" | "dark"; onZoom: Zoom; className?: string }) {
  return (
    <button type="button" onPointerEnter={() => preloadImage(src)} onClick={() => onZoom({ src, alt, phone: true })} aria-label={alt} className={`block cursor-zoom-in ${className}`}>
      <PhoneMockup src={src} alt={alt} bar={bar} sizes="(max-width: 640px) 30vw, 240px" />
    </button>
  );
}

function Layer({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <div aria-hidden={!on} {...(on ? {} : ({ inert: "" } as Record<string, string>))}
         className={`[grid-area:1/1] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${on ? "opacity-100" : "pointer-events-none translate-y-1.5 opacity-0"}`}>
      {children}
    </div>
  );
}

function Rise({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion() ?? false;
  return (
    <motion.div className={className}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={reduce ? { duration: 0 } : { duration: 0.7, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

function Hero({ d, lang, onZoom }: { d: Copy; lang: string; onZoom: Zoom }) {
  return (
    <section className="hero-light relative bg-white">
      <Backdrop>
        <div className="mx-auto max-w-5xl px-5 pt-32 text-center sm:px-6 sm:pt-40">
          <Fade className="flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[12.5px] font-medium text-[#0F172A]">{d.eyebrow}</span>
            <a href="/rjesenja/rent-a-car#paketi" className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F9FAFB]">
              <Star size={12} className="fill-[#16A34A] text-[#16A34A]" /> {d.premiumTag} <ArrowUpRight size={12} />
            </a>
          </Fade>
          <Fade delay={0.06}>
            <h1 className="mt-7 text-[34px] leading-[1.08] font-semibold tracking-[-0.035em] text-[#0F172A] min-[400px]:text-[38px] sm:text-6xl" style={{ textWrap: "balance" }}>
              {d.h1a} <span className="block text-[#0F3554]">{d.h1b}</span>
            </h1>
          </Fade>
          <Fade delay={0.12}>
            <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-relaxed text-[#475569] sm:text-[17px]">{d.sub}</p>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-[#64748B]">
              {d.meta.map((m, i) => <span key={m} className="flex items-center gap-3">{i > 0 && <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />}{m}</span>)}
            </p>
          </Fade>
          <Fade delay={0.18}>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 min-[400px]:items-center sm:flex-row">
              <a href={SITE} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1E293B]">
                {d.visit} <ArrowUpRight size={16} />
              </a>
              <a href="/rjesenja/rent-a-car#paketi"
                 className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F9FAFB]">
                {d.ctaBtn} <ArrowRight size={16} />
              </a>
            </div>
          </Fade>
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl px-5 pb-10 sm:px-6">
          <div className="relative pr-[9%] sm:pr-[12%]">
            <Rise delay={0.2}><Shot src={IMG.hero} alt={d.imgAlt} url={HOST} onZoom={onZoom} priority /></Rise>
            <Rise delay={0.42} className="absolute -bottom-6 right-0 w-[25%] sm:w-[21%]">
              <PhoneShot src={IMG.heroMob} alt={d.imgAlt} bar="dark" onZoom={onZoom} />
            </Rise>
          </div>
        </div>
      </Backdrop>

      <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-6">
        <Fade>
          <dl className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white lg:grid-cols-4" style={{ boxShadow: SOFT }}>
            {d.stats.map((s, i) => (
              <div key={s.l} className={`p-5 sm:p-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} border-[#F1F5F9]`}>
                <dd className="flex items-center gap-1.5 text-[28px] leading-none font-semibold tracking-tight text-[#0F172A] tabular-nums">
                  <Count n={s.n} dec={s.dec} lang={lang} delay={i * 0.08} />
                  {i === 0 && <Star size={18} className="fill-[#F59E0B] text-[#F59E0B]" />}
                </dd>
                <dt className="mt-2 text-[13px] leading-snug text-[#64748B]">{s.l}</dt>
              </div>
            ))}
          </dl>
        </Fade>
      </div>
    </section>
  );
}

function Flow({ d, onZoom }: { d: Copy; onZoom: Zoom }) {
  const f = d.flow;
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.45 });
  const reduce = useReducedMotion() ?? false;
  const running = auto && seen && !hold && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % f.steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [running, step, f.steps.length]);

  const pick = (i: number) => { setAuto(false); setStep(i); };

  return (
    <section className="relative bg-white">
      <div ref={box} className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Head label={f.label} h={f.h1} accent={f.h2} sub={f.sub} />
        <Fade className="mt-12">
          <div role="tablist" className="grid grid-cols-3 gap-2 sm:gap-3">
            {f.steps.map((s, i) => {
              const on = step === i;
              return (
                <button key={s.t} role="tab" aria-selected={on} onClick={() => pick(i)}
                        onPointerEnter={() => { preloadImage(IMG.flow[i].desk); preloadImage(IMG.flow[i].mob); }}
                        className={`relative overflow-hidden rounded-[14px] border p-3 text-left transition-colors duration-300 sm:rounded-[18px] sm:p-5 ${on ? "border-[#0F172A] bg-[#0F172A]" : "border-[#E5E7EB] bg-white hover:border-[#CBD5E1]"}`}>
                  <span className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <span className={`grid h-7 w-7 place-items-center rounded-full text-[11.5px] font-semibold tabular-nums transition-colors duration-300 sm:h-8 sm:w-8 sm:text-[12px] ${on ? "bg-white text-[#0F172A]" : "bg-[#EEF3F8] text-[#0F3554]"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`text-[14px] font-semibold transition-colors duration-300 sm:text-[16px] ${on ? "text-white" : "text-[#0F172A]"}`}>{s.t}</span>
                  </span>
                  <span className={`mt-3 hidden text-[14px] leading-relaxed transition-colors duration-300 sm:block ${on ? "text-[#CBD5E1]" : "text-[#64748B]"}`}>{s.d}</span>
                  {on && auto && !reduce && (
                    <motion.span key={`${step}-${running}`} aria-hidden
                                 className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#DC2626]"
                                 initial={{ scaleX: 0 }}
                                 animate={{ scaleX: running ? 1 : 0 }}
                                 transition={{ duration: running ? STEP_MS / 1000 : 0.2, ease: "linear" }} />
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-4 grid sm:hidden">
            {f.steps.map((s, i) => (
              <Layer key={s.t} on={step === i}><p className="text-[14.5px] leading-relaxed text-[#475569]">{s.d}</p></Layer>
            ))}
          </div>
        </Fade>
        <Fade className="mt-8 sm:mt-10">
          <div className="relative pr-[9%] sm:pr-[12%]" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
            <div className="grid">
              {IMG.flow.map((s, i) => (
                <Layer key={s.desk} on={step === i}>
                  <Shot src={s.desk} alt={`${f.steps[i].t} · ${HOST}`} url={`${HOST}${s.path}`} onZoom={onZoom} />
                </Layer>
              ))}
            </div>
            <div className="absolute -bottom-6 right-0 grid w-[25%] sm:w-[21%]">
              {IMG.flow.map((s, i) => (
                <Layer key={s.mob} on={step === i}>
                  <PhoneShot src={s.mob} alt={`${f.steps[i].t} · ${HOST}`} bar="dark" onZoom={onZoom} />
                </Layer>
              ))}
            </div>
          </div>
        </Fade>
        <p className="mt-12 text-center text-[12.5px] text-[#94A3B8]">{f.hint}</p>
      </div>
    </section>
  );
}

function Admin({ d, onZoom }: { d: Copy; onZoom: Zoom }) {
  const a = d.admin;
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const opts = [
    { v: "light" as const, l: a.light, I: Sun },
    { v: "dark" as const, l: a.dark, I: Moon },
  ];
  return (
    <section className="relative bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Head label={a.label} h={a.h1} accent={a.h2} sub={a.sub} />
        <Fade className="mt-8 flex justify-center">
          <div role="tablist" className="inline-flex rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-1">
            {opts.map(({ v, l, I }) => (
              <button key={v} role="tab" aria-selected={theme === v} onClick={() => setTheme(v)}
                      onPointerEnter={() => { preloadImage(IMG.admin[v]); preloadImage(IMG.adminMob[v]); }}
                      className={`relative rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors duration-300 ${theme === v ? "text-white" : "text-[#475569] hover:text-[#0F172A]"}`}>
                {theme === v && <motion.span layoutId="ff-theme-pill" className="absolute inset-0 rounded-lg bg-[#0F172A]" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className="relative inline-flex items-center gap-2"><I size={14} /> {l}</span>
              </button>
            ))}
          </div>
        </Fade>
        <div className="mt-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <Rise>
            <figure>
              <div className="grid">
                {opts.map(({ v }) => (
                  <Layer key={v} on={theme === v}>
                    <Shot src={IMG.admin[v]} alt={a.deskCap} url={`${HOST}/admin/kalendar`} onZoom={onZoom} />
                  </Layer>
                ))}
              </div>
              <figcaption className="mt-3 text-[13px] text-[#64748B]">{a.deskCap}</figcaption>
            </figure>
          </Rise>
          <Rise delay={0.15}>
            <figure className="mx-auto w-[200px] sm:w-[210px]">
              <div className="grid">
                {opts.map(({ v }) => (
                  <Layer key={v} on={theme === v}>
                    <PhoneShot src={IMG.adminMob[v]} alt={a.mobCap} bar={v} onZoom={onZoom} />
                  </Layer>
                ))}
              </div>
              <figcaption className="mt-3 text-center text-[13px] text-[#64748B]">{a.mobCap}</figcaption>
            </figure>
          </Rise>
        </div>
        <p className="mt-8 text-center text-[12.5px] text-[#94A3B8]">{a.note}</p>
      </div>
    </section>
  );
}

function Fine({ d, onZoom }: { d: Copy; onZoom: Zoom }) {
  const f = d.fine;
  const reduce = useReducedMotion() ?? false;
  return (
    <section className="relative bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-8">
        <div>
          <Fade><Head label={f.label} h={f.h1} accent={f.h2} sub={f.sub} align="left" /></Fade>
          <ul className="mt-8 space-y-3.5">
            {f.points.map((p, i) => (
              <motion.li key={p}
                         initial={{ opacity: 0, x: -10 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         viewport={{ once: true, amount: 0.6 }}
                         transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.1 + i * 0.09, ease: EASE }}
                         className="flex items-start gap-3 text-[15px] leading-relaxed text-[#334155]">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#DCFCE7] text-[#15803D]"><Check size={12} strokeWidth={3} /></span>
                {p}
              </motion.li>
            ))}
          </ul>
        </div>
        <Rise delay={0.1}>
          <figure>
            <Shot src={IMG.fine} alt={f.cap} url={`${HOST}/admin/kazne`} onZoom={onZoom} />
            <figcaption className="mt-3 text-[13px] text-[#64748B]">{f.cap}</figcaption>
          </figure>
        </Rise>
      </div>
    </section>
  );
}

function Modules({ d }: { d: Copy }) {
  const reduce = useReducedMotion() ?? false;
  return (
    <section className="relative bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Head label={d.bentoLabel} h={d.bentoH1} accent={d.bentoH2} sub={d.bentoSub} />
        <Fade className="mt-5 text-center">
          <a href="/maximum" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0F3554] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:decoration-[#0F3554]">
            {d.bentoLink} <ArrowUpRight size={14} />
          </a>
        </Fade>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {d.modules.map((m, i) => {
            const Icon = MODULE_ICONS[m.k];
            const tone = i === 0 ? "navy" : i === d.modules.length - 1 ? "ocean" : "plain";
            const dark = tone !== "plain";
            return (
              <motion.li key={m.k}
                         initial={{ opacity: 0, y: 16 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         viewport={{ once: true, amount: 0.3 }}
                         transition={reduce ? { duration: 0 } : { duration: 0.55, delay: (i % 3) * 0.07, ease: EASE }}
                         className={`group rounded-[20px] p-5 transition-[border-color,box-shadow] duration-300 sm:p-7 ${
                           tone === "navy" ? "bg-[#0F172A]" : tone === "ocean" ? "bg-[#0F3554]" : "border border-[#E5E7EB] bg-white hover:border-[#CBD5E1] hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_32px_-20px_rgba(15,23,42,0.25)]"}`}
                         style={dark ? { boxShadow: "0 1px 2px rgba(15,23,42,0.06), 0 24px 48px -28px rgba(15,23,42,0.5)" } : undefined}>
                <div className="flex items-center justify-between">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 ${dark ? "bg-white/10 text-[#4ADE80]" : "bg-[#EEF3F8] text-[#0F3554]"}`}><Icon size={20} /></span>
                  <span className={`text-[12px] font-semibold tabular-nums ${dark ? "text-white/40" : "text-[#CBD5E1]"}`}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className={`mt-4 text-[16px] font-semibold sm:mt-5 ${dark ? "text-white" : "text-[#0F172A]"}`}>{m.t}</p>
                <p className={`mt-2 text-[14px] leading-relaxed ${dark ? "text-[#CBD5E1]" : "text-[#64748B]"}`}>{m.d}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Cta({ d }: { d: Copy }) {
  return (
    <section className="relative bg-white">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <Fade className="flex flex-col gap-7 rounded-[24px] bg-[#0F172A] px-6 py-8 sm:px-10 sm:py-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <p className="text-[22px] font-semibold tracking-tight text-white sm:text-[24px]">{d.ctaH}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#94A3B8]">{d.ctaSub}</p>
            <p className="mt-5 inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
              <span className="text-[13px] font-medium text-[#CBD5E1]">{d.pkgName}</span>
              <span className="text-[16px] font-semibold text-white tabular-nums">{d.pkgPrice}</span>
              <span className="text-[12.5px] text-[#94A3B8]">{d.pkgNote}</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href="#zakazi" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#B91C1C]">
              {d.ctaContact} <ArrowRight size={15} />
            </a>
            <a href="/rjesenja/rent-a-car#paketi" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-[14px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]">
              {d.ctaBtn} <ArrowRight size={15} />
            </a>
          </div>
        </Fade>
      </div>
    </section>
  );
}

export function FastFuriousCaseStudy() {
  const { lang } = useLanguage();
  const d: Copy = T[(lang as "bs" | "en")] ?? T.bs;
  const [zoom, setZoom] = useState<ZoomState>(null);
  return (
    <main className="relative bg-white">
      <Hero d={d} lang={lang} onZoom={setZoom} />
      <Flow d={d} onZoom={setZoom} />
      <Admin d={d} onZoom={setZoom} />
      <Fine d={d} onZoom={setZoom} />
      <Modules d={d} />
      <Cta d={d} />
      <Booking />
      <Lightbox zoom={zoom} onClose={() => setZoom(null)} closeLabel={d.close} />
    </main>
  );
}
