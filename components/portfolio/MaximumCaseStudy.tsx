"use client";

import { useState } from "react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Booking } from "@/components/sections/Booking";
import { Btn } from "@/components/home/Btn";
import { Pic } from "@/components/home/Pic";
import { ROOMS } from "@/components/home/rooms";
import mxShot from "@/components/home/img/mx-novi-d.webp";
import { Head, Lightbox, preloadImage, type ZoomState } from "@/components/ui/kit";
import { Layer, Next, PhoneShot, Shot, ThemeTabs, type Theme } from "./parts";

const T = {
  bs: {
    h: "Maximum Rent a Car",
    lead: "Firma iz Mostara koja je rezervacije vodila kroz poruke i svesku. Danas gost na sajtu bira vozilo i datume, a vlasnik rezervaciju potvrdi jednim klikom.",
    visit: "Otvorite sajt", demo: "Pogledajte demo",
    roomAlt: "Naslovna stranica Maximuma na laptopu",
    stats: [["3,2 s", "učitavanje na telefonu, ranije 21,6 s"], ["100", "Google ocjena brzine"], ["0", "duplih rezervacija otkad sistem radi"], ["4", "jezika: HR, EN, DE i ES"]],
    cmp: {
      h: "Stari sajt i novi sistem", sub: "Kliknite na sliku da je uvećate.",
      old: "Stari sajt", neu: "Novi sistem", oldS: "21,6 s", neuS: "3,2 s", load: "učitavanje na telefonu",
      oldN: "Forma je samo slala upit, a dostupnost se provjeravala ručno.", neuN: "Gost vidi slobodna vozila, bira datume i dobija potvrdu.",
      mobH: "Na telefonu je razlika najveća", mobP: "Više od pola gostiju dolazi s telefona.",
      oldM: "Forma je zauzimala cijeli ekran, a ponuda je počinjala tek ispod nje.", neuM: "Ponuda, ocjena i rezervacija su odmah na prvom ekranu.",
    },
    admin: {
      h: "Panel za vlasnika, na računaru i telefonu", sub: "Sve rezervacije su na jednom mjestu, pa vlasnik termin potvrdi i dok stoji kod vozila.",
      dark: "Tamna tema", light: "Svijetla tema", desk: "Na računaru, rezervacije na čekanju", mob: "Na telefonu, potvrda kod vozila", note: "Podaci na slikama su testni unosi, ne stvarni gosti.",
    },
    mod: {
      h: "Šta sistem radi za Maximum",
      items: [
        { t: "Preuzimanje i povrat vozila", d: "Uz svaku rezervaciju ostaju stanje goriva, kilometraža, zabilježena oštećenja i potpis, pa kasnije nema rasprave." },
        { t: "Pregled flote", d: "Vlasnik odmah vidi koje je vozilo na terenu, koje se vraća danas i koje kasni. Kašnjenja su označena bojom." },
        { t: "Ugovori", d: "Iz potvrđene rezervacije nastaje gotov ugovor s podacima gosta, vozila i termina. Ništa se ne prekucava." },
        { t: "Četiri jezika", d: "Gosti čitaju ponudu na hrvatskom, engleskom, njemačkom ili španskom." },
        { t: "Brzo otvaranje", d: "Stranica se na telefonu otvori za oko tri sekunde. Gost koji predugo čeka ode na drugi sajt." },
        { t: "Zaštita od duplih termina", d: "Sistem dostupnost provjerava dva puta: kad gost bira datume i ponovo kad pošalje rezervaciju." },
      ],
    },
    next: { h: "Vodite rent a car firmu?", p: "Isti sistem prilagođavamo vašoj floti. Paketi kreću od 1.290 KM, jednokratno.", a: "Zakažite poziv", b: "Pogledajte pakete" },
    close: "Zatvorite",
  },
  en: {
    h: "Maximum Rent a Car",
    lead: "A company from Mostar that used to run bookings through messages and a notebook. Today guests pick a car and dates on the site, and the owner confirms the booking in one click.",
    visit: "Open the site", demo: "Watch the demo",
    roomAlt: "Maximum home page on a laptop",
    stats: [["3.2 s", "load time on a phone, was 21.6 s"], ["100", "Google speed score"], ["0", "double bookings since the system went live"], ["4", "languages: HR, EN, DE and ES"]],
    cmp: {
      h: "The old site and the new system", sub: "Click a picture to enlarge it.",
      old: "Old site", neu: "New system", oldS: "21.6 s", neuS: "3.2 s", load: "load time on a phone",
      oldN: "The form only sent a request, and availability was checked by hand.", neuN: "Guests see free cars, pick dates and get a confirmation.",
      mobH: "The difference is biggest on a phone", mobP: "More than half of the guests come from a phone.",
      oldM: "The form filled the whole screen, and the offer started below it.", neuM: "The offer, the rating and booking are right on the first screen.",
    },
    admin: {
      h: "A panel for the owner, on a computer and a phone", sub: "All bookings are in one place, so the owner can confirm one while standing next to the car.",
      dark: "Dark theme", light: "Light theme", desk: "On a computer, pending bookings", mob: "On a phone, confirming next to the car", note: "The data in the pictures are test entries, not real guests.",
    },
    mod: {
      h: "What the system does for Maximum",
      items: [
        { t: "Vehicle pickup and return", d: "Fuel level, mileage, noted damage and a signature stay with every booking, so there is nothing to argue about later." },
        { t: "Fleet overview", d: "The owner sees right away which car is out, which returns today and which is late. Delays are marked in colour." },
        { t: "Contracts", d: "A confirmed booking turns into a finished contract with guest, car and date details. Nothing is retyped." },
        { t: "Four languages", d: "Guests read the offer in Croatian, English, German or Spanish." },
        { t: "Fast loading", d: "The page opens on a phone in about three seconds. A guest who waits too long goes to another site." },
        { t: "No double bookings", d: "The system checks availability twice: when the guest picks dates and again when the booking is sent." },
      ],
    },
    next: { h: "Do you run a car rental company?", p: "We adapt the same system to your fleet. Packages start at €660, one time.", a: "Book a call", b: "See the packages" },
    close: "Close",
  },
};

