"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { BadgePercent, ExternalLink, Monitor, Smartphone } from "lucide-react";
import { Topbar } from "./Shell";
import { useT } from "./I18n";
import { useToast } from "./ui";
import { FULL, KINDS, LOOKS, clean, dayLabel, endOf, startOf, type Kampanja, type Kind, type Look } from "@/lib/kampanja";

const LOOK: Record<Look, { label: string; note: string; img: string }> = {
  vatromet: { label: "Novogodišnja noć", note: "Noć s vatrometom iznad mosta", img: "/kampanja/vatromet.webp" },
  noc: { label: "Mirna noć", note: "Osvijetljen most, bez vatrometa", img: "/kampanja/noc.webp" },
  dan: { label: "Dan", note: "Redovna slika, samo s cijenama", img: "/kampanja/dan.webp" },
};
const PACK: Record<Kind, string> = { web: "Sajt", app: "Business aplikacija", rc: "Rent a car Pro" };
const ERR: Record<string, string> = {
  date: "Provjeri datume.",
  order: "Datum kraja mora biti poslije početka.",
  text: "Upiši naslov i oznaku na oba jezika.",
  prices: "Uključi barem jedan paket.",
  db_not_configured: "Baza nije podešena, kampanja se ne može sačuvati.",
  db_error: "Baza trenutno ne odgovara, pokušaj ponovo.",
};
const km = (n: number) => `${n.toLocaleString("de-DE")} KM`;

function Switch({ on, onChange, label, big }: { on: boolean; onChange: () => void; label: string; big?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onChange}
      className={clsx("relative shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg", big ? "h-7 w-12" : "h-5 w-9", on ? "bg-s-dobijen" : "bg-line-strong")}>
      <span className={clsx("absolute left-0.5 top-0.5 rounded-full bg-white shadow-card transition-transform", big ? "h-6 w-6" : "h-4 w-4", on && (big ? "translate-x-5" : "translate-x-4"))} />
    </button>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-sm font-medium text-fg">{title}</h2>
      {children}
    </section>
  );
}

