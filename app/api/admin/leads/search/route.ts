import { isAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";
import { searchPlaces } from "@/lib/leads/google";
import { analyzeWebsite, findWebsite, mapLimit } from "@/lib/leads/analyze";
import { scorePlace } from "@/lib/leads/score";
import { existingPlaceIds } from "@/lib/leads/store";
import { CITIES, nicheByKey } from "@/lib/leads/config";
import type { Place } from "@/lib/leads/types";

export const maxDuration = 60;

export async function POST(req: Request) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { niche?: string; cities?: string[]; custom?: string; pages?: number };
  const niche = nicheByKey(body.niche ?? "rent-a-car");
  const cities = (body.cities ?? []).filter((c) => CITIES.includes(c)).slice(0, 16);
  const query = (body.custom ?? "").trim().slice(0, 80) || niche.query;
  if (!cities.length) return NextResponse.json({ error: "Izaberi barem jedan grad." }, { status: 400 });

  try {
    const pages = Math.max(1, Math.min(3, Math.round(Number(body.pages) || (cities.length > 4 ? 1 : 3))));
    const lists = await mapLimit(cities, 4, (c) => searchPlaces(query, c, pages));
    const seen = new Map<string, Place>();
    for (const p of lists.flat()) if (p.open && !seen.has(p.placeId)) seen.set(p.placeId, p);
    const places = Array.from(seen.values());

    const scored = await mapLimit(places, 8, async (p) => {
      let found = false;
      if (!p.website) {
        const w = await findWebsite(p).catch(() => null);
        if (w) {
          p = { ...p, website: w };
          found = true;
        }
      }
      const signals = await analyzeWebsite(p.website, p.placeId);
      if (found) signals.siteFound = true;
      return scorePlace(p, signals, niche.key);
    });
    const have = await existingPlaceIds(scored.map((s) => s.placeId));
    const results = scored
      .map((s) => ({ ...s, inList: have.has(s.placeId) }))
      .sort((a, b) => b.score - a.score);
    return NextResponse.json({ results, query });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Pretraga nije uspjela." }, { status: 502 });
  }
}
