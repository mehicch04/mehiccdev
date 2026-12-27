"use client";
import { useT } from "./I18n";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Globe, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import type { Activity, ActivityType, Lead } from "@/lib/leads/types";
import type { Pitch } from "@/lib/leads/pitch";
import { ACTIVITY_LABEL, OUTCOMES, stageLabel } from "@/lib/leads/config";
import { atDays, fmtAge, fmtAgo, fmtDuration, fmtWhen, fromLocalInput, intlPhone, toLocalInput, waLink } from "@/lib/leads/format";
import { Topbar } from "./Shell";
import { shownReasons } from "@/lib/leads/score";
import { Avatar, Kbd, OpenNow, Priority, StatusIcon, priorityLabel, useToast } from "./ui";

type Item = { lead: Lead; pitch: Pitch; history: Activity[]; due: boolean };

const FOLLOW = [
  { label: "Sutra", days: 1 },
  { label: "Za 2 dana", days: 2 },
  { label: "Za sedmicu", days: 7 },
];


function Prop({ label, children }: { label: string; children: React.ReactNode }) {
  const { t, lang, when, ago, p } = useT();
  return (
    <div className="flex h-8 items-center gap-3 text-sm">
      <span className="w-[96px] shrink-0 text-fg-3">{label}</span>
      <span className="min-w-0 truncate text-fg">{children}</span>
    </div>
  );
}

