"use client";
import { useT } from "./I18n";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowDown, ArrowUp, ArrowUpDown, Building2, ChevronRight, Columns3, List, MapPin, Plus, Search, Star } from "lucide-react";
import type { Lead, Stage } from "@/lib/leads/types";
import { STAGES, stageLabel } from "@/lib/leads/config";
import { fmtWhen, isDue, isLate, km } from "@/lib/leads/format";
import { Topbar } from "./Shell";
import { shownReasons } from "@/lib/leads/score";
import Peek from "./Peek";
import { Avatar, Kbd, MenuItem, Popover, Priority, StatusIcon, useToast } from "./ui";

type FSort = "follow" | "score" | "name" | "rating" | "contact" | "created";
const F_LABEL: Record<FSort, string> = { follow: "Po follow upu", score: "Prioritet", name: "Naziv", rating: "Google ocjena", contact: "Zadnji kontakt", created: "Datum dodavanja" };
const F_DIR: Record<FSort, 1 | -1> = { follow: 1, score: -1, name: 1, rating: -1, contact: -1, created: -1 };
const F_GET: Record<Exclude<FSort, "follow">, (l: Lead) => number | string> = {
  score: (l) => l.score,
  name: (l) => l.name.toLowerCase(),
  rating: (l) => (l.rating ?? 0) * 100000 + l.reviews,
  contact: (l) => (l.lastContactAt ? Date.parse(l.lastContactAt) : 0),
  created: (l) => Date.parse(l.createdAt),
};
const byFollow = (a: Lead, b: Lead) => (a.nextFollowUp ? 0 : 1) - (b.nextFollowUp ? 0 : 1) || (a.nextFollowUp ?? "").localeCompare(b.nextFollowUp ?? "");

const LIST_ORDER: Stage[] = ["ponuda", "call", "kontaktiran", "novi", "dobijen", "odbio"];

function FollowUp({ iso }: { iso: string | null }) {
  const { t, lang, when, ago, p } = useT();
  if (!iso) return null;
  return <span className={clsx("whitespace-nowrap text-xs tabular-nums", isLate(iso) ? "font-medium text-alert" : isDue(iso) ? "font-medium text-fg" : "text-fg-3")}>{when(iso)}</span>;
}

