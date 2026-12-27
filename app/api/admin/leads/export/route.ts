import { isAdmin } from "@/lib/adminAuth";
export const dynamic = "force-dynamic";

import { listLeads } from "@/lib/leads/store";
import { stageLabel } from "@/lib/leads/config";
import { fmtDay } from "@/lib/leads/format";

const esc = (v: unknown) => {
  const s = v === null || v === undefined ? "" : String(v);
  const safe = /^[=@\t\r]|^[+-](?!\d)/.test(s) ? `'${s}` : s;
  return /[";,\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

export async function GET(req: Request) {
  if (!(await isAdmin(req))) return Response.json({ error: "unauthorized" }, { status: 401 });
  const leads = await listLeads();
  const head = ["Firma", "Grad", "Telefon", "Email", "Sajt", "Google ocjena", "Recenzije", "Zadnja recenzija", "Bodovi", "Faza", "Kontakt osoba", "Vozila", "Vrijednost KM", "Follow up", "Razlozi"];
  const rows = leads.map((l) =>
    [l.name, l.city, l.phone, l.email, l.website, l.rating?.toFixed(1).replace(".", ","), l.reviews, l.lastReview ? fmtDay(l.lastReview) : "", l.score, stageLabel(l.stage), l.contactName, l.fleetSize, l.dealValue, l.nextFollowUp?.slice(0, 10), l.reasons.map((r) => r.label).join(" | ")].map(esc).join(";"),
  );
  const csv = "\uFEFF" + [head.join(";"), ...rows].join("\n");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="mehiccdev-leads.csv"` },
  });
}
