import { upsertInbound, addActivity, storeReady } from "./store";
import { emptySignals } from "./analyze";
import type { Lead, ScoredPlace, Stage } from "./types";

type Inbound = {
  kind: "upit" | "termin" | "kontakt";
  name: string;
  company?: string;
  phone?: string;
  email?: string;
  website?: string;
  city?: string;
  note?: string;
  fleet?: string;
  when?: string;
};

const ORIGIN: Record<Inbound["kind"], string> = {
  upit: "Upit za rent a car sa sajta",
  termin: "Zakazao poziv preko sajta",
  kontakt: "Kontakt forma na sajtu",
};

const fleetNum = (f?: string) => {
  if (!f) return null;
  const m = f.match(/\d+/g);
  return m ? Number(m[m.length - 1]) : null;
};

export async function captureInbound(i: Inbound): Promise<Lead | null> {
  if (!storeReady()) return null;
  const key = (i.email || i.phone || i.name).toLowerCase().replace(/\s+/g, "");
  const firm = (i.company || "").trim() || i.name;
  const place: ScoredPlace = {
    placeId: `sajt:${key}`,
    name: firm,
    address: i.city ?? "",
    city: i.city ?? "",
    phone: i.phone || null,
    website: i.website || null,
    mapsUrl: `https://www.google.com/maps/search/${encodeURIComponent(firm)}`,
    rating: null,
    reviews: 0,
    open: true,
    hours: null,
    niche: i.kind === "upit" ? "rent-a-car" : "ostalo",
    signals: { ...emptySignals(), hasWebsite: !!i.website },
    score: 95,
    reasons: [{ key: "inbound", label: ORIGIN[i.kind], points: 95, tone: "hot" }],
  };
  const stage: Stage = i.kind === "termin" ? "call" : "novi";
  const lead = await upsertInbound(place, {
    stage,
    email: i.email || null,
    contactName: i.company ? i.name : null,
    fleetSize: fleetNum(i.fleet),
    nextFollowUp: i.when ?? new Date().toISOString(),
    origin: ORIGIN[i.kind],
  });
  const lines = [ORIGIN[i.kind], i.fleet ? `Vozila: ${i.fleet}` : null, i.note ? `„${i.note}“` : null].filter(Boolean);
  await addActivity(lead.id, "biljeska", lines.join(" · "));
  return lead;
}
