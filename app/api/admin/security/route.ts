import { NextResponse } from "next/server";
import { COOKIE, cookieOptions, createSession, isAdmin, loginLog, revokeAllSessions, securityStatus } from "@/lib/adminAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json({ status: securityStatus(), log: await loginLog() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { action?: string };
  if (body.action !== "revoke") return NextResponse.json({ error: "bad_request" }, { status: 400 });
  await revokeAllSessions();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await createSession(), cookieOptions());
  return res;
}
