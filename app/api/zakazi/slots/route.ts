import { NextResponse } from "next/server";
import { blocked, dbReady, listBlocks, listBookings } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SLOTS = ["11:00", "12:00", "13:00", "14:00"];

export async function GET() {
  if (!dbReady()) return NextResponse.json({ slots: [] });
  try {
    const today = new Date().toISOString().slice(0, 10);
    const [all, blocks] = await Promise.all([listBookings(), listBlocks()]);
    const slots = all
      .filter((b) => b.date >= today && (b.status === "pending" || b.status === "approved"))
      .map((b) => ({ d: b.date, t: b.time }));
    if (blocks.length) {
      const seen = new Set(slots.map((s) => `${s.d} ${s.t}`));
      const from = Date.parse(`${today}T12:00:00Z`);
      for (let i = 0; i < 120; i++) {
        const d = new Date(from + i * 864e5).toISOString().slice(0, 10);
        for (const t of SLOTS) if (!seen.has(`${d} ${t}`) && blocked(blocks, d, t)) slots.push({ d, t });
      }
    }
    return NextResponse.json({ slots }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ slots: [] });
  }
}
