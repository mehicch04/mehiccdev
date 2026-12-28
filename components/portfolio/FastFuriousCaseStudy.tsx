"use client";

import { useState } from "react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Booking } from "@/components/sections/Booking";
import { Btn } from "@/components/home/Btn";
import { Pic } from "@/components/home/Pic";
import { ROOMS } from "@/components/home/rooms";
import { Head, Lightbox, preloadImage, type ZoomState } from "@/components/ui/kit";
import { Layer, Next, PhoneShot, Shot, ThemeTabs, type Theme } from "./parts";

const T = {
  bs: {
    h: "Fast & Furious Rent a Car",
    lead: "Rent a car kod aerodroma Banja Luka. Gost sam bira vozilo i termin na sajtu, a vlasnik cijelu flotu vidi u jednom kalendaru.",
    visit: "Otvorite sajt", packs: "Pogledajte pakete",
    roomAlt: "Kalendar flote na monitoru i izbor vozila na telefonu",
    stats: [["5,0", "Google ocjena, 325 recenzija"], ["35", "automobila u ponudi"], ["6", "mjesta preuzimanja, od aerodroma do adrese gosta"], ["3", "jezika: BS, EN i DE, uz cijene u KM i EUR"]],
    flow: {
      h: "Kako gost rezerviše", sub: "Većina gostiju auto traži s telefona, često odmah nakon slijetanja. Zato svaki korak jednako dobro radi na telefonu i na računaru.",
      zoom: "Kliknite na sliku da je uvećate.",
      steps: [
        { t: "Nađe vozilo", d: "Gost unese datume i odmah vidi šta je slobodno. Može filtrirati po klasi, mjenjaču i gorivu, a cijene gledati u KM ili EUR." },
        { t: "Provjeri cijenu", d: "Galerija, oprema i kalendar dostupnosti stoje na jednom mjestu. Cijena se računa za tačan broj dana, uz sezonske cijene i akcije." },
        { t: "Pošalje upit", d: "Ostavi ime i broj telefona. Nema plaćanja online ni blokiranja kartice, a agencija potvrdi termin." },
      ],
    },
    admin: {
      h: "Cijela flota u jednom kalendaru", sub: "Svako vozilo ima svoj red, označen tablicama. Rezervacije se prevlače mišem, a servis, šteta ili rezervacija preko telefona upisuju se kao blokada. Kalendar se gleda po sedmici, mjesecu ili cijeloj godini.",
      dark: "Tamna tema", light: "Svijetla tema", desk: "Na računaru, decembar po sedmicama", mob: "Na telefonu, za radnike na terenu", note: "Podaci na slikama su testni unosi, ne stvarni gosti.",
    },
    fine: {
      h: "Stigla je kazna, a ne znate ko je vozio?", sub: "Upišete tablice, datum i vrijeme prekršaja i odmah vidite gosta koji je tada imao vozilo.",
      points: ["Ime, telefon, email i broj rezervacije su na jednom mjestu.", "Vidite i najbliže najmove prije i poslije prekršaja.", "Završeni najmovi se ne brišu, pa pretraga radi i za stare kazne."],
      cap: "Pretraga po tablicama, datumu i vremenu prekršaja",
    },
    mod: {
      h: "Šta sistem još radi", sub: "Osnovu koristi i Maximum. Ovo smo dodali za firmu s većom flotom, a može raditi i kod vas.",
      groups: [
        { t: "Raspored vozila", items: [
          { t: "Ista vozila kao jedan model", d: "Više istih automobila gost vidi kao jedan. Kad stigne upit, sistem sam dodijeli slobodno vozilo, a vlasnik ga može zamijeniti." },
          { t: "Lista „Čeka vozilo“", d: "Rezervacija bez dodijeljenog auta stoji na vrhu kalendara dok joj ne dodijelite vozilo." },
          { t: "Duži najam ima prednost", d: "Kad je sve zauzeto, a neko traži duži najam, sajt mu ponudi auto koji ima samo jednu kratku rezervaciju. Kratka se prebaci na drugo vozilo." },
          { t: "Gost nije došao ili kasni", d: "Jednim klikom oslobodite auto ili ga zadržite još 24 sata, da se sljedeći najam ne preklopi." },
        ] },
        { t: "Cijene i najam", items: [
          { t: "Cijena za prazne dane", d: "Dan ili dva između dva najma prodaju se po višoj cijeni, uz ograničenu kilometražu za jednodnevni najam. Koliko, bira vlasnik." },
          { t: "Sezona, akcije i popusti", d: "Ljetne cijene, minimalan broj dana i popust na izabrana vozila računaju se sami, i na sajtu i u panelu." },
          { t: "Pauza i tolerancija", d: "Auto ostaje nedostupan dok ga ne pregledate i pripremite, a gost koji kasni sat ili dva ne plaća novi dan." },
          { t: "Dostava i plan puta", d: "Gost može tražiti dostavu na adresu i upisati rutu i okvirnu kilometražu, pa agencija sve zna prije poziva." },
        ] },
        { t: "Rad u firmi", items: [
          { t: "Nalozi za radnike", d: "Radnik vidi samo kalendar: koji auto izdaje, a koji preuzima. Cijene i postavke ne vidi." },
          { t: "Ugovor jednim klikom", d: "Iz rezervacije nastaje ugovor s podacima gosta, vozača i vozila, spreman za štampu." },
          { t: "Parking i transferi", d: "Posebna stranica za parking kod aerodroma i transfere do pet aerodroma, s upitom direktno na WhatsApp." },
          { t: "Obavijesti", d: "Novi upiti i upozorenja stižu u panel i na email vlasnika, a gost dobija potvrdu na svom jeziku." },
        ] },
      ],
    },
    next: { h: "Želite ovakav sistem za svoju flotu?", p: "Fast & Furious koristi Premium paket, od 2.990 KM jednokratno. Za manje flote imamo Start i Pro.", a: "Zakažite poziv", b: "Pogledajte pakete" },
    close: "Zatvorite",
  },
  en: {
    h: "Fast & Furious Rent a Car",
    lead: "A car rental next to Banja Luka airport. Guests pick a car and dates on the site, and the owner sees the whole fleet in one calendar.",
    visit: "Open the site", packs: "See the packages",
    roomAlt: "Fleet calendar on a monitor and car selection on a phone",
    stats: [["5.0", "Google rating, 325 reviews"], ["35", "cars on offer"], ["6", "pickup points, from the airport to the guest's address"], ["3", "languages: BS, EN and DE, with prices in BAM and EUR"]],
    flow: {
      h: "How a guest books", sub: "Most guests look for a car on their phone, often right after landing. That is why every step works equally well on a phone and on a computer.",
      zoom: "Click the picture to enlarge it.",
      steps: [
        { t: "Finds a car", d: "The guest enters dates and right away sees what is free. They can filter by class, gearbox and fuel, and see prices in BAM or EUR." },
        { t: "Checks the price", d: "Gallery, equipment and an availability calendar are in one place. The price is calculated for the exact number of days, with seasonal rates and deals." },
        { t: "Sends a request", d: "They leave a name and phone number. There is no online payment and no card hold, and the agency confirms the dates." },
      ],
    },
    admin: {
      h: "The whole fleet in one calendar", sub: "Every car has its own row, marked by its plate. Bookings are dragged with the mouse, and service, damage or a booking taken by phone go in as a block. The calendar can be viewed by week, month or the whole year.",
      dark: "Dark theme", light: "Light theme", desk: "On a computer, December by week", mob: "On a phone, for staff in the field", note: "The data in the pictures are test entries, not real guests.",
    },
    fine: {
      h: "Got a fine and don't know who was driving?", sub: "Enter the plate, date and time of the offence and you see the guest who had the car.",
      points: ["Name, phone, email and booking number are in one place.", "You also see the closest rentals before and after the offence.", "Finished rentals are never deleted, so the search works for old fines too."],
      cap: "Search by plate, date and time of the offence",
    },
    mod: {
      h: "What else the system does", sub: "Maximum uses the same base. We added this for a company with a bigger fleet, and it can work for you too.",
      groups: [
        { t: "Arranging the cars", items: [
          { t: "Identical cars as one model", d: "Guests see several identical cars as one. When a request comes in, the system assigns a free car, and the owner can swap it." },
          { t: "A “waiting for a car” list", d: "A booking without an assigned car stays on top of the calendar until you give it one." },
          { t: "Longer rentals come first", d: "When everything is booked and someone asks for a longer rental, the site offers a car with just one short booking. The short one moves to another car." },
          { t: "No show or late return", d: "One click frees the car or keeps it for another 24 hours, so the next rental never overlaps." },
        ] },
        { t: "Prices and rental", items: [
          { t: "A price for empty days", d: "A day or two between rentals sells at a higher rate, with limited mileage for one day rentals. The owner decides how much." },
          { t: "Seasons, deals and discounts", d: "Summer rates, a minimum number of days and discounts on selected cars are calculated automatically, on the site and in the panel." },
          { t: "Buffer and grace time", d: "A car stays unavailable until you check and prepare it, and a guest who is an hour or two late does not pay an extra day." },
          { t: "Delivery and route plan", d: "Guests can ask for delivery to an address and enter the route and rough mileage, so the agency knows everything before the call." },
        ] },
        { t: "Running the company", items: [
          { t: "Staff accounts", d: "Staff see only the calendar: which car goes out and which comes back. They don't see prices or settings." },
          { t: "Contract in one click", d: "A booking turns into a contract with guest, driver and car details, ready to print." },
          { t: "Parking and transfers", d: "A separate page for airport parking and transfers to five airports, with requests going straight to WhatsApp." },
          { t: "Alerts", d: "New requests and warnings arrive in the panel and in the owner's email, and the guest gets a confirmation in their language." },
        ] },
      ],
    },
    next: { h: "Want a system like this for your fleet?", p: "Fast & Furious uses the Premium package, from €1,530 one time. For smaller fleets there are Start and Pro.", a: "Book a call", b: "See the packages" },
    close: "Close",
  },
};

