import type { Signals } from "./types";
import { isDemo } from "./google";
import { demoSignals } from "./demo";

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
