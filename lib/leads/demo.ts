import type { Place, Signals } from "./types";

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: string) {
  let x = hash(seed) || 1;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return ((x >>> 0) % 10000) / 10000;
  };
}

const NAMES: Record<string, string[]> = {
  "rent a car": ["Alfa Rent", "City Cars", "Avanti Rent", "Sky Rent", "Rent Express", "Atlas Cars", "Neretva Rent", "Adria Drive", "Star Rent", "Go Rent", "Prime Cars", "Euro Wheels", "Orbit Rent", "Panorama Cars", "Delta Rent", "Nova Rent", "Bosna Drive", "Kompas Rent", "Most Cars", "Una Rent", "Vrbas Cars", "Drina Rent", "Lux Wheels", "Smart Rent"],
  default: ["Studio Lux", "Centar Plus", "Galaxy", "Mozaik", "Panorama", "Orbit", "Atlas", "Delta", "Nova", "Prima", "Kompas", "Lotos"],
};
const FRANCHISES = ["Sixt", "Europcar", "Hertz"];

function demoHours(r: () => number) {
  const roll = r();
  if (roll < 0.15) return [{ open: { day: 0, hour: 0, minute: 0 } }];
  const close = roll < 0.55 ? 17 : 20;
  const days = roll < 0.8 ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5];
  return days.map((d) => ({
    open: { day: d, hour: d === 6 ? 9 : 8, minute: 0 },
    close: { day: d, hour: d === 6 ? 14 : close, minute: 0 },
  }));
}

export function demoPlaces(query: string, city: string): Place[] {
  const r = rng(query + city);
  const pool = [...(NAMES[query] ?? NAMES.default)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const count = Math.min(pool.length, 11 + Math.floor(r() * 5));
  const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
  const list = pool.slice(0, count).map((n) => n);
  if (query === "rent a car") list.push(`${FRANCHISES[Math.floor(r() * FRANCHISES.length)]} ${city}`);
  return list.map((name, i) => {
    const siteRoll = r();
    const franchise = FRANCHISES.some((f) => name.startsWith(f));
    const website = franchise ? `https://www.${slug(name.split(" ")[0])}.ba` : siteRoll < 0.28 ? null : siteRoll < 0.4 ? `https://facebook.com/${slug(name)}` : `https://${slug(name)}.ba`;
    const reviews = franchise ? 300 + Math.floor(r() * 600) : Math.floor(Math.pow(r(), 1.6) * 420);
    return {
      placeId: `demo_${slug(city)}_${slug(name)}_${i}`,
      name,
      address: `${["Titova", "Mostarska", "Kralja Tvrtka", "Zmaja od Bosne", "Aerodromska", "Bulevar"][i % 6]} ${10 + i * 3}, ${city}`,
      city,
      phone: r() < 0.92 ? `06${Math.floor(r() * 3) + 1} ${100 + Math.floor(r() * 899)} ${100 + Math.floor(r() * 899)}` : null,
      website,
      mapsUrl: `https://www.google.com/maps/search/${encodeURIComponent(name + " " + city)}`,
      rating: reviews > 3 ? Math.round((3.9 + r() * 1.1) * 10) / 10 : null,
      reviews,
      lastReview: reviews ? new Date(Date.now() - Math.floor(Math.pow(rng(name + city + "r")(), 2.4) * 1500 + 1) * 86400000).toISOString() : null,
      open: true,
      hours: demoHours(r),
    };
  });
}

export function demoSignals(website: string | null, seed: string): Signals {
  const r = rng(seed + (website ?? ""));
  if (!website)
    return { hasWebsite: false, socialOnly: false, reachable: false, https: false, mobileReady: false, onlineBooking: false, languages: [], copyrightYear: null, builder: null, loadMs: null, speedScore: null };
  if (/facebook|instagram/.test(website))
    return { hasWebsite: true, socialOnly: true, reachable: false, https: true, mobileReady: false, onlineBooking: false, languages: [], copyrightYear: null, builder: null, loadMs: null, speedScore: null };
  const reachable = r() > 0.08;
  const speed = Math.floor(18 + r() * 78);
  return {
    hasWebsite: true,
    socialOnly: false,
    reachable,
    https: r() > 0.25,
    mobileReady: r() > 0.3,
    onlineBooking: r() > 0.62,
    languages: r() > 0.45 ? ["bs", "en"] : ["bs"],
    copyrightYear: r() > 0.5 ? 2016 + Math.floor(r() * 10) : null,
    builder: ["WordPress", "Wix", null, "WordPress", null][Math.floor(r() * 5)],
    loadMs: Math.floor(700 + r() * 4200),
    speedScore: reachable ? speed : null,
  };
}
