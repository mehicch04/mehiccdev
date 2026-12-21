import { isAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";
import { getLead, updateLead } from "@/lib/leads/store";
import { analyzeWebsite, findWebsite, pageSpeed } from "@/lib/leads/analyze";
import { scorePlace } from "@/lib/leads/score";

export const maxDuration = 60;

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const lead = await getLead(params.id);
  if (!lead) return NextResponse.json({ error: "Nije pronađeno." }, { status: 404 });

  let website = lead.website;
  let signals = lead.signals;
  let found = false;

  if (!website) {
    website = await findWebsite(lead).catch(() => null);
    if (!website) return NextResponse.json({ found: false });
    found = true;
  }
  if (found || !signals.hasWebsite) {
    const fresh = await analyzeWebsite(website, lead.placeId);
    signals = { ...fresh, siteFound: found || signals.siteFound };
  }
  if (signals.reachable && !signals.socialOnly && signals.speedScore === null) {
    const speed = await pageSpeed(website).catch(() => null);
    if (speed !== null) signals = { ...signals, speedScore: speed };
  }

  const rescored = scorePlace({ ...lead, website }, signals, lead.niche);
  const next = await updateLead(lead.id, {
    website,
    signals,
    score: rescored.score,
    reasons: rescored.reasons,
    ...(lead.email ? {} : signals.email ? { email: signals.email } : {}),
    ...(lead.fleetSize ? {} : signals.fleetGuess ? { fleetSize: signals.fleetGuess } : {}),
  });
  return NextResponse.json({ found, lead: next, score: rescored.score });
}
