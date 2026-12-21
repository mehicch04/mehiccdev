import { NextResponse } from "next/server";
import { checkPassword, checkTotp, clearFails, clientIp, configured, COOKIE, cookieOptions, createSession, isAdmin, lockedFor, logLogin, registerFail, sameOrigin, totpEnabled } from "@/lib/adminAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function GET(req: Request) {
  const ok = await isAdmin(req);
  return NextResponse.json({ ok, totp: totpEnabled() }, { status: ok ? 200 : 401, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (!configured()) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const ip = clientIp(req);
  const ua = (req.headers.get("user-agent") ?? "").slice(0, 160);

  const locked = await lockedFor(ip);
  if (locked) return NextResponse.json({ error: "locked", retry: locked }, { status: 429, headers: { "Retry-After": String(locked) } });

  let body: { password?: string; code?: string } = {};
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const password = String(body.password ?? "").slice(0, 200);
  const code = String(body.code ?? "").slice(0, 12);

  if (totpEnabled() && checkPassword(password) && !code) {
    return NextResponse.json({ error: "code_required" }, { status: 401 });
  }

  const ok = checkPassword(password) && (await checkTotp(code));
  if (!ok) {
    await registerFail(ip);
    await logLogin({ at: Date.now(), ok: false, ip, ua, reason: checkPassword(password) ? "code" : "password" });
    await wait(350 + Math.floor(Math.random() * 300));
    const after = await lockedFor(ip);
    if (after) return NextResponse.json({ error: "locked", retry: after }, { status: 429, headers: { "Retry-After": String(after) } });
    return NextResponse.json({ error: "wrong" }, { status: 401 });
  }

  await clearFails(ip);
  await logLogin({ at: Date.now(), ok: true, ip, ua });
  const res = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  res.cookies.set(COOKIE, await createSession(), cookieOptions());
  return res;
}

export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", cookieOptions(0));
  return res;
}