const HOST = "maximum-rent.vercel.app";
const ADMIN = { light: "/portfolio/maximum-admin-desktop-svijetla.webp", dark: "/portfolio/maximum-admin-desktop-tamna.webp" };
const ADMIN_MOB = { light: "/portfolio/maximum-admin-mob-svijetla.webp", dark: "/portfolio/maximum-admin-mob-tamna.webp" };
const THEMES: Theme[] = ["light", "dark"];

export function MaximumCaseStudy() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  const c = d.cmp;
  const [zoom, setZoom] = useState<ZoomState>(null);
  const [theme, setTheme] = useState<Theme>("light");

  return (
    <main>
      <section className="ph">
        <div className="wrap">
          <div className="cs-two">
            <div>
              <h1>{d.h}</h1>
              <p className="lead">{d.lead}</p>
              <div className="ph-act"><Btn href={`https://${HOST}`}>{d.visit}</Btn><Btn href="/rjesenja/rent-a-car#kako-radi" tone="line">{d.demo}</Btn></div>
            </div>
            <div className="pj-i">
              <Pic room={ROOMS.mx} alt={d.roomAlt} sizes="(max-width: 1023px) 94vw, 640px" now />
              <img className="pj-mx" src={mxShot.src} width={mxShot.width} height={mxShot.height} alt="" />
            </div>
          </div>
          <ul className="nums">{d.stats.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Head h={c.h} sub={c.sub} />
          <div className="ba">
            {[
              { t: c.old, s: c.oldS, n: c.oldN, src: "/portfolio/maximum-prije.webp", neu: false },
              { t: c.neu, s: c.neuS, n: c.neuN, src: "/portfolio/maximum-poslije.webp", neu: true },
            ].map((x) => (
              <figure key={x.t} data-new={x.neu || undefined}>
                <Shot src={x.src} alt={x.t} onZoom={setZoom} />
                <figcaption><b>{x.t}</b><span><b>{x.s}</b> {c.load}</span><p>{x.n}</p></figcaption>
              </figure>
            ))}
          </div>
          <div className="ba-m">
            <div><h3 className="h3">{c.mobH}</h3><p className="txt">{c.mobP}</p></div>
            {[{ t: c.old, n: c.oldM, src: "/portfolio/maximum-prije-mob.webp" }, { t: c.neu, n: c.neuM, src: "/portfolio/maximum-poslije-mob.webp" }].map((x) => (
              <figure key={x.t}>
                <PhoneShot src={x.src} alt={`${x.t}, ${c.mobH}`} onZoom={setZoom} />
                <figcaption><b>{x.t}</b><p>{x.n}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sky">
        <div className="wrap">
          <Head h={d.admin.h} sub={d.admin.sub} />
          <ThemeTabs theme={theme} set={setTheme} light={d.admin.light} dark={d.admin.dark} warm={(t) => { preloadImage(ADMIN[t]); preloadImage(ADMIN_MOB[t]); }} />
          <div className="panel">
            <figure>
              <div className="grid">{THEMES.map((v) => <Layer key={v} on={theme === v}><Shot src={ADMIN[v]} alt={d.admin.desk} url={`${HOST}/admin`} onZoom={setZoom} /></Layer>)}</div>
              <figcaption>{d.admin.desk}</figcaption>
            </figure>
            <figure>
              <div className="grid">{THEMES.map((v) => <Layer key={v} on={theme === v}><PhoneShot src={ADMIN_MOB[v]} alt={d.admin.mob} bar={v} onZoom={setZoom} /></Layer>)}</div>
              <figcaption>{d.admin.mob}</figcaption>
            </figure>
          </div>
          <p className="fine">{d.admin.note}</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Head h={d.mod.h} />
          <dl className="mods-l">{d.mod.items.map((m) => <div key={m.t}><dt>{m.t}</dt><dd>{m.d}</dd></div>)}</dl>
        </div>
      </section>

      <Next h={d.next.h} p={d.next.p} a={{ l: d.next.a, href: "#zakazi" }} b={{ l: d.next.b, href: "/rjesenja/rent-a-car#paketi" }} />
      <Booking />
      <Lightbox zoom={zoom} onClose={() => setZoom(null)} closeLabel={d.close} />
    </main>
  );
}