const SITE = "https://ff-rentacar.com";
const HOST = "ff-rentacar.com";
const FLOW = [
  { desk: "/portfolio/ff-vozila.webp", mob: "/portfolio/ff-vozila-mob.webp", path: "/vozila" },
  { desk: "/portfolio/ff-vozilo.webp", mob: "/portfolio/ff-vozilo-mob.webp", path: "/vozila/audi-a6" },
  { desk: "/portfolio/ff-rezervacija.webp", mob: "/portfolio/ff-rezervacija-mob.webp", path: "/vozila/audi-a6/rezervacija" },
];
const ADMIN = { light: "/portfolio/ff-kalendar-svijetla.webp", dark: "/portfolio/ff-kalendar-tamna.webp" };
const ADMIN_MOB = { light: "/portfolio/ff-kalendar-mob-svijetla.webp", dark: "/portfolio/ff-kalendar-mob-tamna.webp" };
const THEMES: Theme[] = ["light", "dark"];

export function FastFuriousCaseStudy() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  const [zoom, setZoom] = useState<ZoomState>(null);
  const [step, setStep] = useState(0);
  const [theme, setTheme] = useState<Theme>("light");

  return (
    <main>
      <section className="ph dk" data-hero data-dark>
        <div className="wrap cs-top">
          <div className="cs-h">
            <h1>{d.h}</h1>
            <div>
              <p className="lead">{d.lead}</p>
              <div className="ph-act"><Btn href={SITE}>{d.visit}</Btn><Btn href="/rjesenja/rent-a-car#paketi" tone="line">{d.packs}</Btn></div>
            </div>
          </div>
          <Pic room={ROOMS.ffp} alt={d.roomAlt} sizes="(max-width: 1311px) 94vw, 1200px" c="cs-room" now />
          <ul className="nums">{d.stats.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Head h={d.flow.h} sub={d.flow.sub} />
          <div className="flow">
            <ol>
              {d.flow.steps.map((s, i) => (
                <li key={s.t} data-on={step === i || undefined}>
                  <button type="button" aria-pressed={step === i} onPointerEnter={() => { preloadImage(FLOW[i].desk); preloadImage(FLOW[i].mob); }} onClick={() => setStep(i)}>{s.t}</button>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
            <div className="duo">
              <div className="grid">{FLOW.map((s, i) => <Layer key={s.desk} on={step === i}><Shot src={s.desk} alt={d.flow.steps[i].t} url={HOST + s.path} onZoom={setZoom} /></Layer>)}</div>
              <div className="duo-m grid">{FLOW.map((s, i) => <Layer key={s.mob} on={step === i}><PhoneShot src={s.mob} alt={`${d.flow.steps[i].t}, mobile`} bar="dark" onZoom={setZoom} /></Layer>)}</div>
            </div>
          </div>
          <p className="fine">{d.flow.zoom}</p>
        </div>
      </section>

      <section className="sky">
        <div className="wrap">
          <Head h={d.admin.h} sub={d.admin.sub} />
          <ThemeTabs theme={theme} set={setTheme} light={d.admin.light} dark={d.admin.dark} warm={(t) => { preloadImage(ADMIN[t]); preloadImage(ADMIN_MOB[t]); }} />
          <div className="panel">
            <figure>
              <div className="grid">{THEMES.map((v) => <Layer key={v} on={theme === v}><Shot src={ADMIN[v]} alt={d.admin.desk} url={`${HOST}/admin/kalendar`} onZoom={setZoom} /></Layer>)}</div>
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
        <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <Head h={d.fine.h} sub={d.fine.sub} />
            <ul className="chk">{d.fine.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <Shot src="/portfolio/ff-kazne.webp" alt={d.fine.cap} url={`${HOST}/admin/kazne`} onZoom={setZoom} />
        </div>
      </section>

      <section className="sky">
        <div className="wrap">
          <Head h={d.mod.h} sub={d.mod.sub} />
          <div className="mods">
            {d.mod.groups.map((g) => (
              <div key={g.t}>
                <h3 className="h3">{g.t}</h3>
                <dl>{g.items.map((m) => <div key={m.t}><dt>{m.t}</dt><dd>{m.d}</dd></div>)}</dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Next h={d.next.h} p={d.next.p} a={{ l: d.next.a, href: "#zakazi" }} b={{ l: d.next.b, href: "/rjesenja/rent-a-car#paketi" }} />
      <Booking />
      <Lightbox zoom={zoom} onClose={() => setZoom(null)} closeLabel={d.close} />
    </main>
  );
}
