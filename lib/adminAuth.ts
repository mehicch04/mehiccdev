import { createHash, createHmac, randomBytes, timingSafeEqual } from "crypto";

const PROD = process.env.NODE_ENV === "production";
export const COOKIE = PROD ? "__Host-mdv_admin" : "mdv_admin";
export const SESSION_DAYS = 14;
const MAX_FAILS_IP = 5;
const MAX_FAILS_ALL = 30;
const LOCK_SECONDS = 15 * 60;

const KV_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const remote = !!(KV_URL && KV_TOKEN);

async function kv<T>(cmd: (string | number)[]): Promise<T> {
  const r = await fetch(KV_URL!, {
    method: "POST",
    headers: { Authorization: `Bearer ${KV_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  const j = (await r.json()) as { result?: T; error?: string };
  if (!r.ok || j.error) throw new Error(j.error ?? `kv_${r.status}`);
  return j.result as T;
}

type Mem = { ver: number; fails: Map<string, { n: number; until: number }>; log: string[]; lastStep: number };
const g = globalThis as unknown as { __mdvAuth?: Mem };
const mem = (): Mem => (g.__mdvAuth ??= { ver: 1, fails: new Map(), log: [], lastStep: 0 });

const K = { ver: "mehiccdev:admin:ver", log: "mehiccdev:admin:log", step: "mehiccdev:admin:totp-step", fail: (k: string) => `mehiccdev:admin:fail:${k}` };

function secret() {
  const own = process.env.ADMIN_SECRET;
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  return own && own.length >= 32 ? own : createHash("sha256").update(`mehiccdev-admin-v2:${pw}`).digest("hex");
}

const sign = (data: string) => createHmac("sha256", secret()!).update(data).digest("base64url");

const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export const configured = () => !!process.env.ADMIN_PASSWORD;
export const totpEnabled = () => !!process.env.ADMIN_TOTP_SECRET;

let verCache: { v: number; at: number } | null = null;
async function sessionVersion(fresh = false) {
  if (!remote) return mem().ver;
  if (!fresh && verCache && Date.now() - verCache.at < 30_000) return verCache.v;
  const v = Number((await kv<string | null>(["GET", K.ver]).catch(() => null)) ?? 1) || 1;
  verCache = { v, at: Date.now() };
  return v;
}

export async function revokeAllSessions() {
  if (remote) {
    const v = await kv<number>(["INCR", K.ver]);
    verCache = { v, at: Date.now() };
  } else mem().ver += 1;
}

export async function createSession() {
  const exp = Math.floor(Date.now() / 1000) + SESSION_DAYS * 86400;
  const ver = await sessionVersion(true);
  const nonce = randomBytes(9).toString("base64url");
  const body = `v2.${exp}.${ver}.${nonce}`;
  return `${body}.${sign(body)}`;
}

export async function verifySession(token: string | undefined | null) {
  if (!token || !secret()) return false;
  const parts = token.split(".");
  if (parts.length !== 5 || parts[0] !== "v2") return false;
  const body = parts.slice(0, 4).join(".");
  if (!same(sign(body), parts[4])) return false;
  if (Number(parts[1]) < Date.now() / 1000) return false;
  return Number(parts[2]) === (await sessionVersion());
}

function readCookie(req: Request) {
  const raw = req.headers.get("cookie") ?? "";
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === COOKIE) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}

export function sameOrigin(req: Request) {
  if (req.method === "GET" || req.method === "HEAD") return true;
  const origin = req.headers.get("origin");
  if (!origin) return !PROD;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

export async function isAdmin(req: Request) {
  if (!sameOrigin(req)) return false;
  return verifySession(readCookie(req));
}

export function clientIp(req: Request) {
  return req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export async function lockedFor(ip: string) {
  if (!remote) {
    const now = Date.now();
    const a = mem().fails.get(ip);
    const all = mem().fails.get("*");
    const t = Math.max(a && a.n >= MAX_FAILS_IP && a.until > now ? a.until : 0, all && all.n >= MAX_FAILS_ALL && all.until > now ? all.until : 0);
    return t ? Math.ceil((t - now) / 1000) : 0;
  }
  const [n, ttl, nAll, ttlAll] = await Promise.all([
    kv<string | null>(["GET", K.fail(ip)]),
    kv<number>(["TTL", K.fail(ip)]),
    kv<string | null>(["GET", K.fail("*")]),
    kv<number>(["TTL", K.fail("*")]),
  ]);
  if (Number(n) >= MAX_FAILS_IP) return Math.max(ttl, 1);
  if (Number(nAll) >= MAX_FAILS_ALL) return Math.max(ttlAll, 1);
  return 0;
}

export async function registerFail(ip: string) {
  if (!remote) {
    const now = Date.now();
    for (const k of [ip, "*"]) {
      const cur = mem().fails.get(k);
      mem().fails.set(k, cur && cur.until > now ? { n: cur.n + 1, until: cur.until } : { n: 1, until: now + LOCK_SECONDS * 1000 });
    }
    return;
  }
  for (const k of [ip, "*"]) {
    const n = await kv<number>(["INCR", K.fail(k)]);
    if (n === 1) await kv(["EXPIRE", K.fail(k), LOCK_SECONDS]);
  }
}

export async function clearFails(ip: string) {
  if (!remote) mem().fails.delete(ip);
  else await kv(["DEL", K.fail(ip)]);
}

export function checkPassword(input: string) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(pw).digest();
  return timingSafeEqual(a, b);
}

function base32(s: string) {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const clean = s.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = "";
  for (const c of clean) bits += A.indexOf(c).toString(2).padStart(5, "0");
  const out: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(out);
}

export function hotp(key: Buffer, counter: number) {
  const buf = Buffer.alloc(8);
  buf.writeUInt32BE(Math.floor(counter / 2 ** 32), 0);
  buf.writeUInt32BE(counter >>> 0, 4);
  const h = createHmac("sha1", key).update(buf).digest();
  const o = h[h.length - 1] & 15;
  const code = ((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
  return String(code % 1_000_000).padStart(6, "0");
}

export const totpKey = (s: string) => base32(s);

export async function checkTotp(code: string) {
  const s = process.env.ADMIN_TOTP_SECRET;
  if (!s) return true;
  const c = code.replace(/\D/g, "");
  if (c.length !== 6) return false;
  const key = base32(s);
  const step = Math.floor(Date.now() / 30000);
  const last = remote ? Number((await kv<string | null>(["GET", K.step])) ?? 0) : mem().lastStep;
  for (const d of [-1, 0, 1]) {
    const st = step + d;
    if (st <= last) continue;
    if (same(hotp(key, st), c)) {
      if (remote) await kv(["SET", K.step, st, "EX", 120]);
      else mem().lastStep = st;
      return true;
    }
  }
  return false;
}

export type LoginEvent = { at: number; ok: boolean; ip: string; ua: string; reason?: string };

export async function logLogin(e: LoginEvent) {
  const v = JSON.stringify(e);
  if (!remote) {
    mem().log.unshift(v);
    mem().log.length = Math.min(mem().log.length, 20);
    return;
  }
  await kv(["LPUSH", K.log, v]);
  await kv(["LTRIM", K.log, 0, 19]);
}

export async function loginLog(): Promise<LoginEvent[]> {
  const raw = remote ? ((await kv<string[] | null>(["LRANGE", K.log, 0, 19])) ?? []) : mem().log;
  return raw.map((v) => JSON.parse(v) as LoginEvent);
}

export const cookieOptions = (maxAge = SESSION_DAYS * 86400) => ({
  httpOnly: true,
  secure: PROD,
  sameSite: "lax" as const,
  path: "/",
  maxAge,
});

export const securityStatus = () => ({
  password: configured(),
  passwordStrong: (process.env.ADMIN_PASSWORD ?? "").length >= 14,
  ownSecret: (process.env.ADMIN_SECRET ?? "").length >= 32,
  totp: totpEnabled(),
  kv: remote,
  mail: !!process.env.RESEND_API_KEY,
  google: !!process.env.GOOGLE_MAPS_API_KEY,
});
