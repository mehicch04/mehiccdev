import type { ActivityType, Stage } from "./types";

export const STAGES: { key: Stage; label: string }[] = [
  { key: "novi", label: "Novi" },
  { key: "izdvojen", label: "Izdvojen" },
  { key: "kontaktiran", label: "Kontaktiran" },
  { key: "call", label: "Zakazan poziv" },
  { key: "ponuda", label: "Ponuda" },
  { key: "dobijen", label: "Dobijen" },
  { key: "odbio", label: "Odbio" },
];

export const stageLabel = (s: Stage) => STAGES.find((x) => x.key === s)?.label ?? s;

export type Niche = {
  key: string;
  label: string;
  query: string;
  bookingMatters: boolean;
  tourism: boolean;
  hidden?: boolean;
};

export const NICHES: Niche[] = [
  { key: "rent-a-car", label: "Rent a car", query: "rent a car", bookingMatters: true, tourism: true },
  { key: "klub", label: "Noćni klub", query: "noćni klub", bookingMatters: true, tourism: true },
  { key: "prevoz", label: "Prevoz i transport", query: "transport kamionski prevoz", bookingMatters: false, tourism: false },
  { key: "apartmani", label: "Apartmani i vikendice", query: "apartmani", bookingMatters: true, tourism: true },
  { key: "restoran", label: "Restoran", query: "restoran", bookingMatters: true, tourism: true },
  { key: "ostalo", label: "Ostalo", query: "", bookingMatters: false, tourism: false, hidden: true },
  { key: "auto-skola", label: "Auto škola", query: "auto škola", bookingMatters: false, tourism: false },
];

export const nicheByKey = (k: string) => NICHES.find((n) => n.key === k) ?? NICHES[0];

export const CITIES = [
  "Sarajevo",
  "Banja Luka",
  "Mostar",
  "Tuzla",
  "Zenica",
  "Bihać",
  "Brčko",
  "Bijeljina",
  "Trebinje",
  "Doboj",
  "Neum",
  "Livno",
  "Široki Brijeg",
  "Međugorje",
  "Konjic",
  "Travnik",
];

export const OUTCOMES: { type: ActivityType; label: string; key: string; stage?: Stage; followUpDays?: number }[] = [
  { type: "nije_se_javio", label: "Nije se javio", key: "1", followUpDays: 1 },
  { type: "zainteresovan", label: "Zainteresovan", key: "2", stage: "kontaktiran", followUpDays: 2 },
  { type: "zakazan_call", label: "Zakazan poziv", key: "3", stage: "call" },
  { type: "poslana_ponuda", label: "Poslana ponuda", key: "4", stage: "ponuda", followUpDays: 2 },
  { type: "nije_zainteresovan", label: "Nije zainteresovan", key: "5", stage: "odbio" },
];

export const ACTIVITY_LABEL: Record<ActivityType, string> = {
  nije_se_javio: "Nije se javio",
  zainteresovan: "Zainteresovan",
  nije_zainteresovan: "Nije zainteresovan",
  zakazan_call: "Zakazan poziv",
  poslana_ponuda: "Poslana ponuda",
  dobijen: "Posao dobijen",
  biljeska: "Bilješka",
  faza: "Promjena faze",
};

export const OFFER = {
  name: "Bakir",
  fullName: "Bakir Mehić",
  studio: "mehiccdev",
  city: "Mostar",
  phone: "+387 62 784 029",
  rentACarFrom: "1.290 KM",
  siteFrom: "690 KM",
  appFrom: "990 KM",
  hosting: "oko 40 KM mjesečno, plaćate direktno Vercelu",
  maintenance: "100 KM mjesečno, po želji",
};