export default function CallMode({ queue: initialQueue }: { queue: Item[] }) {
  const { t, lang, when, ago, p } = useT();
  const [queue] = useState(initialQueue);
  const toast = useToast();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [outcome, setOutcome] = useState<ActivityType | null>(null);
  const [note, setNote] = useState("");
  const [follow, setFollow] = useState("");
  const [deal, setDeal] = useState("");
  const [saving, setSaving] = useState(false);
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [openObj, setOpenObj] = useState<number | null>(null);
  const [callStart, setCallStart] = useState<number | null>(null);
  const [callMs, setCallMs] = useState<number | null>(null);
  const [tick, setTick] = useState(0);
  const [fleet, setFleet] = useState<Record<string, string>>({});
  const [who, setWho] = useState<Record<string, string>>({});
  const [log, setLog] = useState<{ id: string; name: string; type: ActivityType; follow: string | null }[]>([]);
  const hiddenAt = useRef<number | null>(null);

  const item = queue[index];

  useEffect(() => {
    if (callStart === null || callMs !== null) return;
    const t = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [callStart, callMs]);

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "hidden") hiddenAt.current = Date.now();
      else if (callStart !== null && callMs === null && hiddenAt.current && Date.now() - hiddenAt.current > 4000) {
        setCallMs(Date.now() - callStart);
        toast(t("Poziv je završen. Izaberi ishod od 1 do 5."));
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [callStart, callMs, toast]);

  const pick = useCallback((t: ActivityType) => {
    setOutcome(t);
    setCallMs((ms) => (ms === null && callStart !== null ? Date.now() - callStart : ms));
    const o = OUTCOMES.find((x) => x.type === t);
    if (t === "zakazan_call") setFollow(toLocalInput(atDays(1, 11)));
    else if (o?.followUpDays) setFollow(toLocalInput(atDays(o.followUpDays)));
    else setFollow("");
  }, [callStart]);

  const go = useCallback(
    (to: number) => {
      setOutcome(null);
      setNote("");
      setFollow("");
      setDeal("");
      setChecked(new Set());
      setOpenObj(null);
      setCallStart(null);
      setCallMs(null);
      hiddenAt.current = null;
      setIndex(Math.max(0, Math.min(to, queue.length)));
      document.getElementById("script")?.scrollTo({ top: 0 });
    },
    [queue.length],
  );

  async function save() {
    if (!item || !outcome || saving) return;
    if (outcome === "zakazan_call" && !follow) return toast(t("Upiši kada je poziv."));
    setSaving(true);
    const dur = callMs !== null ? `Poziv ${fmtDuration(callMs)}` : null;
    const fullNote = [note.trim(), dur].filter(Boolean).join(" · ");
    const followIso = follow ? fromLocalInput(follow) : null;
    const res = await fetch(`/api/admin/leads/${item.lead.id}/activity`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: outcome, note: fullNote, followUpAt: outcome === "nije_zainteresovan" ? null : followIso, dealValue: deal ? Number(deal) : undefined }),
    });
    setSaving(false);
    if (!res.ok) return toast(t("Spremanje nije uspjelo, pokušaj ponovo."));
    const data = (await res.json()) as { activity: { id: string }; prev: Record<string, unknown> };
    const saved = { id: item.lead.id, name: item.lead.name, type: outcome, follow: outcome === "nije_zainteresovan" ? null : followIso };
    const at = index;
    setDone((d) => new Set(d).add(item.lead.id));
    setLog((l) => [...l, saved]);
    toast(`${item.lead.name}: ${t(ACTIVITY_LABEL[outcome]).toLowerCase()}${saved.follow ? `, ${t("Javi se").toLowerCase()} ${when(saved.follow)}` : ""}`, {
      action: {
        label: t("Poništi"),
        run: async () => {
          await fetch(`/api/admin/leads/${saved.id}/undo`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ activityId: data.activity.id, prev: data.prev }) });
          setDone((d) => {
            const n = new Set(d);
            n.delete(saved.id);
            return n;
          });
          setLog((l) => l.filter((x) => x !== saved));
          go(at);
          toast(t("Poništeno."));
        },
      },
    });
    go(index + 1);
  }

  async function saveWho(id: string, v: string) {
    await fetch(`/api/admin/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contactName: v.trim() || null }) });
  }

  async function saveFleet(id: string, v: string) {
    await fetch(`/api/admin/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fleetSize: v || null }) });
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea")) {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save();
        if (e.key === "Escape") (t as HTMLInputElement).blur();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const o = OUTCOMES.find((x) => x.key === e.key);
      if (o) return pick(o.type);
      if (e.key === "Enter" && outcome) return save();
      if (e.key === "Escape" && outcome) return setOutcome(null);
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "s") return go(index + 1);
      if (e.key === "ArrowLeft") return go(index - 1);
      if (e.key.toLowerCase() === "n" && outcome) {
        e.preventDefault();
        document.getElementById("call-note")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const top = (
    <Topbar crumbs={[{ label: "Pozivi", icon: <Phone className="h-4 w-4" /> }]}>
      {callStart !== null && (
        <span className={clsx("mr-1 hidden items-center gap-2 rounded-md border px-2 py-1 text-xs tabular-nums sm:flex", callMs === null ? "border-s-dobijen/40 text-fg" : "border-line text-fg-3")} data-tick={tick}>
          <span className={clsx("h-1.5 w-1.5 rounded-full", callMs === null ? "animate-tick bg-s-dobijen" : "bg-fg-4")} />
          {t(callMs === null ? "U pozivu" : "Poziv")} {fmtDuration(callMs ?? Date.now() - callStart)}
        </span>
      )}
      {item && (
        <div className="flex items-center gap-1">
          <span className="mr-2 text-sm tabular-nums text-fg-3">
            <span className="font-medium text-fg">{index + 1}</span> / {queue.length}
          </span>
          <button onClick={() => go(index - 1)} disabled={index === 0} className="btn-ghost h-7 w-7 px-0 disabled:opacity-40" aria-label={t("Prethodna firma")}>
            <ChevronLeft />
          </button>
          <button onClick={() => go(index + 1)} className="btn-ghost h-7 w-7 px-0" aria-label={t("Sljedeća firma")}>
            <ChevronRight />
          </button>
        </div>
      )}
    </Topbar>
  );

  if (!item) {
    const counts = OUTCOMES.map((o) => ({ ...o, n: log.filter((l) => l.type === o.type).length })).filter((o) => o.n > 0);
    const follows = log.filter((l) => l.follow).sort((x, y) => x.follow!.localeCompare(y.follow!));
    return (
      <>
        {top}
        <div className="mx-auto max-w-lg animate-up px-5 py-16">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-s-dobijen/15 text-s-dobijen">
            <Check className="h-5 w-5" />
          </span>
          <h1 className="mt-4 text-lg font-semibold text-fg">{t(queue.length ? "Lista je gotova" : "Nema koga zvati")}</h1>
          <p className="mt-1 text-sm text-fg-3">
            {queue.length ? t("Obavljeno: {a} od {b}. Preskočeno: {c}. Follow upi su zakazani automatski.", { a: log.length, b: queue.length, c: queue.length - log.length }) : t("Dodaj nove firme iz pretrage ili sačekaj follow upe.")}
          </p>
          {counts.length > 0 && (
            <div className="mt-6 flex flex-wrap divide-x divide-line overflow-hidden rounded-lg border border-line">
              {counts.map((c) => (
                <div key={c.type} className="min-w-[6.875rem] flex-1 px-3.5 py-3">
                  <p className="text-xl font-semibold tabular-nums text-fg">{c.n}</p>
                  <p className="text-xs text-fg-3">{t(c.label)}</p>
                </div>
              ))}
            </div>
          )}
          {follows.length > 0 && (
            <div className="mt-6">
              <h2 className="eyebrow mb-2">{t("Zakazano")}</h2>
              <ul className="overflow-hidden rounded-lg border border-line">
                {follows.map((f) => (
                  <li key={f.id + f.follow} className="flex h-10 items-center gap-2.5 border-b border-line px-3.5 text-sm last:border-0">
                    <Avatar name={f.name} />
                    <span className="truncate text-fg">{f.name}</span>
                    <span className="ml-auto text-xs text-fg-3">{t(ACTIVITY_LABEL[f.type])}</span>
                    <span className="w-20 text-right text-xs tabular-nums text-fg-2">{when(f.follow)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-8 flex gap-2">
            <Link href="/admin" className="btn">{t("Danas")}</Link>
            <Link href="/admin/pretraga" className="btn-solid">{t("Nova pretraga")}</Link>
          </div>
        </div>
      </>
    );
  }

  const { lead, pitch, history } = item;
  const tel = intlPhone(lead.phone);
  const wa = waLink(lead.phone, pitch.followUp);
  const upcoming = queue.slice(index + 1, index + 5);

  return (
    <>
      {top}
      <div className="h-0.5 bg-bg-muted">
        <div className="h-full bg-fg transition-all duration-300" style={{ width: `${(index / queue.length) * 100}%` }} />
      </div>

      <div className="grid grid-cols-1 lg:h-[calc(100vh-50px)] lg:grid-cols-[340px_minmax(0,1fr)]">
        <aside className="min-w-0 border-b border-line bg-bg-subtle lg:overflow-y-auto lg:border-b-0 lg:border-r">
          <div key={lead.id} className="animate-swap space-y-5 p-5">
            <div className="flex items-start gap-3">
              <Avatar name={lead.name} size={36} />
              <div className="min-w-0">
                <Link href={`/admin/firma/${lead.id}`} className="text-[1.0625rem] font-semibold leading-6 tracking-tight text-fg hover:underline">
                  {lead.name}
                </Link>
                <p className="text-sm text-fg-3">{lead.city}</p>
                <div className="mt-1">
                  <OpenNow hours={lead.hours} compact />
                </div>
              </div>
            </div>

            <div>
              <a
                href={tel ? `tel:${tel}` : undefined}
                onClick={() => {
                  setCallStart(Date.now());
                  setCallMs(null);
                }}
                className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg bg-fg text-[0.9375rem] font-semibold tabular-nums tracking-wide text-bg transition hover:opacity-90 active:scale-[.99]"
              >
                <Phone className="h-4 w-4" /> {lead.phone}
              </a>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {wa ? (
                  <a href={wa} target="_blank" rel="noreferrer" className="btn px-0 text-xs">
                    <MessageCircle /> {t("WhatsApp")}
                  </a>
                ) : (
                  <span />
                )}
                {lead.website ? (
                  <a href={lead.website} target="_blank" rel="noreferrer" className="btn px-0 text-xs">
                    <Globe /> {t("Sajt")}
                  </a>
                ) : (
                  <span className="btn pointer-events-none px-0 text-xs text-fg-3">{t("Nema sajta")}</span>
                )}
                <a href={lead.mapsUrl} target="_blank" rel="noreferrer" className="btn px-0 text-xs">
                  <MapPin /> {t("Mapa")}
                </a>
              </div>
            </div>

            <div>
              <Prop label={t("Faza")}>
                <span className="flex items-center gap-1.5">
                  <StatusIcon stage={lead.stage} /> {t(stageLabel(lead.stage))}
                </span>
              </Prop>
              <Prop label={t("Prioritet")}>
                <span className="flex items-center gap-1.5">
                  <Priority score={lead.score} /> {t(priorityLabel(lead.score))} <span className="text-fg-3">{lead.score}</span>
                </span>
              </Prop>
              <Prop label={t("Google")}>
                {lead.rating ? (
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-[#F5B301] text-[#F5B301]" /> {lead.rating.toFixed(1)} <span className="text-fg-3">· {lead.reviews}{lead.lastReview ? ` · ${t("zadnja")} ${fmtAge(lead.lastReview, lang, true)}` : ""}</span>
                  </span>
                ) : (
                  <span className="text-fg-3">{t("Nema ocjena")}</span>
                )}
              </Prop>
              <Prop label={t("Kontakt")}>
                <input
                  value={who[lead.id] ?? lead.contactName ?? ""}
                  onChange={(e) => setWho((f) => ({ ...f, [lead.id]: e.target.value.slice(0, 80) }))}
                  onBlur={(e) => e.target.value !== (lead.contactName ?? "") && saveWho(lead.id, e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                  placeholder={t("ime i uloga")}
                  className="-ml-2 h-7 w-full rounded-md bg-transparent px-2 text-sm text-fg outline-none placeholder:text-fg-4 hover:bg-bg-hover focus:bg-bg-hover"
                  aria-label={t("Kontakt osoba")}
                />
              </Prop>
              <Prop label={t("Vozila")}>
                <input
                  inputMode="numeric"
                  value={fleet[lead.id] ?? (lead.fleetSize ? String(lead.fleetSize) : "")}
                  onChange={(e) => setFleet((f) => ({ ...f, [lead.id]: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                  onBlur={(e) => saveFleet(lead.id, e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                  placeholder={t("upiši tokom poziva")}
                  className="-ml-2 h-7 w-full rounded-md bg-transparent px-2 text-sm text-fg outline-none placeholder:text-fg-4 hover:bg-bg-hover focus:bg-bg-hover"
                  aria-label={t("Broj vozila")}
                />
              </Prop>
              <Prop label={t("Pokušaja")}>{lead.attempts}</Prop>
              {item.due && (
                <Prop label={t("Follow up")}>
                  <span className="font-medium text-alert">{when(lead.nextFollowUp)}</span>
                </Prop>
              )}
            </div>

            <div>
              <h3 className="eyebrow mb-1.5">{t("Zašto zoveš")}</h3>
              <ul className="space-y-1">
                {shownReasons(lead.reasons)
                  .slice(0, 5)
                  .map((r) => (
                    <li key={r.key} className="flex items-center gap-2 text-sm text-fg-2">
                      <span className={clsx("h-1.5 w-1.5 rounded-full", r.tone === "hot" ? "bg-alert" : r.tone === "warm" ? "bg-s-ponuda" : "bg-fg-4")} />
                      {t(r.label)}
                    </li>
                  ))}
              </ul>
            </div>

            {history.length > 0 && (
              <div>
                <h3 className="eyebrow mb-1.5">{t("Prošli put")}</h3>
                <ul className="space-y-2.5">
                  {history.slice(0, 3).map((a) => (
                    <li key={a.id} className="text-sm">
                      <p className="text-fg-2">
                        {t(ACTIVITY_LABEL[a.type])} <span className="text-fg-3">· {ago(a.createdAt)}</span>
                      </p>
                      {a.note && <p className="text-fg-3">{a.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {upcoming.length > 0 && (
              <div className="hidden lg:block">
                <h3 className="eyebrow mb-1.5">{t("Sljedeći")}</h3>
                <ul>
                  {upcoming.map((u, i) => (
                    <li key={u.lead.id}>
                      <button onClick={() => go(index + 1 + i)} className="-mx-2 flex h-8 w-[calc(100%+16px)] items-center gap-2 rounded-md px-2 text-sm text-fg-2 hover:bg-bg-hover">
                        <Avatar name={u.lead.name} size={16} />
                        <span className="truncate">{u.lead.name}</span>
                        <span className="ml-auto text-xs text-fg-3">{u.lead.city}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-col">
          <div id="script" className="flex-1 overflow-y-auto">
            <article key={lead.id} className="mx-auto max-w-[680px] animate-swap px-5 pb-40 pt-8 lg:px-10 lg:py-10">
              <section>
                <p className="eyebrow">{t("Uvod")}</p>
                <p className="mt-2 text-[1rem] leading-[1.75rem] text-fg">{pitch.opener}</p>
              </section>
              <section className="mt-7">
                <p className="eyebrow">{t("Zašto zovem baš vas")}</p>
                <p className="mt-2 text-[1rem] leading-[1.75rem] text-fg">{pitch.hook}</p>
              </section>
              <section className="mt-7">
                <p className="eyebrow">{t("Pitanja")}</p>
                <ul className="mt-2">
                  {pitch.questions.map((q, i) => (
                    <li key={i}>
                      <label className="-mx-2 flex cursor-pointer items-start gap-3 rounded-md px-2 py-1.5 hover:bg-bg-hover">
                        <input
                          type="checkbox"
                          className="mt-[5px] h-3.5 w-3.5 accent-[rgb(var(--lx-fg))]"
                          checked={checked.has(i)}
                          onChange={() =>
                            setChecked((s) => {
                              const n = new Set(s);
                              n.has(i) ? n.delete(i) : n.add(i);
                              return n;
                            })
                          }
                        />
                        <span className={clsx("text-[0.9375rem] leading-6", checked.has(i) ? "text-fg-3 line-through decoration-fg-4" : "text-fg-2")}>{q}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="mt-7">
                <p className="eyebrow">{t("Zatvaranje")}</p>
                <p className="mt-2 border-l-2 border-fg pl-4 text-[1rem] leading-[1.75rem] text-fg">{pitch.close}</p>
              </section>
              <section className="mt-8">
                <p className="eyebrow">{t("Ako kaže")}</p>
                <div className="mt-2 overflow-hidden rounded-lg border border-line">
                  {pitch.objections.map((o, i) => (
                    <div key={i} className="border-b border-line last:border-0">
                      <button onClick={() => setOpenObj(openObj === i ? null : i)} className="flex h-10 w-full items-center gap-2 px-3.5 text-left text-sm text-fg hover:bg-bg-hover" aria-expanded={openObj === i}>
                        <ChevronDown className={clsx("h-3.5 w-3.5 text-fg-3 transition-transform", openObj !== i && "-rotate-90")} />
                        „{o.q}“
                      </button>
                      {openObj === i && <p className="px-3.5 pb-3.5 pl-9 text-[0.9375rem] leading-6 text-fg-2">{o.a}</p>}
                    </div>
                  ))}
                </div>
              </section>
              {lead.website && (
                <a href={lead.website} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm text-fg-3 hover:text-fg">
                  {t("Otvori njihov sajt dok pričaš")} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          </div>

          <div className="fixed inset-x-0 bottom-[calc(56px+env(safe-area-inset-bottom))] z-30 border-t border-line bg-bg lg:sticky lg:bottom-0">
            <div className="mx-auto max-w-[760px] px-4 py-3 lg:px-6">
              <div className="flex gap-1.5 overflow-x-auto">
                {OUTCOMES.map((o) => (
                  <button
                    key={o.type}
                    onClick={() => (outcome === o.type ? setOutcome(null) : pick(o.type))}
                    aria-pressed={outcome === o.type}
                    className={clsx(
                      "inline-flex h-8 shrink-0 items-center gap-2 rounded-md border px-2.5 text-sm transition-colors",
                      outcome === o.type ? "border-fg bg-fg text-bg" : "border-line bg-bg text-fg-2 hover:bg-bg-hover hover:text-fg",
                    )}
                  >
                    <span className={clsx("hidden text-[0.6875rem] tabular-nums sm:inline", outcome === o.type ? "text-bg/60" : "text-fg-4")}>{o.key}</span>
                    {t(o.label)}
                  </button>
                ))}
              </div>
              {outcome && (
                <div className="mt-2.5 animate-in space-y-2.5">
                  <textarea id="call-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("Bilješka: broj vozila, ko odlučuje, šta ga zanima...")} className="field resize-none" />
                  <div className="flex flex-wrap items-center gap-1.5">
                    {outcome !== "nije_zainteresovan" && (
                      <>
                        <span className="mr-1 text-xs text-fg-3">{t(outcome === "zakazan_call" ? "Poziv zakazan za" : "Javi se")}</span>
                        {outcome !== "zakazan_call" &&
                          FOLLOW.map((f) => {
                            const v = toLocalInput(atDays(f.days, 10));
                            return (
                              <button key={t(f.label)} onClick={() => setFollow(v)} className={clsx("h-7 rounded-md border px-2 text-xs", follow === v ? "border-fg-3 bg-bg-hover text-fg" : "border-line text-fg-2 hover:bg-bg-hover")}>
                                {t(f.label)}
                              </button>
                            );
                          })}
                        <input type="datetime-local" aria-label={t("Datum i vrijeme")} value={follow} onChange={(e) => setFollow(e.target.value)} className="field h-7 w-[190px] text-xs" />
                      </>
                    )}
                    {outcome === "poslana_ponuda" && (
                      <input inputMode="numeric" value={deal} onChange={(e) => setDeal(e.target.value.replace(/\D/g, ""))} placeholder={t("Iznos KM")} className="field h-7 w-24 text-xs" aria-label={t("Iznos ponude")} />
                    )}
                    <button onClick={save} disabled={saving} className="btn-solid ml-auto h-8">
                      {t(saving ? "Spremam..." : "Spremi i sljedeći")}
                      <span className="text-[0.6875rem] opacity-60">↵</span>
                    </button>
                  </div>
                </div>
              )}
              {!outcome && callMs !== null && (
                <p className="mt-2 flex animate-in items-center gap-2 text-sm text-fg">
                  <span className="h-1.5 w-1.5 rounded-full bg-s-dobijen" /> {t("Poziv je trajao {d}. Kako je prošao?", { d: fmtDuration(callMs) })}
                </p>
              )}
              {!outcome && callMs === null && (
                <p className="mt-2 hidden items-center gap-3 text-xs text-fg-3 sm:flex">
                  <span className="flex items-center gap-1">
                    <Kbd>1</Kbd> {t("do")} <Kbd>5</Kbd> {t("ishod")}
                  </span>
                  <span className="flex items-center gap-1">
                    <Kbd>S</Kbd> {t("preskoči")}
                  </span>
                  <span className="flex items-center gap-1">
                    <Kbd>←</Kbd>
                    <Kbd>→</Kbd> {t("kretanje")}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