export default function Firme({ initial, title, view, filterKey }: { initial: Lead[]; title: string | null; view: "lista" | "tabla"; filterKey: string | null }) {
  const { t, lang, when, ago, p } = useT();
  const router = useRouter();
  const toast = useToast();
  const [leads, setLeads] = useState(initial);
  const [q, setQ] = useState("");
  const [city, setCity] = useState<string | null>(null);
  const [peek, setPeek] = useState<string | null>(null);
  const [cursor, setCursor] = useState(0);
  const [collapsed, setCollapsed] = useState<Set<Stage>>(new Set<Stage>(["odbio"]));
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<Stage | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => setLeads(initial), [initial]);

  const [sort, setSort] = useState<{ key: FSort; dir: 1 | -1 }>({ key: "follow", dir: 1 });
  const cmp = useCallback(
    (a: Lead, b: Lead) => {
      if (sort.key === "follow") return byFollow(a, b) || b.score - a.score;
      const x = F_GET[sort.key](a), y = F_GET[sort.key](b);
      const c = typeof x === "string" ? x.localeCompare(y as string, "bs") : (x as number) - (y as number);
      return c * sort.dir || b.score - a.score;
    },
    [sort],
  );
  const cities = useMemo(() => Array.from(new Set(initial.map((l) => l.city))).sort(), [initial]);
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const shown = useMemo(() => leads.filter((l) => (!q || norm(l.name).includes(norm(q))) && (!city || l.city === city)), [leads, q, city]);

  const groups = useMemo(
    () =>
      LIST_ORDER.map((st) => ({
        stage: st,
        items: shown
          .filter((l) => l.stage === st)
          .sort(cmp),
      })).filter((g) => g.items.length),
    [shown, cmp],
  );
  const flat = useMemo(() => groups.flatMap((g) => (collapsed.has(g.stage) ? [] : g.items)), [groups, collapsed]);

  const onChange = useCallback((l: Lead | null, id: string) => {
    setLeads((ls) => (l ? ls.map((x) => (x.id === id ? l : x)) : ls.filter((x) => x.id !== id)));
    if (!l) setPeek(null);
  }, []);

  useEffect(() => {
    if (view !== "lista") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, select") || e.metaKey || e.ctrlKey) return;
      if (e.key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        setCursor((c) => Math.min(c + 1, flat.length - 1));
      } else if (e.key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        setCursor((c) => Math.max(c - 1, 0));
      } else if (e.key === "Enter" && flat[cursor]) {
        setPeek(flat[cursor].id);
      } else if (e.key === "/") {
        e.preventDefault();
        document.getElementById("firme-q")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flat, cursor, view]);

  useEffect(() => {
    if (peek) {
      const idx = flat.findIndex((l) => l.id === peek);
      if (idx >= 0) setCursor(idx);
    }
  }, [peek, flat]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-row="${cursor}"]`)?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  async function move(id: string, stage: Stage) {
    const lead = leads.find((l) => l.id === id);
    if (!lead || lead.stage === stage) return;
    const from = lead.stage;
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, stage } : l)));
    setFlash(id);
    const res = await fetch(`/api/admin/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ stage }) });
    if (!res.ok) {
      setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, stage: from } : l)));
      return toast(t("Premještanje nije uspjelo."));
    }
    const act = await fetch(`/api/admin/leads/${id}/activity`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: stage === "dobijen" ? "dobijen" : "faza", note: `Iz faze ${stageLabel(from)} u fazu ${stageLabel(stage)}` }),
    }).then((r) => (r.ok ? r.json() : null));
    toast(`${lead.name}: ${t(stageLabel(stage))}`, {
      action: {
        label: t("Poništi"),
        run: async () => {
          setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, stage: from } : l)));
          await fetch(`/api/admin/leads/${id}/undo`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ activityId: act?.activity?.id, prev: { ...(act?.prev ?? {}), stage: from } }) });
          router.refresh();
        },
      },
    });
    router.refresh();
  }

  const base = filterKey ? `/admin/firme?f=${filterKey}&` : "/admin/firme?";
  let rowIndex = -1;

  return (
    <>
      <Topbar crumbs={title ? [{ label: t("Firme"), href: "/admin/firme", icon: <Building2 className="h-4 w-4" /> }, { label: t(title) }] : [{ label: t("Firme"), icon: <Building2 className="h-4 w-4" /> }]}>
        <div className="hidden rounded-md border border-line p-0.5 sm:flex">
          <Link href={`${base}view=lista`} className={clsx("flex h-6 items-center gap-1.5 rounded px-2 text-xs", view === "lista" ? "bg-bg-hover font-medium text-fg" : "text-fg-3 hover:text-fg")}>
            <List className="h-3.5 w-3.5" /> {t("Lista")}
          </Link>
          <Link href={`${base}view=tabla`} className={clsx("flex h-6 items-center gap-1.5 rounded px-2 text-xs", view === "tabla" ? "bg-bg-hover font-medium text-fg" : "text-fg-3 hover:text-fg")}>
            <Columns3 className="h-3.5 w-3.5" /> {t("Tabla")}
          </Link>
        </div>
        <Link href="/admin/pretraga" className="btn">
          <Plus /> <span className="hidden sm:inline">{t("Dodaj firme")}</span>
        </Link>
      </Topbar>

      <div className="flex h-11 items-center gap-2 border-b border-line px-4 lg:px-5">
        <div className="relative w-56">
          <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-3" />
          <input id="firme-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Filtriraj po nazivu")} className="field h-7 border-transparent bg-transparent pl-7 hover:border-line focus:border-line" aria-label={t("Filtriraj po nazivu")} />
        </div>
        <Popover
          width={200}
          trigger={(_, toggle) => (
            <button onClick={toggle} className={clsx("flex h-7 items-center gap-1.5 rounded-md border border-dashed px-2 text-xs transition-colors", city ? "border-line bg-bg-hover text-fg" : "border-line-strong text-fg-3 hover:text-fg")}>
              <MapPin className="h-3.5 w-3.5" /> {city ?? t("Grad")}
            </button>
          )}
        >
          {(close) => (
            <>
              <MenuItem
                active={!city}
                onClick={() => {
                  setCity(null);
                  close();
                }}
              >
                {t("Svi gradovi")}
              </MenuItem>
              {cities.map((c) => (
                <MenuItem
                  key={c}
                  active={city === c}
                  onClick={() => {
                    setCity(c);
                    close();
                  }}
                  hint={<span className="text-xs tabular-nums text-fg-3">{initial.filter((l) => l.city === c).length}</span>}
                >
                  {c}
                </MenuItem>
              ))}
            </>
          )}
        </Popover>
        <Popover
          width={220}
          trigger={(_, toggle) => (
            <button onClick={toggle} className={clsx("flex h-7 items-center gap-1.5 rounded-md border border-dashed px-2 text-xs transition-colors", sort.key !== "follow" ? "border-line bg-bg-hover text-fg" : "border-line-strong text-fg-3 hover:text-fg")}>
              {sort.key === "follow" ? <ArrowUpDown className="h-3.5 w-3.5" /> : sort.dir === 1 ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />}
              {sort.key === "follow" ? t("Sortiraj") : t(F_LABEL[sort.key])}
            </button>
          )}
        >
          {(close) => (
            <>
              {(Object.keys(F_LABEL) as FSort[]).map((k) => (
                <MenuItem
                  key={k}
                  active={sort.key === k}
                  onClick={() => {
                    setSort((c) => (c.key === k && k !== "follow" ? { key: k, dir: (c.dir * -1) as 1 | -1 } : { key: k, dir: F_DIR[k] }));
                    close();
                  }}
                  hint={sort.key === k && k !== "follow" ? <span className="text-xs text-fg-3">{sort.dir === 1 ? "↑" : "↓"}</span> : undefined}
                >
                  {t(F_LABEL[k])}
                </MenuItem>
              ))}
            </>
          )}
        </Popover>
        <span className="ml-auto hidden items-center gap-3 text-xs text-fg-3 md:flex">
          {view === "lista" && (
            <>
              <span className="flex items-center gap-1"><Kbd>J</Kbd><Kbd>K</Kbd> {t("kretanje")}</span>
              <span className="flex items-center gap-1"><Kbd>↵</Kbd> {t("otvori")}</span>
            </>
          )}
          <span className="tabular-nums">{p(shown.length, ["firma", "firme", "firmi"], ["company", "companies"])}</span>
        </span>
      </div>

      {view === "lista" ? (
        <div ref={listRef} className={clsx("pb-10 transition-[padding]", peek && "lg:pr-[560px]")}>
          {groups.length === 0 && (
            <div className="px-5 py-20 text-center">
              <p className="text-sm font-medium text-fg">{t("Nema firmi u ovom pogledu")}</p>
              <p className="mt-1 text-sm text-fg-3">{t("Dodaj nove iz pretrage.")}</p>
              <Link href="/admin/pretraga" className="btn mt-4">
                <Search /> {t("Pretraga")}
              </Link>
            </div>
          )}
          {groups.map((g) => {
            const isCol = collapsed.has(g.stage);
            const sum = g.items.reduce((a, l) => a + (l.dealValue ?? 0), 0);
            return (
              <section key={g.stage}>
                <button
                  onClick={() =>
                    setCollapsed((c) => {
                      const n = new Set(c);
                      n.has(g.stage) ? n.delete(g.stage) : n.add(g.stage);
                      return n;
                    })
                  }
                  className="sticky top-12 z-10 flex h-9 w-full items-center gap-2 border-b border-line bg-bg-subtle px-4 text-left text-sm lg:px-5"
                  aria-expanded={!isCol}
                >
                  <ChevronRight className={clsx("h-3.5 w-3.5 text-fg-3 transition-transform", !isCol && "rotate-90")} />
                  <StatusIcon stage={g.stage} />
                  <span className="font-medium text-fg">{t(stageLabel(g.stage))}</span>
                  <span className="tabular-nums text-fg-3">{g.items.length}</span>
                  {sum > 0 && <span className="ml-auto text-xs tabular-nums text-fg-3">{km(sum)}</span>}
                </button>
                {!isCol &&
                  g.items.map((l) => {
                    rowIndex++;
                    const idx = rowIndex;
                    const reason = shownReasons(l.reasons)[0];
                    return (
                      <div
                        key={l.id}
                        data-row={idx}
                        role="button"
                        tabIndex={-1}
                        onClick={() => {
                          setCursor(idx);
                          setPeek(l.id);
                        }}
                        onMouseMove={() => cursor !== idx && setCursor(idx)}
                        className={clsx(
                          "group flex h-11 cursor-default items-center gap-3 border-b border-line px-4 text-sm lg:px-5",
                          idx === cursor ? "bg-bg-hover" : "",
                          peek === l.id && "bg-bg-hover shadow-[inset_2px_0_0_rgb(var(--lx-fg))]",
                        )}
                      >
                        <Priority score={l.score} />
                        <StatusIcon stage={l.stage} />
                        <Avatar name={l.name} />
                        <span className="min-w-0 truncate font-medium text-fg">{l.name}</span>
                        {l.source === "sajt" && <span className="shrink-0 rounded border border-alert/30 px-1.5 text-[11px] font-medium leading-[18px] text-alert">{t("Sa sajta")}</span>}
                        <span className="hidden shrink-0 text-fg-3 sm:inline">{l.city}</span>
                        {reason && !peek && <span className="hidden min-w-0 truncate text-fg-3 xl:inline">· {t(reason.label)}</span>}
                        <span className="ml-auto flex shrink-0 items-center gap-4">
                          {l.dealValue && !peek ? <span className="hidden text-xs tabular-nums text-fg-2 md:inline">{km(l.dealValue)}</span> : null}
                          {l.rating ? (
                            <span className="hidden w-14 items-center justify-end gap-1 text-xs tabular-nums text-fg-3 md:flex">
                              <Star className="h-3 w-3" /> {l.rating.toFixed(1)}
                            </span>
                          ) : (
                            <span className="hidden w-14 md:block" />
                          )}
                          <span className="w-[86px] text-right">
                            <FollowUp iso={l.stage === "dobijen" || l.stage === "odbio" ? null : l.nextFollowUp} />
                          </span>
                        </span>
                      </div>
                    );
                  })}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto px-4 py-4 lg:px-5">
          <div className="grid min-w-[1140px] grid-cols-6 gap-3">
            {STAGES.map((s) => {
              const col = shown.filter((l) => l.stage === s.key).sort(cmp);
              const sum = col.reduce((a, l) => a + (l.dealValue ?? 0), 0);
              return (
                <div
                  key={s.key}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setOver(s.key);
                  }}
                  onDragLeave={() => setOver(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setOver(null);
                    if (drag) move(drag, s.key);
                    setDrag(null);
                  }}
                  className={clsx("flex min-h-[calc(100vh-150px)] flex-col rounded-lg transition-colors", over === s.key ? "bg-bg-hover" : "bg-bg-subtle")}
                >
                  <div className="flex h-10 items-center gap-2 px-3 text-sm">
                    <StatusIcon stage={s.key} />
                    <span className="font-medium text-fg">{t(s.label)}</span>
                    <span className="tabular-nums text-fg-3">{col.length}</span>
                    {sum > 0 && <span className="ml-auto text-xs tabular-nums text-fg-3">{km(sum)}</span>}
                  </div>
                  <div className="space-y-1.5 px-1.5 pb-2">
                    {col.map((l) => (
                      <div
                        key={l.id}
                        draggable
                        onDragStart={() => setDrag(l.id)}
                        onDragEnd={() => setDrag(null)}
                        onClick={() => setPeek(l.id)}
                        className={clsx("cursor-grab rounded-md border border-line bg-bg p-2.5 shadow-card transition hover:border-line-strong active:cursor-grabbing", drag === l.id && "rotate-1 opacity-40", peek === l.id && "border-fg-3", flash === l.id && "animate-flash")}
                      >
                        <div className="flex items-center gap-2">
                          <Avatar name={l.name} size={18} />
                          <span className="truncate text-sm font-medium text-fg">{l.name}</span>
                        </div>
                        <p className="mt-1 truncate text-xs text-fg-3">
                          {l.city}
                          {l.fleetSize ? ` · ${p(l.fleetSize, ["vozilo", "vozila", "vozila"], ["vehicle", "vehicles"])}` : ""}
                        </p>
                        <div className="mt-2.5 flex items-center gap-2">
                          <Priority score={l.score} />
                          {l.dealValue ? <span className="rounded border border-line px-1.5 text-[11px] leading-[18px] tabular-nums text-fg-2">{km(l.dealValue)}</span> : null}
                          <span className="ml-auto">
                            <FollowUp iso={s.key === "dobijen" || s.key === "odbio" ? null : l.nextFollowUp} />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <Peek id={peek} onClose={() => setPeek(null)} onChange={onChange} />
    </>
  );
}
