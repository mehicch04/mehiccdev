import { isAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";
import { deleteActivity, updateLead, type LeadPatch } from "@/lib/leads/store";
import { STAGES } from "@/lib/leads/config";

const ALLOWED = ["stage", "attempts", "lastContactAt", "nextFollowUp", "dealValue"] as const;

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as { activityId?: string; prev?: Record<string, unknown> };
  const patch: LeadPatch = {};
  for (const k of ALLOWED) {
    if (!b.prev || !(k in b.prev)) continue;
    const v = b.prev[k];
    if (k === "stage") {
      if (typeof v === "string" && STAGES.some((s) => s.key === v)) patch.stage = v as LeadPatch["stage"];
    } else if (k === "attempts" || k === "dealValue") {
      (patch as Record<string, unknown>)[k] = v === null ? null : Number.isFinite(Number(v)) ? Math.round(Number(v)) : undefined;
    } else {
      (patch as Record<string, unknown>)[k] = typeof v === "string" && !isNaN(Date.parse(v)) ? new Date(v).toISOString() : null;
    }
  }
  if (typeof b.activityId === "string") await deleteActivity(b.activityId);
  const lead = Object.keys(patch).length ? await updateLead(params.id, patch) : null;
  return NextResponse.json({ ok: true, lead });
}
