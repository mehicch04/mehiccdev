export const TZ = "Europe/Sarajevo";
const DAYS = ["ned", "pon", "uto", "sri", "čet", "pet", "sub"];
const DAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
type L = "bs" | "en";
const dani = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? "dan" : "dana");

const partsFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  weekday: "short",
  hourCycle: "h23",
});
const WD: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export type Parts = { y: number; m: number; d: number; h: number; mi: number; wd: number };

export function parts(t: Date | string | number = new Date()): Parts {
  const o: Record<string, string> = {};
  for (const p of partsFmt.formatToParts(new Date(t))) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, wd: WD[o.weekday] };
}

const dayNum = (p: Parts) => Math.floor(Date.UTC(p.y, p.m - 1, p.d) / 86400000);
const pad = (n: number) => String(n).padStart(2, "0");
const hm = (p: Parts) => `${pad(p.h)}:${pad(p.mi)}`;

export function zoned(y: number, m: number, d: number, h = 0, mi = 0): Date {
  const guess = Date.UTC(y, m - 1, d, h, mi);
  const p = parts(guess);
  const offset = Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi) - guess;
  return new Date(guess - offset);
}

export function atDays(days: number, hour = 10, minute = 0): Date {
  const n = parts();
  const base = new Date(Date.UTC(n.y, n.m - 1, n.d + days));
  return zoned(base.getUTCFullYear(), base.getUTCMonth() + 1, base.getUTCDate(), hour, minute);
}

export function toLocalInput(t: Date | string | null): string {
  if (!t) return "";
  const p = parts(t);
  return `${p.y}-${pad(p.m)}-${pad(p.d)}T${hm(p)}`;
}

export function fromLocalInput(v: string): string | null {
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return null;
  return zoned(+m[1], +m[2], +m[3], +m[4], +m[5]).toISOString();
}

export function daysFromToday(iso: string) {
  return dayNum(parts(iso)) - dayNum(parts());
}

export function fmtWhen(iso: string | null, lang: L = "bs") {
  if (!iso) return "";
  const p = parts(iso);
  const diff = daysFromToday(iso);
  const en = lang === "en";
  if (diff === 0) return `${en ? "today" : "danas"} ${hm(p)}`;
  if (diff === 1) return `${en ? "tomorrow" : "sutra"} ${hm(p)}`;
  if (diff === -1) return `${en ? "yesterday" : "jučer"} ${hm(p)}`;
  if (diff < -1) return en ? `${-diff} days overdue` : `kasni ${-diff} ${dani(-diff)}`;
  if (diff < 7) return `${en ? DAYS_EN[p.wd] : DAYS[p.wd]} ${hm(p)}`;
  return en ? `${MON_EN[p.m - 1]} ${p.d}` : `${p.d}. ${p.m}.`;
}

export function fmtAgo(iso: string, lang: L = "bs") {
  const p = parts(iso);
  const diff = -daysFromToday(iso);
  const en = lang === "en";
  if (diff === 0) return `${en ? "today" : "danas"} ${hm(p)}`;
  if (diff === 1) return `${en ? "yesterday" : "jučer"} ${hm(p)}`;
  return en ? `${MON_EN[p.m - 1]} ${p.d}, ${hm(p)}` : `${p.d}. ${p.m}. ${hm(p)}`;
}

const pl = (n: number, f: [string, string, string]) => {
  const a = n % 100, b = n % 10;
  return b === 1 && a !== 11 ? f[0] : b >= 2 && b <= 4 && (a < 12 || a > 14) ? f[1] : f[2];
};
const AGE_BS: Record<string, [string, string, string]> = { d: ["dan", "dana", "dana"], w: ["sedmicu", "sedmice", "sedmica"], m: ["mjesec", "mjeseca", "mjeseci"], y: ["godinu", "godine", "godina"] };
const AGE_SHORT_BS: Record<string, string> = { d: "dana", w: "sed.", m: "mj.", y: "god." };
const AGE_EN: Record<string, [string, string]> = { d: ["day", "days"], w: ["week", "weeks"], m: ["month", "months"], y: ["year", "years"] };
const AGE_SHORT_EN: Record<string, string> = { d: "d", w: "w", m: "mo", y: "y" };

