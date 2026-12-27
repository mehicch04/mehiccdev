import { DEFAULT, clean, type Kampanja } from "./kampanja";

const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = "mehiccdev:kampanja";
const remote = !!(URL_ && TOKEN);

export const TAG = "kampanja";
const g = globalThis as unknown as { __mdvKampanja?: string };

function parse(v: string | null | undefined): Kampanja {
  if (!v) return DEFAULT;
  try {
    const c = clean(JSON.parse(v));
    return "value" in c ? c.value : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

async function read(init: RequestInit & { next?: { tags: string[]; revalidate: number } }) {
  const r = await fetch(`${URL_}/get/${encodeURIComponent(KEY)}`, { headers: { Authorization: `Bearer ${TOKEN}` }, ...init });
  if (!r.ok) throw new Error(`redis_${r.status}`);
  return ((await r.json()) as { result: string | null }).result;
}

export async function getKampanja() {
  if (!remote) return parse(g.__mdvKampanja);
  try {
    return parse(await read({ next: { tags: [TAG], revalidate: 3600 } }));
  } catch (err) {
    console.error("[kampanja] Čitanje nije uspjelo:", err);
    return DEFAULT;
  }
}

export async function getKampanjaFresh() {
  return parse(remote ? await read({ cache: "no-store" }) : g.__mdvKampanja);
}

export async function saveKampanja(k: Kampanja) {
  const v = JSON.stringify(k);
  if (!remote) {
    g.__mdvKampanja = v;
    return;
  }
  const r = await fetch(URL_!, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(["SET", KEY, v]),
    cache: "no-store",
  });
  const j = (await r.json()) as { error?: string };
  if (!r.ok || j.error) throw new Error(j.error ?? `redis_${r.status}`);
}
