import { isAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";
import { addActivity, getLead, updateLead, type LeadPatch } from "@/lib/leads/store";
import { ACTIVITY_LABEL, OUTCOMES } from "@/lib/leads/config";
import { atDays } from "@/lib/leads/format";
import type { ActivityType } from "@/lib/leads/types";

const CALLS: ActivityType[] = ["nije_se_javio", "zainteresovan", "nije_zainteresovan", "zakazan_call", "poslana_ponuda"];

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as { type?: string; note?: string; followUpAt?: string | null; dealValue?: number; stage?: string };
  if (!b.type || !(b.type in ACTIVITY_LABEL)) return NextResponse.json({ error: "Nepoznata aktivnost." }, { status: 400 });
  const type = b.type as ActivityType;
  const lead = await getLead(params.id);
  if (!lead) return NextResponse.json({ error: "Nije pronađeno." }, { status: 404 });

  const note = typeof b.note === "string" && b.note.trim() ? b.note.trim().slice(0, 2000) : null;
  const patch: LeadPatch = {};
  const outcome = OUTCOMES.find((o) => o.type === type);
  if (CALLS.includes(type)) {
    patch.attempts = lead.attempts + 1;
    patch.lastContactAt = new Date().toISOString();
  }
  if (outcome?.stage) patch.stage = outcome.stage;
  if (type === "dobijen") patch.stage = "dobijen";
  if (type === "poslana_ponuda" && typeof b.dealValue === "number" && Number.isFinite(b.dealValue)) patch.dealValue = Math.round(b.dealValue);

  if (b.followUpAt !== undefined) {
    patch.nextFollowUp = b.followUpAt && !isNaN(Date.parse(b.followUpAt)) ? new Date(b.followUpAt).toISOString() : null;
  } else if (outcome?.followUpDays) {
    patch.nextFollowUp = atDays(type === "nije_se_javio" && lead.attempts >= 2 ? 3 : outcome.followUpDays, 10).toISOString();
  } else if (type === "nije_zainteresovan" || type === "dobijen") {
    patch.nextFollowUp = null;
  }

  const prev: LeadPatch = {};
  for (const k of Object.keys(patch) as (keyof LeadPatch)[]) (prev as Record<string, unknown>)[k] = lead[k as keyof typeof lead] ?? null;

  const activity = await addActivity(lead.id, type, note);
  const updated = Object.keys(patch).length ? await updateLead(lead.id, patch) : lead;
  return NextResponse.json({ activity, lead: updated, prev });
}
