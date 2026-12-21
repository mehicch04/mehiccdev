import type { Place, Signals } from "./types";
import { isDemo } from "./google";
import { demoSignals } from "./demo";
import { CITIES } from "./config";

const SOCIAL = /(^|\.)(facebook\.com|fb\.com|instagram\.com|linktr\.ee|business\.site|tiktok\.com)$/i;

export const emptySignals = (): Signals => ({
  hasWebsite: false,
  socialOnly: false,
  reachable: false,
  https: false,
  mobileReady: false,
  onlineBooking: false,
  languages: [],
  copyrightYear: null,
  builder: null,
  loadMs: null,
  speedScore: null,
});

const BLOCKED = new Set([401, 403, 405, 406, 429, 503]);
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "bs,hr;q=0.9,en;q=0.8",
};

async function load(url: URL): Promise<Response> {
  const once = (u: URL, ms: number) => fetch(u, { redirect: "follow", signal: AbortSignal.timeout(ms), headers: HEADERS, cache: "no-store" });
  try {
    return await once(url, 10000);
  } catch {
    const alt = new URL(url.href);
    alt.protocol = url.protocol === "https:" ? "http:" : "https:";
    return await once(alt, 12000);
  }
}

function safeUrl(raw: string): URL | null {
  try {
    const u = new URL(raw);
    if (!/^https?:$/.test(u.protocol)) return null;
    if (/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[)/i.test(u.hostname)) return null;
    return u;
  } catch {
    return null;
  }
}

