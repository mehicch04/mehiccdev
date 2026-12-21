import { isAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";
import { addLeads } from "@/lib/leads/store";
import type { ScoredPlace } from "@/lib/leads/types";

export async function POST(req: Request) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { places?: ScoredPlace[]; stage?: string };
  const places = (body.places ?? []).filter((p) => p && typeof p.placeId === "string" && typeof p.name === "string").slice(0, 200);
  if (!places.length) return NextResponse.json({ error: "Nema firmi za dodati." }, { status: 400 });
  const created = await addLeads(places, body.stage === "izdvojen" ? "izdvojen" : "novi");
  return NextResponse.json({ created: created.map((c) => ({ id: c.id, placeId: c.placeId, website: c.website })) });
}
