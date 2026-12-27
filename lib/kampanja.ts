import { sarajevoToUtc } from "./calendar";

export type Kind = "web" | "app" | "rc";
export type Look = "vatromet" | "noc" | "dan";
export type Lang = "bs" | "en";
export type Kampanja = {
  on: boolean;
  look: Look;
  from: string;
  to: string;
  title: Record<Lang, string>;
  label: Record<Lang, string>;
  prices: Partial<Record<Kind, number>>;
};
export type Active = Omit<Kampanja, "on"> & { days: number };

export const KINDS: Kind[] = ["web", "app", "rc"];
export const LOOKS: Look[] = ["vatromet", "noc", "dan"];
export const FULL: Record<Kind, number> = { web: 1290, app: 2290, rc: 2490 };

export const DEFAULT: Kampanja = {
  on: true,
  look: "vatromet",
  from: "2026-12-27",
  to: "2027-01-31",
  title: { bs: "Novogodišnje cijene", en: "New Year prices" },
  label: { bs: "Novogodišnja cijena", en: "New Year price" },
  prices: { web: 990, app: 1790, rc: 2190 },
};

const DAY = 86400000;
const next = (d: string) => new Date(Date.parse(`${d}T12:00:00Z`) + DAY).toISOString().slice(0, 10);
export const startOf = (d: string) => sarajevoToUtc(d, "00:00").getTime();
export const endOf = (d: string) => startOf(next(d));

export function activate(k: Kampanja, now: number): Active | null {
  if (!k.on || now < startOf(k.from) || now >= endOf(k.to)) return null;
  const { on: _, ...rest } = k;
  return { ...rest, days: Math.ceil((endOf(k.to) - now) / DAY) - 1 };
}

const MONTHS: Record<Lang, string[]> = {
  bs: ["januara", "februara", "marta", "aprila", "maja", "juna", "jula", "augusta", "septembra", "oktobra", "novembra", "decembra"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

export function dayLabel(d: string, l: Lang) {
  const [, m, n] = d.split("-").map(Number);
  return l === "bs" ? `${n}. ${MONTHS.bs[m - 1]}` : `${n} ${MONTHS.en[m - 1]}`;
}

export function leftLabel(days: number, l: Lang) {
  if (days < 1) return l === "bs" ? "danas je zadnji dan" : "last day today";
  const one = days % 10 === 1 && days % 100 !== 11;
  return l === "bs" ? `još ${days} ${one ? "dan" : "dana"}` : `${days} days left`;
}

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const isDay = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T12:00:00Z`)) && new Date(`${v}T12:00:00Z`).toISOString().slice(0, 10) === v;

export function clean(raw: unknown): { value: Kampanja } | { error: string } {
  const r = (raw ?? {}) as Partial<Kampanja>;
  if (!isDay(r.from) || !isDay(r.to)) return { error: "date" };
  if (r.to < r.from) return { error: "order" };
  if (!LOOKS.includes(r.look as Look)) return { error: "look" };
  const title = { bs: text(r.title?.bs, 34), en: text(r.title?.en, 34) };
  const label = { bs: text(r.label?.bs, 26), en: text(r.label?.en, 26) };
  if (!title.bs || !title.en || !label.bs || !label.en) return { error: "text" };
  const prices: Kampanja["prices"] = {};
  for (const k of KINDS) {
    const v = r.prices?.[k];
    if (v === undefined || v === null) continue;
    if (!Number.isInteger(v) || v < 100 || v >= FULL[k]) return { error: `price_${k}` };
    prices[k] = v;
  }
  if (!Object.keys(prices).length) return { error: "prices" };
  return { value: { on: !!r.on, look: r.look as Look, from: r.from, to: r.to, title, label, prices } };
}
