import type { Place, Reason, ScoredPlace, Signals } from "./types";
import { nicheByKey } from "./config";

const FRANCHISE = /\b(sixt|europcar|hertz|avis|budget|enterprise|alamo|thrifty|green motion|keddy|interrent|goldcar|firefly)\b/i;

const rec = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? "recenzija" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "recenzije" : "recenzija");

export const shownReasons = (r: Reason[]) => r.filter((x) => x.points > 0 || x.key === "franchise" || x.key === "no-phone" || x.key === "stale");

export function scorePlace(place: Place, signals: Signals, nicheKey: string): ScoredPlace {
  const niche = nicheByKey(nicheKey);
  const r: Reason[] = [];
  const add = (key: string, label: string, points: number, tone: Reason["tone"]) => r.push({ key, label, points, tone });
  const year = new Date().getFullYear();

  if (!signals.hasWebsite) add("no-site", "Nema sajta", 50, "hot");
  else if (signals.socialOnly) add("social-only", "Samo Facebook ili Instagram", 45, "hot");
  else if (!signals.reachable) add("broken", "Sajt ne radi", 38, "hot");
  else {
    if (niche.bookingMatters && !signals.onlineBooking) add("no-booking", "Nema online rezervacije", 18, "hot");
    if (!signals.mobileReady) add("not-mobile", "Nije prilagođen mobitelu", 15, "warm");
    if (signals.speedScore !== null && signals.speedScore < 50) add("slow", `Spor na mobitelu, ${signals.speedScore}/100`, 14, "warm");
    else if (signals.speedScore !== null && signals.speedScore < 70) add("slowish", `Prosječna brzina, ${signals.speedScore}/100`, 6, "info");
    else if (signals.speedScore === null && signals.loadMs !== null && signals.loadMs > 3500)
      add("slow-load", `Sporo se otvara, ${(signals.loadMs / 1000).toFixed(1)} s`, 10, "warm");
    if (!signals.https) add("no-https", "Nema HTTPS zaštite", 10, "warm");
    if (niche.tourism && !signals.languages.some((l) => l === "en")) add("no-en", "Nema engleske verzije", 8, "warm");
    if (signals.copyrightYear !== null && signals.copyrightYear <= year - 3) add("old", `Zadnji put ažuriran ${signals.copyrightYear}.`, 7, "info");
    if (signals.siteFound) add("unlinked", "Sajt nije povezan na Googleu", 12, "warm");
    if (signals.builder === "Wix") add("wix", "Pravljen na Wixu", 4, "info");
  }

  if (place.reviews >= 100) add("big", `${place.reviews} ${rec(place.reviews)}, jaka firma`, 12, "info");
  else if (place.reviews >= 30) add("mid", `${place.reviews} ${rec(place.reviews)}`, 5, "info");
  if (place.rating !== null && place.rating >= 4.5 && place.reviews >= 10) add("rated", `Ocjena ${place.rating.toFixed(1)}`, 3, "info");
  if (place.lastReview && place.reviews > 0) {
    const days = (Date.now() - Date.parse(place.lastReview)) / 86400000;
    if (days <= 90) add("active", "Nove recenzije", 4, "info");
    else if (days > 730) add("stale", `Bez novih recenzija od ${new Date(place.lastReview).getFullYear()}.`, -6, "info");
  }
  if (!place.phone) add("no-phone", "Nema broja na Googleu", -25, "info");
  if (FRANCHISE.test(place.name)) add("franchise", "Međunarodna franšiza, sajt rade centralno", -80, "info");

  const raw = r.reduce((a, x) => a + x.points, 0);
  const score = Math.max(0, Math.min(100, raw));
  r.sort((a, b) => (a.key === "franchise" ? -1 : b.key === "franchise" ? 1 : b.points - a.points));
  return { ...place, niche: niche.key, signals, score, reasons: r };
}

export function scoreTone(score: number) {
  if (score >= 55) return "hot" as const;
  if (score >= 35) return "warm" as const;
  return "cold" as const;
}