export async function analyzeWebsite(website: string | null, seed = ""): Promise<Signals> {
  if (isDemo()) return demoSignals(website, seed);

  const s = emptySignals();
  if (!website) return s;
  const url = safeUrl(website);
  if (!url) return s;

  s.hasWebsite = true;
  if (SOCIAL.test(url.hostname)) {
    s.socialOnly = true;
    return s;
  }

  const started = Date.now();
  try {
    const res = await load(url);
    s.loadMs = Date.now() - started;
    s.https = new URL(res.url || url.href).protocol === "https:";
    if (res.url && SOCIAL.test(new URL(res.url).hostname)) s.socialOnly = true;
    if (BLOCKED.has(res.status)) {
      s.reachable = true;
      s.mobileReady = true;
      s.onlineBooking = true;
      s.languages = ["en"];
      return s;
    }
    s.reachable = res.ok;
    if (!res.ok) return s;

    const html = (await res.text()).slice(0, 600_000);
    const lower = html.toLowerCase();

    s.mobileReady = /<meta[^>]+name=["']?viewport/i.test(html);
    s.onlineBooking =
      /type=["']?date/i.test(html) ||
      /(rezervi[sš]|rezervacij|book now|booking-form|reserve now|online rezerv|pošalji upit|send inquiry)/i.test(html);

    const langs = new Set<string>();
    for (const m of Array.from(html.matchAll(/hreflang=["']?([a-z]{2})/gi))) langs.add(m[1].toLowerCase());
    const htmlLang = html.match(/<html[^>]+lang=["']?([a-z]{2})/i)?.[1];
    if (htmlLang) langs.add(htmlLang.toLowerCase());
    if (/href=["'][^"']*\/(en)(\/|["'])|[?&]lang=en|>\s*english\s*</i.test(html)) langs.add("en");
    if (/href=["'][^"']*\/(de)(\/|["'])|[?&]lang=de|>\s*deutsch\s*</i.test(html)) langs.add("de");
    s.languages = Array.from(langs);
    Object.assign(s, extractExtras(html));

    const years = Array.from(lower.matchAll(/(?:©|&copy;|copyright)[^0-9]{0,20}(?:(?:19|20)\d{2}\s*[-–]\s*)?((?:19|20)\d{2})/g))
      .map((m) => Number(m[1]))
      .filter((y) => y > 1995 && y <= new Date().getFullYear());
    s.copyrightYear = years.length ? Math.max(...years) : null;

    s.builder = /wixstatic|wix\.com/.test(lower)
      ? "Wix"
      : /wp-content|wordpress/.test(lower)
        ? "WordPress"
        : /joomla/.test(lower)
          ? "Joomla"
          : /squarespace/.test(lower)
            ? "Squarespace"
            : /\/_next\//.test(lower)
              ? "Next.js"
              : null;
  } catch {
    s.loadMs = Date.now() - started;
    s.reachable = false;
  }
  return s;
}

export async function pageSpeed(website: string): Promise<number | null> {
  if (isDemo()) return null;
  const url = safeUrl(website);
  if (!url) return null;
  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", url.toString());
  api.searchParams.set("strategy", "mobile");
  api.searchParams.set("category", "performance");
  if (process.env.GOOGLE_MAPS_API_KEY) api.searchParams.set("key", process.env.GOOGLE_MAPS_API_KEY);
  try {
    const res = await fetch(api, { signal: AbortSignal.timeout(45000), cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { lighthouseResult?: { categories?: { performance?: { score?: number } } } };
    const v = data.lighthouseResult?.categories?.performance?.score;
    return typeof v === "number" ? Math.round(v * 100) : null;
  } catch {
    return null;
  }
}

export async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T, i: number) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return out;
}

const SKIP_MAIL = /(example|sentry|wixpress|domain|email|yourname|ime|test)\.|\.(png|jpe?g|webp|svg|gif)$/i;

export function extractExtras(html: string): { email: string | null; fleetGuess: number | null } {
  const mails = Array.from(html.matchAll(/(?:mailto:)?([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/gi))
    .map((m) => m[1].toLowerCase())
    .filter((m) => !SKIP_MAIL.test(m));
  const email = mails.find((m) => /^(info|kontakt|contact|office|rent|booking|rezervacij)/.test(m)) ?? mails[0] ?? null;
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  let fleetGuess: number | null = null;
  const m =
    text.match(/(?:preko|više od|vise od|over|flot[ua] od|vozni park od)\s*(\d{1,3})\s*\+?\s*(?:vozila|automobila|auta|cars|vehicles)/i) ??
    text.match(/\b(\d{1,3})\s*\+?\s*(?:vozila|automobila|auta|cars|vehicles)\s*(?:u ponudi|u voznom parku|in (?:our )?fleet|na raspolaganju)/i);
  if (m) {
    const n = Number(m[1]);
    if (n >= 3 && n <= 500) fleetGuess = n;
  }
  return { email, fleetGuess };
}

const LEGAL = /\b(d\.?\s?o\.?\s?o\.?|doo|s\.?p\.?|obrt|szr|agencija|agency)\b/gi;
const GENERIC = new Set(["rent", "a", "car", "rentacar", "cars", "auto", "iznajmljivanje", "vozila", "automobila", "rental", "aerodrom", "airport", "the", "i", "and", "na", "za", "pro"]);
const ascii = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "dj").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
const digits = (s: string) => s.replace(/\D/g, "");

export function siteCandidates(p: Pick<Place, "name" | "city">): string[] {
  const city = new Set([...ascii(p.city).split(" "), ...CITIES.flatMap((c) => ascii(c).split(" "))]);
  const all = ascii(p.name.replace(LEGAL, " ")).split(" ").filter(Boolean);
  const core = all.filter((w) => !GENERIC.has(w) && !city.has(w) && w.length >= 3);
  const out = new Set<string>();
  const add = (slug: string) => {
    if (slug.length < 4 || slug.length > 40) return;
    for (const tld of ["ba", "com"]) out.add(`https://${slug}.${tld}`);
  };
  if (core.length) {
    const c0 = core[0];
    const joined = core.slice(0, 2).join("");
    add(c0);
    add(`${c0}rent`);
    add(`${c0}rentacar`);
    add(`rentacar${c0}`);
    if (joined !== c0) add(joined);
    add(`${c0}cars`);
    add(`${c0}-rent`);
  }
  add(all.join(""));
  return Array.from(out).slice(0, 16);
}

export async function findWebsite(p: Pick<Place, "name" | "city" | "phone">): Promise<string | null> {
  if (isDemo()) return null;
  const cands = siteCandidates(p);
  if (!cands.length) return null;
  const phone = p.phone ? digits(p.phone).slice(-6) : "";
  const core = ascii(p.name.replace(LEGAL, " ")).split(" ").filter((w) => !GENERIC.has(w) && w.length >= 4);
  const hits = await mapLimit(cands, 7, async (u) => {
    try {
      const res = await fetch(u, { redirect: "follow", signal: AbortSignal.timeout(5000), headers: HEADERS, cache: "no-store" });
      if (!res.ok) return null;
      const html = (await res.text()).slice(0, 400_000);
      const flat = digits(html);
      const lower = ascii(html.slice(0, 200_000));
      const title = ascii(html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? "");
      const phoneHit = phone.length === 6 && flat.includes(phone);
      const nameHit = core.length > 0 && core.every((w) => title.includes(w) || lower.includes(w));
      const rentHit = /rent|najam|iznajmlj|vozil|automobil/.test(lower);
      if (phoneHit || (nameHit && rentHit && core.some((w) => title.includes(w)))) return { url: res.url || u, strong: phoneHit };
      return null;
    } catch {
      return null;
    }
  });
  const ok = hits.filter(Boolean) as { url: string; strong: boolean }[];
  return (ok.find((h) => h.strong) ?? ok[0])?.url ?? null;
}
