import { ROOMS, type Room } from "@/components/home/rooms";

type L = "bs" | "en";
export type Project = {
  id: string; live: boolean; room: Room; shape: "wide" | "split" | "stage" | "map"; alt: Record<L, string>;
  name: Record<L, string>; kind: Record<L, string>; desc: Record<L, string>; got: Record<L, string[]>;
  does?: Record<L, [string, string][]>; note?: Record<L, string>;
  site?: string; page?: string; url?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "fast-furious", live: true, room: ROOMS.ff, shape: "wide", page: "/fast-furious", site: "https://ff-rentacar.com", url: "ff-rentacar.com",
    alt: { bs: "Kalendar flote na monitoru i izbor vozila na telefonu", en: "Fleet calendar on a monitor and car selection on a phone" },
    name: { bs: "Fast & Furious", en: "Fast & Furious" },
    kind: { bs: "Rent a car sistem", en: "Car rental system" },
    desc: {
      bs: "Rent a car kod aerodroma Banja Luka, s 35 automobila i ocjenom 5,0 na 325 Google recenzija. Gost šalje upit na tri jezika, a vlasnik cijelu flotu vodi iz jednog kalendara.",
      en: "A car rental at Banja Luka airport with 35 cars and a 5.0 rating from 325 Google reviews. Guests send requests in three languages, and the owner runs the whole fleet from one calendar.",
    },
    got: {
      bs: ["Kalendar cijele flote", "Ugovor jednim klikom", "Pretraga kazni po vozaču", "Nalozi za radnike", "Parking i transferi", "3 jezika, cijene u KM i EUR"],
      en: ["Calendar of the whole fleet", "Contract in one click", "Fine lookup by driver", "Staff accounts", "Parking and transfers", "3 languages, prices in BAM and EUR"],
    },
  },
  {
    id: "maximum", live: true, room: ROOMS.mx, shape: "split", page: "/maximum", site: "https://maximum-rent.vercel.app", url: "maximum-rent.vercel.app",
    alt: { bs: "Naslovna stranica Maximuma na laptopu", en: "Maximum home page on a laptop" },
    name: { bs: "Maximum Rent a Car", en: "Maximum Rent a Car" },
    kind: { bs: "Rent a car sistem", en: "Car rental system" },
    desc: {
      bs: "Stari sajt se na telefonu otvarao 21,6 sekundi, novi se otvara za 3,2. Gost bira auto i datume, sistem ne dozvoljava dupli termin, a vlasnik rezervaciju potvrdi iz svog panela.",
      en: "The old site took 21.6 seconds to open on a phone, the new one takes 3.2. Guests pick a car and dates, the system never allows a double booking, and the owner confirms it from the panel.",
    },
    got: {
      bs: ["Online rezervacije", "Panel za vlasnika", "Automatski ugovori", "Preuzimanje i povrat vozila", "4 jezika: HR, EN, DE i ES", "Google ocjena brzine 100"],
      en: ["Online bookings", "Owner's panel", "Automatic contracts", "Vehicle pickup and return", "4 languages: HR, EN, DE and ES", "Google speed score of 100"],
    },
  },
  {
    id: "adnan-gosto", live: true, room: ROOMS.go, shape: "wide", site: "https://adnangosto.com", url: "adnangosto.com",
    alt: { bs: "Naslovna stranica na laptopu i panel na telefonu", en: "Home page on a laptop and the panel on a phone" },
    name: { bs: "Adnan Gosto", en: "Adnan Gosto" },
    kind: { bs: "Web aplikacija za trenera", en: "Web app for a coach" },
    desc: {
      bs: "Adnan je IFBB Pro trener čiji su takmičari osvojili Arnold Classic. Posjetilac izabere cilj, sajt mu predloži paket, a prijava kroz upitnik od šest koraka stiže Adnanu u panel.",
      en: "Adnan is an IFBB Pro coach whose athletes have won the Arnold Classic. Visitors pick a goal, the site suggests a plan, and a six step questionnaire lands in Adnan's panel.",
    },
    got: {
      bs: ["Paket predložen prema cilju", "Prijava u šest koraka", "Panel za cijeli sajt", "Galerija klijenata i rezultata", "Javni cjenovnik", "Automatski emailovi"],
      en: ["Plan suggested by goal", "Six step application", "Panel for the whole site", "Gallery of clients and results", "Public price list", "Automatic emails"],
    },
  },
  {
    id: "roobet", live: true, room: ROOMS.rbw, shape: "stage", site: "https://roobet.com/", url: "roobet.com",
    alt: { bs: "Roobet na laptopu i telefonu, na stolu za rulet", en: "Roobet on a laptop and a phone, on a roulette table" },
    name: { bs: "Roobet Rewards", en: "Roobet Rewards" },
    kind: { bs: "Dizajn za online casino", en: "Design for an online casino" },
    desc: {
      bs: "Dizajn programa nagrada za online casino s\u00a0kojim sarađuju UFC i\u00a0Chelsea. Igrač odmah vidi svoj nivo, koliko mu fali do sljedećeg i\u00a0koje nagrade može preuzeti.",
      en: "Rewards program design for the online casino that partners with UFC and Chelsea. Players see their level, how far the next one is and which rewards they can claim.",
    },
    got: {
      bs: ["Nivoi i nagrade", "Prikaz napretka", "Verzija za računar i telefon"],
      en: ["Levels and rewards", "Progress display", "Desktop and phone versions"],
    },
  },
  {
    id: "oxybaric", live: false, room: ROOMS.oxw, shape: "split",
    alt: { bs: "Hiperbarična komora u centru i sajt OxyBarica na laptopu", en: "A hyperbaric chamber at the center and the OxyBaric website on a laptop" },
    name: { bs: "OxyBaric Mostar", en: "OxyBaric Mostar" },
    kind: { bs: "Sajt centra za oporavak", en: "Website of a recovery center" },
    desc: {
      bs: "Centar za oporavak i rehabilitaciju s\u00a0hiperbaričnom komorom. Pacijent na sajtu pročita kako teče tretman i pošalje upit za termin.",
      en: "A recovery and rehabilitation center with a hyperbaric chamber. Patients read how a treatment works and send a request for an appointment.",
    },
    does: {
      bs: [["Hiperbarična komora", "Udisanje kiseonika pod povišenim pritiskom."], ["Normatec", "Kompresija za umorne noge."], ["Masaže", "Prilagođene svakom pacijentu."]],
      en: [["Hyperbaric chamber", "Breathing oxygen under increased pressure."], ["Normatec", "Compression for tired legs."], ["Massage", "Adapted to each patient."]],
    },
    got: {
      bs: ["Stranice tretmana", "Upit za termin", "Podešen za Google pretragu"],
      en: ["Treatment pages", "Appointment requests", "Set up for Google search"],
    },
  },
  {
    id: "nekretnine", live: false, room: ROOMS.ne, shape: "map", page: "/flagship",
    alt: { bs: "Reljefna maketa Balkana s gradovima, a ispred nje platforma na laptopu i telefonu", en: "A relief model of the Balkans with cities, and the platform on a laptop and a phone in front of it" },
    name: { bs: "Platforma za nekretnine", en: "Real estate platform" },
    kind: { bs: "Naš proizvod", en: "Our own product" },
    desc: {
      bs: "Ovo gradimo za sebe: jedna platforma za nekretnine iz BiH, Srbije, Hrvatske i\u00a0Crne Gore. Počinjemo s\u00a0rezervacijom vikendica u\u00a0Mostaru, a\u00a0zatim dodajemo prodaju i\u00a0najam. Izlazi u\u00a0oktobru 2027.",
      en: "We are building this one for ourselves: a single platform for property in Bosnia and Herzegovina, Serbia, Croatia and Montenegro. It starts with cottage bookings in Mostar, then adds sales and rentals. It launches in October 2027.",
    },
    got: {
      bs: ["Opis oglasa uz pomoć AI-a", "Prenos postojećih oglasa", "Kreditni kalkulator"],
      en: ["AI help with listing texts", "Moving existing listings", "Loan calculator"],
    },
    note: { bs: "Prikaz dizajna. Oglasi i cijene na slici su primjer.", en: "Design preview. The listings and prices in the picture are examples." },
  },
];
