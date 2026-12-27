import type { Place } from "./types";
import type { Period } from "./format";
import { demoPlaces } from "./demo";

const FIELDS = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.addressComponents",
  "places.nationalPhoneNumber",
  "places.internationalPhoneNumber",
  "places.websiteUri",
  "places.googleMapsUri",
  "places.rating",
  "places.userRatingCount",
  "places.businessStatus",
  "places.regularOpeningHours",
  "places.reviews",
  "nextPageToken",
].join(",");

type ApiPlace = {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  addressComponents?: { longText: string; types: string[] }[];
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  websiteUri?: string;
  googleMapsUri?: string;
  rating?: number;
  userRatingCount?: number;
  businessStatus?: string;
  regularOpeningHours?: { periods?: Period[] };
  reviews?: { publishTime?: string }[];
};

export const isDemo = () => process.env.DEMO_MODE === "1" || (!process.env.GOOGLE_MAPS_API_KEY && process.env.NODE_ENV !== "production");

export async function searchPlaces(query: string, city: string, maxPages = 3): Promise<Place[]> {
  if (isDemo()) return demoPlaces(query, city);

  if (!process.env.GOOGLE_MAPS_API_KEY) throw new Error("Google ključ nije podešen. Dodaj GOOGLE_MAPS_API_KEY na Vercelu.");
  const out: Place[] = [];
  let pageToken: string | undefined;
  for (let page = 0; page < maxPages; page++) {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": process.env.GOOGLE_MAPS_API_KEY!,
        "X-Goog-FieldMask": FIELDS,
      },
      body: JSON.stringify({
        textQuery: `${query} ${city}`,
        languageCode: "bs",
        regionCode: "BA",
        pageSize: 20,
        ...(pageToken ? { pageToken } : {}),
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Google Places ${res.status}: ${text.slice(0, 300)}`);
    }
    const data = (await res.json()) as { places?: ApiPlace[]; nextPageToken?: string };
    for (const p of data.places ?? []) out.push(toPlace(p, city));
    pageToken = data.nextPageToken;
    if (!pageToken) break;
  }
  return out;
}

const fixPoint = (x?: Partial<Period["open"]>) => ({ day: x?.day ?? 0, hour: x?.hour ?? 0, minute: x?.minute ?? 0 });
const fixPeriod = (x: Period): Period => (x.close ? { open: fixPoint(x.open), close: fixPoint(x.close) } : { open: fixPoint(x.open) });

function newest(list?: { publishTime?: string }[]) {
  const t = (list ?? []).map((r) => Date.parse(r.publishTime ?? "")).filter((x) => Number.isFinite(x));
  return t.length ? new Date(Math.max(...t)).toISOString() : null;
}

function toPlace(p: ApiPlace, fallbackCity: string): Place {
  const locality =
    p.addressComponents?.find((c) => c.types?.includes("locality"))?.longText ??
    p.addressComponents?.find((c) => c.types?.includes("postal_town"))?.longText;
  return {
    placeId: p.id,
    name: p.displayName?.text ?? "Bez naziva",
    address: p.formattedAddress ?? "",
    city: locality ?? fallbackCity,
    phone: p.nationalPhoneNumber ?? p.internationalPhoneNumber ?? null,
    website: p.websiteUri ?? null,
    mapsUrl: p.googleMapsUri ?? `https://www.google.com/maps/place/?q=place_id:${p.id}`,
    rating: p.rating ?? null,
    reviews: p.userRatingCount ?? 0,
    lastReview: newest(p.reviews),
    open: (p.businessStatus ?? "OPERATIONAL") === "OPERATIONAL",
    hours: p.regularOpeningHours?.periods?.length ? p.regularOpeningHours.periods.map(fixPeriod) : null,
  };
}