export function ageDays(iso: string) {
  return Math.max(0, -daysFromToday(iso));
}

export function fmtAge(iso: string, lang: L = "bs", short = false) {
  const d = ageDays(iso);
  const en = lang === "en";
  if (d === 0) return en ? "today" : "danas";
  if (d === 1) return en ? "yesterday" : "jučer";
  const [n, u] = d < 14 ? [d, "d"] : d < 60 ? [Math.round(d / 7), "w"] : d < 548 ? [Math.round(d / 30.44), "m"] : [Math.round(d / 365.25), "y"];
  if (en) return short ? `${n}${AGE_SHORT_EN[u]} ago` : `${n} ${AGE_EN[u][n === 1 ? 0 : 1]} ago`;
  return `prije ${n} ${short ? AGE_SHORT_BS[u] : pl(n, AGE_BS[u])}`;
}

export function fmtDay(iso: string, lang: L = "bs") {
  const p = parts(iso);
  return lang === "en" ? `${MON_EN[p.m - 1]} ${p.d}, ${p.y}` : `${p.d}. ${p.m}. ${p.y}.`;
}

export const isDue = (iso: string | null) => !!iso && daysFromToday(iso) <= 0;
export const isLate = (iso: string | null) => !!iso && daysFromToday(iso) < 0;

export function fmtDuration(ms: number) {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${pad(s % 60)}`;
}

export type Period = { open: { day: number; hour: number; minute: number }; close?: { day: number; hour: number; minute: number } };

export function openStatus(periods: Period[] | null | undefined, now: Date | number = Date.now()): { open: boolean; label: string } | null {
  if (!periods || !periods.length) return null;
  if (periods.length === 1 && !periods[0].close) return { open: true, label: "Otvoreno 24 sata" };
  const p = parts(now);
  const WEEK = 7 * 1440;
  const cur = p.wd * 1440 + p.h * 60 + p.mi;
  const toMin = (x: { day: number; hour: number; minute: number }) => x.day * 1440 + x.hour * 60 + x.minute;
  const t = (x: { hour: number; minute: number }) => `${pad(x.hour)}:${pad(x.minute)}`;
  for (const per of periods) {
    if (!per.close) continue;
    const o = toMin(per.open);
    let c = toMin(per.close);
    if (c <= o) c += WEEK;
    const n = cur < o ? cur + WEEK : cur;
    if (n >= o && n < c) return { open: true, label: `Otvoreno do ${t(per.close)}` };
  }
  let best: { per: Period; wait: number } | null = null;
  for (const per of periods) {
    let wait = toMin(per.open) - cur;
    if (wait <= 0) wait += WEEK;
    if (!best || wait < best.wait) best = { per, wait };
  }
  if (!best) return { open: false, label: "Zatvoreno" };
  const dayDiff = (best.per.open.day - p.wd + 7) % 7;
  const when = dayDiff === 0 ? "" : dayDiff === 1 ? "sutra " : `${DAYS[best.per.open.day]} `;
  return { open: false, label: `Zatvoreno, otvara ${when}u ${t(best.per.open)}` };
}

export function intlPhone(phone: string | null) {
  if (!phone) return null;
  let p = phone.replace(/[^\d+]/g, "");
  if (p.startsWith("00")) p = "+" + p.slice(2);
  if (p.startsWith("0")) p = "+387" + p.slice(1);
  if (!p.startsWith("+")) p = "+387" + p;
  return p;
}

export function waLink(phone: string | null, text?: string) {
  const p = intlPhone(phone);
  if (!p) return null;
  return `https://wa.me/${p.replace("+", "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const km = (n: number) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} KM`;
