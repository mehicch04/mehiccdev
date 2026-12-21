import { cache } from "react";
import type { Activity, ActivityType, Lead, ScoredPlace, Stage } from "./types";
import { demoPlaces, demoSignals } from "./demo";
import { scorePlace } from "./score";
import { atDays } from "./format";

export type LeadPatch = Partial<
  Pick<Lead, "stage" | "contactName" | "email" | "phone" | "website" | "fleetSize" | "dealValue" | "nextFollowUp" | "lastContactAt" | "attempts" | "signals" | "score" | "reasons">
>;

const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const remote = !!(URL_ && TOKEN);
const K_LEADS = "mehiccdev:leads";
const K_PLACES = "mehiccdev:leads:places";
const K_ACTS = "mehiccdev:leads:activities";

export const storeReady = () => remote || process.env.NODE_ENV !== "production";

async function redis<T>(cmd: (string | number)[]): Promise<T> {
  const r = await fetch(URL_!, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  const j = (await r.json()) as { result?: T; error?: string };
  if (!r.ok || j.error) throw new Error(j.error ?? `redis_${r.status}`);
  return j.result as T;
}

type Mem = { leads: Map<string, Lead>; acts: Map<string, Activity> };
const g = globalThis as unknown as { __mdvLeads?: Mem };
function mem(): Mem {
  if (!g.__mdvLeads) {
    const s = seed();
    g.__mdvLeads = { leads: new Map(s.leads.map((l) => [l.id, l])), acts: new Map(s.activities.map((a) => [a.id, a])) };
  }
  return g.__mdvLeads;
}

const now = () => new Date().toISOString();
const uid = () => crypto.randomUUID();

async function putLead(l: Lead) {
  if (remote) {
    await redis(["HSET", K_LEADS, l.id, JSON.stringify(l)]);
    await redis(["HSET", K_PLACES, l.placeId, l.id]);
  } else mem().leads.set(l.id, l);
}

const STAGE_W: Record<string, number> = { dobijen: 6, ponuda: 5, call: 4, kontaktiran: 3, izdvojen: 2, odbio: 1, novi: 0 };
const keepScore = (l: Lead) => STAGE_W[l.stage] * 1e6 + l.attempts * 1e3 + (l.lastContactAt ? 100 : 0) + (l.nextFollowUp ? 10 : 0) + (l.fleetSize || l.dealValue || l.email || l.contactName ? 1 : 0);

async function listLeadsRaw(): Promise<Lead[]> {
  const all = remote ? ((await redis<string[] | null>(["HVALS", K_LEADS])) ?? []).map((v) => JSON.parse(v) as Lead) : Array.from(mem().leads.values());
  const best = new Map<string, Lead>();
  const extra: Lead[] = [];
  for (const l of all) {
    const cur = best.get(l.placeId);
    if (!cur) best.set(l.placeId, l);
    else {
      const win = keepScore(l) > keepScore(cur) || (keepScore(l) === keepScore(cur) && l.createdAt < cur.createdAt) ? l : cur;
      extra.push(win === l ? cur : l);
      best.set(l.placeId, win);
    }
  }
  if (extra.length && remote) {
    const loose = extra.filter((l) => l.stage === "novi" && !l.attempts && !l.lastContactAt && !l.nextFollowUp);
    if (loose.length) {
      await redis(["HDEL", K_LEADS, ...loose.map((l) => l.id)]).catch(() => null);
      for (const l of loose) await redis(["HSET", K_PLACES, l.placeId, best.get(l.placeId)!.id]).catch(() => null);
    }
  }
  return Array.from(best.values()).sort((a, b) => b.score - a.score);
}

export const listLeads = cache(listLeadsRaw);

export async function getLead(id: string): Promise<Lead | null> {
  if (!remote) return mem().leads.get(id) ?? null;
  const v = await redis<string | null>(["HGET", K_LEADS, id]);
  return v ? (JSON.parse(v) as Lead) : null;
}

export async function existingPlaceIds(ids: string[]): Promise<Set<string>> {
  if (!ids.length) return new Set();
  if (!remote) {
    const have = new Set(Array.from(mem().leads.values()).map((l) => l.placeId));
    return new Set(ids.filter((i) => have.has(i)));
  }
  const res = await redis<(string | null)[]>(["HMGET", K_PLACES, ...ids]);
  return new Set(ids.filter((_, i) => res[i]));
}

function fromPlace(p: ScoredPlace, extra: Partial<Lead> = {}): Lead {
  return {
    ...p,
    id: uid(),
    stage: "novi",
    contactName: null,
    email: p.signals?.email ?? null,
    fleetSize: p.signals?.fleetGuess ?? null,
    dealValue: null,
    nextFollowUp: null,
    lastContactAt: null,
    attempts: 0,
    source: "google",
    origin: null,
    createdAt: now(),
    updatedAt: now(),
    ...extra,
  };
}

export async function addLeads(places: ScoredPlace[], stage: "novi" | "izdvojen" = "novi"): Promise<Lead[]> {
  const unique = Array.from(new Map(places.map((p) => [p.placeId, p])).values());
  const have = await existingPlaceIds(unique.map((p) => p.placeId));
  const created: Lead[] = [];
  for (const p of unique) {
    if (have.has(p.placeId)) continue;
    const l = fromPlace(p, { stage });
    if (remote) {
      const claimed = await redis<number>(["HSETNX", K_PLACES, l.placeId, l.id]);
      if (!claimed) continue;
      await redis(["HSET", K_LEADS, l.id, JSON.stringify(l)]);
    } else mem().leads.set(l.id, l);
    created.push(l);
  }
  return created;
}

export async function upsertInbound(p: ScoredPlace, extra: Partial<Lead>): Promise<Lead> {
  const have = await existingPlaceIds([p.placeId]);
  if (have.size) {
    const id = remote ? await redis<string>(["HGET", K_PLACES, p.placeId]) : Array.from(mem().leads.values()).find((l) => l.placeId === p.placeId)!.id;
    const cur = await getLead(id);
    if (cur) {
      const next: Lead = {
        ...cur,
        phone: cur.phone ?? p.phone,
        email: cur.email ?? extra.email ?? null,
        contactName: cur.contactName ?? extra.contactName ?? null,
        fleetSize: cur.fleetSize ?? extra.fleetSize ?? null,
        nextFollowUp: extra.nextFollowUp ?? cur.nextFollowUp,
        stage: cur.stage === "odbio" || cur.stage === "novi" ? (extra.stage ?? "novi") : cur.stage,
        source: "sajt",
        origin: extra.origin ?? cur.origin ?? null,
        updatedAt: now(),
      };
      await putLead(next);
      return next;
    }
  }
  const l = fromPlace(p, { ...extra, source: "sajt" });
  await putLead(l);
  return l;
}

export async function updateLead(id: string, patch: LeadPatch): Promise<Lead | null> {
  const l = await getLead(id);
  if (!l) return null;
  const next = { ...l, ...patch, updatedAt: now() } as Lead;
  await putLead(next);
  return next;
}

export async function deleteLead(id: string) {
  const l = await getLead(id);
  if (!l) return;
  const acts = await listActivities(id, 10000);
  if (remote) {
    await redis(["HDEL", K_LEADS, id]);
    await redis(["HDEL", K_PLACES, l.placeId]);
    if (acts.length) await redis(["HDEL", K_ACTS, ...acts.map((a) => a.id)]);
  } else {
    mem().leads.delete(id);
    acts.forEach((a) => mem().acts.delete(a.id));
  }
}

export async function addActivity(leadId: string, type: ActivityType, note: string | null): Promise<Activity> {
  const a: Activity = { id: uid(), leadId, type, note, createdAt: now() };
  if (remote) await redis(["HSET", K_ACTS, a.id, JSON.stringify(a)]);
  else mem().acts.set(a.id, a);
  return a;
}

export async function deleteActivity(id: string) {
  if (remote) await redis(["HDEL", K_ACTS, id]);
  else mem().acts.delete(id);
}

export async function listActivities(leadId?: string, limit = 200): Promise<Activity[]> {
  const all = remote ? ((await redis<string[] | null>(["HVALS", K_ACTS])) ?? []).map((v) => JSON.parse(v) as Activity) : Array.from(mem().acts.values());
  return all
    .filter((a) => !leadId || a.leadId === leadId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

function seed(): { leads: Lead[]; activities: Activity[] } {
  const iso = (offsetDays: number, hour = 10) => atDays(offsetDays, hour).toISOString();
  const places = ["Sarajevo", "Mostar", "Banja Luka"].flatMap((c) => demoPlaces("rent a car", c));
  const scored = places
    .map((p) => scorePlace(p, demoSignals(p.website, p.placeId), "rent-a-car"))
    .sort((a, b) => b.score - a.score)
    .slice(0, 22);
  const plan: { stage: Stage; follow?: number; attempts?: number; deal?: number; contact?: string }[] = [
    ...Array.from({ length: 3 }, () => ({ stage: "izdvojen" as Stage })),
    ...Array.from({ length: 9 }, () => ({ stage: "novi" as Stage })),
    { stage: "kontaktiran", follow: 0, attempts: 1 },
    { stage: "kontaktiran", follow: 0, attempts: 2 },
    { stage: "kontaktiran", follow: 2, attempts: 1, contact: "Vlasnik" },
    { stage: "call", follow: 1, attempts: 1, contact: "Vlasnik" },
    { stage: "call", follow: 3, attempts: 2 },
    { stage: "ponuda", follow: 0, attempts: 2, deal: 1490, contact: "Vlasnik" },
    { stage: "ponuda", follow: 4, attempts: 3, deal: 1290 },
    { stage: "dobijen", attempts: 3, deal: 1890, contact: "Vlasnik" },
    { stage: "odbio", attempts: 1 },
    { stage: "novi" },
  ];
  const leads: Lead[] = scored.map((p, i) => {
    const pl = plan[i] ?? { stage: "novi" };
    return {
      ...p,
      id: uid(),
      stage: pl.stage,
      contactName: pl.contact ?? null,
      email: null,
      fleetSize: pl.contact ? 12 + (i % 3) * 7 : null,
      dealValue: pl.deal ?? null,
      nextFollowUp: pl.follow !== undefined ? iso(pl.follow, 11) : null,
      lastContactAt: pl.attempts ? iso(-2, 14) : null,
      attempts: pl.attempts ?? 0,
      source: "google",
      origin: null,
      createdAt: iso(-6),
      updatedAt: iso(-1),
    };
  });
  const activities: Activity[] = [];
  for (const l of leads) {
    if (l.stage === "novi") continue;
    activities.push({ id: uid(), leadId: l.id, type: "nije_se_javio", note: null, createdAt: iso(-4, 10) });
    if (l.stage !== "odbio") activities.push({ id: uid(), leadId: l.id, type: "zainteresovan", note: "Ima 12 vozila, rezervacije vodi u svesci. Traži da se javim poslije 14h.", createdAt: iso(-3, 15) });
    if (l.stage === "call" || l.stage === "ponuda" || l.stage === "dobijen") activities.push({ id: uid(), leadId: l.id, type: "zakazan_call", note: "Demo uživo, pokazati kalendar i obavijesti.", createdAt: iso(-2, 11) });
    if (l.stage === "ponuda" || l.stage === "dobijen") activities.push({ id: uid(), leadId: l.id, type: "poslana_ponuda", note: `Ponuda ${l.dealValue} KM poslana na WhatsApp.`, createdAt: iso(-1, 9) });
    if (l.stage === "dobijen") activities.push({ id: uid(), leadId: l.id, type: "dobijen", note: "Avans uplaćen.", createdAt: iso(-1, 16) });
    if (l.stage === "odbio") activities.push({ id: uid(), leadId: l.id, type: "nije_zainteresovan", note: "Radi samo preko platformi.", createdAt: iso(-3, 12) });
  }
  return { leads, activities };
}