export default function KampanjaPanel({ start }: { start: Kampanja }) {
  const { t, lang } = useT();
  const toast = useToast();
  const [saved, setSaved] = useState(start);
  const [k, setK] = useState(start);
  const [raw, setRaw] = useState<Record<Kind, string>>(() => ({ web: String(start.prices.web ?? 990), app: String(start.prices.app ?? 1790), rc: String(start.prices.rc ?? 2190) }));
  const [busy, setBusy] = useState(false);
  const [phone, setPhone] = useState(false);
  const [side, setSide] = useState<"bs" | "en">("bs");
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);

  const dirty = JSON.stringify(k) !== JSON.stringify(saved);
  const check = useMemo(() => clean(k), [k]);
  const problem = "error" in check ? check.error : null;
  const set = (p: Partial<Kampanja>) => setK((x) => ({ ...x, ...p }));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const send = () => {
    const c = clean(k);
    if ("value" in c) frame.current?.contentWindow?.postMessage({ type: "mdv:kampanja", value: c.value, lang: side }, window.location.origin);
  };
  useEffect(send, [k, side]);
  useEffect(() => {
    const on = (e: MessageEvent) => { if (e.origin === window.location.origin && e.data === "mdv:pregled") send(); };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  });
  useEffect(() => {
    if (!dirty) return;
    const stop = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", stop);
    return () => window.removeEventListener("beforeunload", stop);
  }, [dirty]);

  async function put(next: Kampanja) {
    setBusy(true);
    const r = await fetch("/api/admin/kampanja", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) }).catch(() => null);
    setBusy(false);
    if (r?.status === 401) { window.location.reload(); return null; }
    const j = (await r?.json().catch(() => null)) as { kampanja?: Kampanja; error?: string } | null;
    if (!r?.ok || !j?.kampanja) {
      toast(t(ERR[j?.error ?? ""] ?? "Promjena nije sačuvana, pokušaj ponovo."));
      return null;
    }
    setSaved(j.kampanja);
    return j.kampanja;
  }

  async function flip() {
    const on = !saved.on;
    const ok = await put({ ...saved, on });
    if (!ok) return;
    set({ on });
    toast(t(on ? "Kampanja je uključena." : "Kampanja je ugašena, na sajtu su pune cijene."));
  }

  async function save() {
    const ok = await put(k);
    if (!ok) return;
    setK(ok);
    toast(t("Sačuvano. Sajt je osvježen."));
  }

  const now = Date.now();
  const state = !saved.on ? "off" : now < startOf(saved.from) ? "soon" : now >= endOf(saved.to) ? "over" : "live";
  const days = Math.ceil((endOf(saved.to) - now) / 86400000) - 1;
  const line = {
    off: t("Sajt ima redovan izgled i pune cijene."),
    soon: t("Počinje {d}. Do tada sajt ostaje isti.", { d: dayLabel(saved.from, lang) }),
    over: t("Istekla je {d}. Produži datum ako je želiš ponovo.", { d: dayLabel(saved.to, lang) }),
    live: t("Posjetioci je vide do {d}. Gasi se sama.", { d: dayLabel(saved.to, lang) }),
  }[state];

  const vw = phone ? 390 : 1440;
  const vh = phone ? 844 : 860;
  const wide = phone ? Math.min(w, 330) : w;
  const z = wide / vw;

  return (
    <>
      <Topbar crumbs={[{ label: "Kampanja", icon: <BadgePercent className="h-4 w-4" /> }]}>
        {dirty && <button className="btn-ghost" onClick={() => { setK(saved); setRaw({ web: String(saved.prices.web ?? raw.web), app: String(saved.prices.app ?? raw.app), rc: String(saved.prices.rc ?? raw.rc) }); }}>{t("Odbaci")}</button>}
        <button className="btn-solid" disabled={!dirty || busy || !!problem} onClick={save}>{t(busy ? "Čuvam..." : "Sačuvaj i objavi")}</button>
      </Topbar>
      <div className="mx-auto grid max-w-[1320px] gap-8 px-4 py-6 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] lg:gap-10 lg:px-8 lg:py-8">
        <div className="min-w-0 space-y-7">
          <div className="flex items-center gap-4 rounded-lg border border-line p-4">
            <Switch big on={saved.on} onChange={flip} label={t("Kampanja na sajtu")} />
            <div className="min-w-0">
              <p className="text-[0.9375rem] font-semibold leading-5 text-fg">
                {t(state === "live" ? "Kampanja je na sajtu" : state === "soon" ? "Kampanja je zakazana" : state === "over" ? "Kampanja je istekla" : "Kampanja je ugašena")}
                {state === "live" && days > 0 && <span className="ml-2 text-sm font-normal tabular-nums text-fg-3">{t(days % 10 === 1 && days % 100 !== 11 ? "još {n} dan" : "još {n} dana", { n: days })}</span>}
              </p>
              <p className="mt-0.5 text-sm text-fg-2">{line}</p>
            </div>
          </div>

          <Block title={t("Izgled naslovne")}>
            <div className="grid grid-cols-2 gap-2 min-[360px]:grid-cols-3" role="radiogroup" aria-label={t("Izgled naslovne")}>
              {LOOKS.map((x) => (
                <button key={x} type="button" role="radio" aria-checked={k.look === x} onClick={() => set({ look: x })}
                  className={clsx("flex flex-col items-stretch justify-start overflow-hidden rounded-lg border text-left transition-colors", k.look === x ? "border-fg ring-1 ring-fg" : "border-line hover:border-line-strong")}>
                  <img src={LOOK[x].img} alt="" className="block aspect-[16/10] w-full object-cover" />
                  <span className="block px-2.5 pb-2.5 pt-2">
                    <span className="block text-sm font-medium leading-5 text-fg">{t(LOOK[x].label)}</span>
                    <span className="mt-0.5 block text-xs leading-4 text-fg-3">{t(LOOK[x].note)}</span>
                  </span>
                </button>
              ))}
            </div>
          </Block>

          <Block title={t("Trajanje")}>
            <div className="grid grid-cols-2 gap-3">
              {(["from", "to"] as const).map((x) => (
                <label key={x} className="block text-xs text-fg-3">
                  {t(x === "from" ? "Od" : "Do, uključujući taj dan")}
                  <input type="date" className="field mt-1 !text-sm" value={k[x]} min={x === "to" ? k.from : undefined} onChange={(e) => set({ [x]: e.target.value })} />
                </label>
              ))}
            </div>
          </Block>

          <Block title={t("Snižene cijene")}>
            <ul className="divide-y divide-line rounded-lg border border-line">
              {KINDS.map((x) => {
                const on = k.prices[x] !== undefined;
                const v = k.prices[x] ?? 0;
                const bad = on && (v < 100 || v >= FULL[x]);
                return (
                  <li key={x} className="flex items-center gap-3 px-3.5 py-2.5">
                    <Switch on={on} label={t(PACK[x])} onChange={() => {
                      const p = { ...k.prices };
                      if (on) delete p[x];
                      else p[x] = parseInt(raw[x], 10) || 0;
                      set({ prices: p });
                    }} />
                    <div className="min-w-0 flex-1">
                      <p className={clsx("truncate text-sm", on ? "text-fg" : "text-fg-3")}>{t(PACK[x])}</p>
                      <p className={clsx("text-xs tabular-nums", bad ? "text-alert" : "text-fg-3")}>
                        {bad ? t("Mora biti niža od {p}", { p: km(FULL[x]) }) : on ? t("puna {p}, ušteda {u}", { p: km(FULL[x]), u: km(FULL[x] - v) }) : t("puna {p}", { p: km(FULL[x]) })}
                      </p>
                    </div>
                    <label className={clsx("relative w-[104px] shrink-0", !on && "pointer-events-none opacity-40")}>
                      <input inputMode="numeric" className={clsx("field !pr-9 text-right tabular-nums", bad && "!border-alert")} aria-label={`${t(PACK[x])}, KM`} disabled={!on} value={raw[x]}
                        onChange={(e) => {
                          const s = e.target.value.replace(/\D/g, "").slice(0, 5);
                          setRaw((r) => ({ ...r, [x]: s }));
                          set({ prices: { ...k.prices, [x]: parseInt(s, 10) || 0 } });
                        }} />
                      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-fg-3">KM</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </Block>

          <Block title={t("Tekst")}>
            <div className="space-y-3">
              {(["title", "label"] as const).map((f) => (
                <div key={f}>
                  <p className="mb-1 text-xs text-fg-3">{t(f === "title" ? "Naslov na početnoj" : "Oznaka uz cijenu paketa")}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(["bs", "en"] as const).map((l) => (
                      <label key={l} className="relative block">
                        <input className="field !pr-9" maxLength={f === "title" ? 34 : 26} value={k[f][l]} aria-label={`${t(f === "title" ? "Naslov na početnoj" : "Oznaka uz cijenu paketa")}, ${l === "bs" ? t("bosanski") : t("engleski")}`}
                          onFocus={() => setSide(l)} onChange={(e) => set({ [f]: { ...k[f], [l]: e.target.value } })} />
                        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-fg-3">{l.toUpperCase()}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Block>
          {problem && !problem.startsWith("price_") && <p className="text-sm text-alert">{t(ERR[problem] ?? "Provjeri unos.")}</p>}
        </div>

        <div className="min-w-0 lg:sticky lg:top-20 lg:self-start">
          <div className="mb-2 flex items-center gap-1">
            <h2 className="mr-auto text-sm font-medium text-fg">{t("Pregled")}{dirty && <span className="ml-2 text-xs font-normal text-fg-3">{t("nije objavljeno")}</span>}</h2>
            {(["bs", "en"] as const).map((l) => <button key={l} className={clsx("btn-ghost h-7 px-2", side === l && "bg-bg-hover !text-fg")} aria-pressed={side === l} onClick={() => setSide(l)}>{l.toUpperCase()}</button>)}
            <span className="mx-1 h-4 w-px bg-line" />
            <button className={clsx("btn-ghost h-7 w-7 px-0", !phone && "bg-bg-hover !text-fg")} aria-pressed={!phone} aria-label={t("Računar")} title={t("Računar")} onClick={() => setPhone(false)}><Monitor /></button>
            <button className={clsx("btn-ghost h-7 w-7 px-0", phone && "bg-bg-hover !text-fg")} aria-pressed={phone} aria-label={t("Telefon")} title={t("Telefon")} onClick={() => setPhone(true)}><Smartphone /></button>
            <a className="btn-ghost h-7 w-7 px-0" href="/" target="_blank" rel="noopener noreferrer" aria-label={t("Otvori sajt")} title={t("Otvori sajt")}><ExternalLink /></a>
          </div>
          <div ref={box}>
            <div className="mx-auto overflow-hidden rounded-lg border border-line bg-bg-muted" style={{ width: wide || "100%", height: Math.round(vh * z) || 420 }}>
              {w > 0 && <iframe ref={frame} src="/pregled-kampanje" title={t("Pregled")} onLoad={send} style={{ width: vw, height: vh, border: 0, transform: `scale(${z})`, transformOrigin: "0 0" }} />}
            </div>
          </div>
          <p className="mt-2 text-xs text-fg-3">{t("Pregled prati svaku izmjenu. Posjetioci je vide tek kad sačuvaš.")}</p>
        </div>
      </div>
    </>
  );
}
