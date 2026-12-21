import { isAdmin } from "@/lib/adminAuth";
import { NextResponse } from "next/server";
import { deleteLead, getLead, listActivities, updateLead, type LeadPatch } from "@/lib/leads/store";
import { buildPitch } from "@/lib/leads/pitch";
import { STAGES } from "@/lib/leads/config";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const lead = await getLead(params.id);
  if (!lead) return NextResponse.json({ error: "Nije pronađeno." }, { status: 404 });
  const activities = await listActivities(lead.id);
  return NextResponse.json({ lead, activities, followUp: buildPitch(lead).followUp });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const patch: LeadPatch = {};
  if (typeof b.stage === "string" && STAGES.some((s) => s.key === b.stage)) patch.stage = b.stage as LeadPatch["stage"];
  for (const k of ["contactName", "email", "phone"] as const)
    if (k in b) patch[k] = typeof b[k] === "string" && (b[k] as string).trim() ? (b[k] as string).trim().slice(0, 200) : null;
  if (typeof b.website === "string" && b.website.trim()) {
    const raw = b.website.trim().slice(0, 300);
    try {
      const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
      if (/^https?:$/.test(u.protocol) && u.hostname.includes(".")) {
        patch.website = u.href;
        const cur = await getLead(params.id);
        if (cur) patch.signals = { ...cur.signals, hasWebsite: false, speedScore: null };
      }
    } catch {}
  }
  if ("fleetSize" in b) patch.fleetSize = b.fleetSize === null || b.fleetSize === "" ? null : Number.isFinite(Number(b.fleetSize)) ? Math.max(0, Math.min(9999, Math.round(Number(b.fleetSize)))) : null;
  if ("dealValue" in b) patch.dealValue = Number.isFinite(Number(b.dealValue)) && b.dealValue !== "" && b.dealValue !== null ? Math.round(Number(b.dealValue)) : null;
  if ("nextFollowUp" in b) patch.nextFollowUp = typeof b.nextFollowUp === "string" && !isNaN(Date.parse(b.nextFollowUp)) ? new Date(b.nextFollowUp).toISOString() : null;
  const lead = await updateLead(params.id, patch);
  if (!lead) return NextResponse.json({ error: "Nije pronađeno." }, { status: 404 });
  return NextResponse.json({ lead });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  await deleteLead(params.id);
  return NextResponse.json({ ok: true });
}
