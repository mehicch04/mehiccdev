import { isAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";
import { getLead, updateLead } from "@/lib/leads/store";
import { pageSpeed } from "@/lib/leads/analyze";
import { scorePlace } from "@/lib/leads/score";

export const maxDuration = 60;

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const lead = await getLead(params.id);
  if (!lead || !lead.website || !lead.signals.reachable || lead.signals.socialOnly) return NextResponse.json({ skipped: true });
  const speed = await pageSpeed(lead.website);
  if (speed === null) return NextResponse.json({ skipped: true });
  const signals = { ...lead.signals, speedScore: speed };
  const rescored = scorePlace(lead, signals, lead.niche);
  await updateLead(lead.id, { signals, score: rescored.score, reasons: rescored.reasons });
  return NextResponse.json({ score: rescored.score, speed });
}
