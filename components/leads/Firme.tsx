"use client";
import { useT } from "./I18n";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowDown, ArrowUp, ArrowUpDown, Bookmark, Building2, ChevronDown, ChevronRight, Columns3, List, MapPin, Plus, Search, Star, X } from "lucide-react";
import type { Lead, Stage } from "@/lib/leads/types";
import { STAGES, stageLabel } from "@/lib/leads/config";
import { fmtWhen, isDue, isLate, km } from "@/lib/leads/format";
import { Topbar } from "./Shell";
import { shownReasons } from "@/lib/leads/score";
import Peek from "./Peek";
import { Avatar, Kbd, MenuItem, Popover, Priority, ReviewWhen, StatusIcon, useToast, weighted } from "./ui";

type FSort = "follow" | "score" | "name" | "city" | "site" | "rating" | "reviews" | "last" | "fleet" | "deal" | "contact" | "created";
const F_LABEL: Record<FSort, string> = {
  follow: "Po follow upu",
  score: "Prioritet",
  name: "Naziv",
  city: "Grad",
  site: "Sajt",
  rating: "Google ocjena",
  reviews: "Broj recenzija",
  last: "Zadnja recenzija",
  fleet: "Broj vozila",
  deal: "Vrijednost",
  contact: "Zadnji kontakt",
  created: "Datum dodavanja",
};
const F_DIR: Record<FSort, 1 | -1> = { follow: 1, score: -1, name: 1, city: 1, site: 1, rating: -1, reviews: -1, last: -1, fleet: -1, deal: -1, contact: -1, created: -1 };
const siteRank = (l: Lead) => (!l.website ? 0 : l.signals?.socialOnly ? 1 : l.reasons.some((x) => x.key === "broken") ? 2 : 3);
const F_GET: Record<Exclude<FSort, "follow">, (l: Lead) => number | string> = {
  score: (l) => l.score,
  name: (l) => l.name.toLowerCase(),
  city: (l) => l.city.toLowerCase(),
  site: siteRank,
  rating: (l) => weighted(l.rating, l.reviews),
  reviews: (l) => l.reviews,
  last: (l) => (l.lastReview ? Date.parse(l.lastReview) : 0),
  fleet: (l) => l.fleetSize ?? -1,
  deal: (l) => l.dealValue ?? -1,
  contact: (l) => (l.lastContactAt ? Date.parse(l.lastContactAt) : 0),
  created: (l) => Date.parse(l.createdAt),
};
const COLS = "grid-cols-[16px_60px_20px_minmax(0,1fr)_80px] md:grid-cols-[16px_72px_20px_minmax(0,1fr)_120px_96px_86px] xl:grid-cols-[16px_72px_20px_minmax(0,1fr)_120px_140px_96px_64px_86px] min-[1380px]:grid-cols-[16px_72px_20px_minmax(0,1fr)_120px_150px_100px_70px_96px_100px_86px]";
const COLS_PEEK = "grid-cols-[16px_72px_20px_minmax(0,1fr)_86px]";

const byFollow = (a: Lead, b: Lead) => (a.nextFollowUp ? 0 : 1) - (b.nextFollowUp ? 0 : 1) || (a.nextFollowUp ?? "").localeCompare(b.nextFollowUp ?? "");

const LIST_ORDER: Stage[] = ["ponuda", "call", "kontaktiran", "izdvojen", "novi", "dobijen", "odbio"];

function SortHead({ k, sort, onSort, children, className }: { k: FSort; sort: { key: FSort; dir: 1 | -1 }; onSort: (k: FSort) => void; children: React.ReactNode; className?: string }) {
  const on = sort.key === k && k !== "follow";
  return (
    <button onClick={() => onSort(k)} className={clsx("group/h flex h-6 min-w-0 items-center gap-1 rounded text-left transition-colors hover:text-fg", on && "text-fg", className)}>
      <span className="truncate">{children}</span>
      {on ? (sort.dir === 1 ? <ArrowUp className="h-3 w-3 shrink-0" /> : <ArrowDown className="h-3 w-3 shrink-0" />) : k !== "follow" && <ArrowDown className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover/h:opacity-40" />}
    </button>
  );
}

function SiteCell({ l }: { l: Lead }) {
  const { t } = useT();
  const r = siteRank(l);
  if (r < 3)
    return (
      <span className="inline-flex h-5 max-w-full items-center rounded border border-alert/25 bg-alert/[.06] px-1.5 text-xs text-alert">
        <span className="truncate">{t(r === 0 ? "Nema sajta" : r === 1 ? "Samo FB ili IG" : "Ne radi")}</span>
      </span>
    );
  const host = l.website!.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
  return (
    <a href={l.website!} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="block truncate text-xs text-fg-2 hover:text-fg">
      {host}
    </a>
  );
}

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
  const [sel, setSel] = useState<Set<string>>(new Set());
  const toggleSel = (id: string) => setSel((x) => { const n = new Set(x); n.has(id) ? n.delete(id) : n.add(id); return n; });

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
  const sortBy = (k: FSort) =>
    setSort((c) => (c.key !== k ? { key: k, dir: F_DIR[k] } : c.dir === F_DIR[k] ? { key: k, dir: (c.dir * -1) as 1 | -1 } : { key: "follow", dir: 1 }));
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

  async function bulkMove(stage: Stage) {
    const ids = Array.from(sel);
    const res = await Promise.all(
      ids.map((id) =>
        fetch(`/api/admin/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ stage }) })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
      ),
    );
    const ok = res.filter(Boolean).map((r) => (r as { lead: Lead }).lead);
    setLeads((ls) => ls.map((l) => ok.find((o) => o.id === l.id) ?? l));
    setSel(new Set());
    toast(lang === "en" ? `${ok.length} moved to ${t(stageLabel(stage))}` : `${p(ok.length, ["firma prebačena", "firme prebačene", "firmi prebačeno"], ["", ""])}: ${t(stageLabel(stage))}`);
    router.refresh();
  }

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
      } else if (e.key === "x" && flat[cursor]) {
        toggleSel(flat[cursor].id);
      } else if (e.key === "Enter" && flat[cursor]) {
        setPeek(flat[cursor].id);
      } else if (e.key === "/") {
        e.preventDefault();
        document.getElementById("firme-q")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flat, cursor, view, sel, peek]);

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
        <div ref={listRef} className={clsx("pb-10 transition-[padding]", peek && "lg:pr-[35rem]")}>
          {groups.length === 0 && (
            <div className="px-5 py-20 text-center">
              <p className="text-sm font-medium text-fg">{t("Nema firmi u ovom pogledu")}</p>
              <p className="mt-1 text-sm text-fg-3">{t("Dodaj nove iz pretrage.")}</p>
              <Link href="/admin/pretraga" className="btn mt-4">
                <Search /> {t("Pretraga")}
              </Link>
            </div>
          )}
          {groups.length > 0 && (
            <div role="row" className={clsx("sticky top-12 z-20 grid h-8 items-center gap-x-3 border-b border-line bg-bg px-4 text-xs text-fg-3 lg:px-5", peek ? COLS_PEEK : COLS)}>
              <input
                type="checkbox"
                className="h-3.5 w-3.5 accent-[rgb(var(--lx-fg))]"
                aria-label={t("Označi sve")}
                checked={flat.length > 0 && flat.every((l) => sel.has(l.id))}
                onChange={() => setSel(flat.every((l) => sel.has(l.id)) ? new Set() : new Set(flat.map((l) => l.id)))}
              />
              <SortHead k="score" sort={sort} onSort={sortBy}>{t("Prioritet")}</SortHead>
              <span />
              <SortHead k="name" sort={sort} onSort={sortBy}>{t("Firma")}</SortHead>
              {!peek && (
                <>
                  <SortHead k="city" sort={sort} onSort={sortBy} className="hidden md:flex">{t("Grad")}</SortHead>
                  <SortHead k="site" sort={sort} onSort={sortBy} className="hidden xl:flex">{t("Sajt")}</SortHead>
                  <SortHead k="rating" sort={sort} onSort={sortBy} className="hidden md:flex">Google</SortHead>
                  <SortHead k="fleet" sort={sort} onSort={sortBy} className="hidden justify-end xl:flex">{t("Vozila")}</SortHead>
                  <SortHead k="deal" sort={sort} onSort={sortBy} className="hidden justify-end min-[1380px]:flex">{t("Vrijednost")}</SortHead>
                  <SortHead k="contact" sort={sort} onSort={sortBy} className="hidden min-[1380px]:flex">{t("Kontakt")}</SortHead>
                </>
              )}
              <SortHead k="follow" sort={sort} onSort={sortBy} className="justify-end">{t("Follow up")}</SortHead>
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
                  className="sticky top-20 z-10 flex h-9 w-full items-center gap-2 border-b border-line bg-bg-subtle px-4 text-left text-sm lg:px-5"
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
                    const reason = shownReasons(l.reasons).find((x) => !["no-site", "broken", "social-only"].includes(x.key)) ?? null;
                    const siteReason = shownReasons(l.reasons).find((x) => ["no-site", "broken", "social-only"].includes(x.key)) ?? null;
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
                          "group grid h-14 cursor-default items-center gap-x-3 border-b border-line px-4 text-sm lg:px-5",
                          peek ? COLS_PEEK : COLS,
                          sel.has(l.id) ? "bg-s-izdvojen/[.06]" : idx === cursor ? "bg-bg-hover" : "",
                          peek === l.id && "bg-bg-hover shadow-[inset_2px_0_0_rgb(var(--lx-fg))]",
                        )}
                      >
                        <input
                          type="checkbox"
                          className="h-3.5 w-3.5 accent-[rgb(var(--lx-fg))]"
                          aria-label={t("Označi {name}", { name: l.name })}
                          checked={sel.has(l.id)}
                          onClick={(e) => e.stopPropagation()}
                          onChange={() => toggleSel(l.id)}
                        />
                        <Priority score={l.score} showNumber />
                        <StatusIcon stage={l.stage} />
                        <div className="flex min-w-0 items-center gap-2.5">
                          <Avatar name={l.name} size={26} />
                          <div className="min-w-0">
                            <div className="flex min-w-0 items-center gap-2">
                              <span className="truncate font-medium leading-5 text-fg" title={l.name}>{l.name}</span>
                              {l.source === "sajt" && <span className="shrink-0 rounded border border-alert/30 px-1.5 text-[0.6875rem] font-medium leading-[1.125rem] text-alert">{t("Sa sajta")}</span>}
                            </div>
                            <p className="truncate text-xs leading-4 text-fg-3">
                              {l.phone ? <span className="tabular-nums">{l.phone}</span> : <span className="text-fg-4">{t("Nema broja")}</span>}
                              <span className="md:hidden"> · {l.city}</span>
                              {siteReason && <span className="xl:hidden"> · {t(siteReason.label)}</span>}
                              {reason && <span className="hidden md:inline"> · {t(reason.label)}</span>}
                            </p>
                          </div>
                        </div>
                        {!peek && (
                          <>
                            <span className="hidden truncate text-fg-2 md:block" title={l.city}>{l.city}</span>
                            <span className="hidden min-w-0 xl:block"><SiteCell l={l} /></span>
                            <span className="hidden min-w-0 flex-col justify-center text-xs tabular-nums md:flex">
                              {l.rating ? (
                                <span className="flex items-center gap-1 leading-5">
                                  <Star className="h-3 w-3 fill-[#F5B301] text-[#F5B301]" />
                                  <span className="text-fg">{l.rating.toFixed(1)}</span>
                                  <span className="text-fg-3">({l.reviews})</span>
                                </span>
                              ) : (
                                <span className="text-fg-4">{t("nema")}</span>
                              )}
                              {l.reviews > 0 && <ReviewWhen iso={l.lastReview} className="block leading-4" />}
                            </span>
                            <span className={clsx("hidden text-right tabular-nums xl:block", l.fleetSize ? "text-fg" : "text-fg-4")}>{l.fleetSize ?? "?"}</span>
                            <span className={clsx("hidden text-right text-xs tabular-nums min-[1380px]:block", l.dealValue ? "text-fg-2" : "text-fg-4")}>{l.dealValue ? km(l.dealValue) : ""}</span>
                            <span className="hidden truncate text-xs text-fg-3 min-[1380px]:block">{l.lastContactAt ? ago(l.lastContactAt) : <span className="text-fg-4">{t("nije")}</span>}</span>
                          </>
                        )}
                        <span className="text-right">
                          <FollowUp iso={l.stage === "dobijen" || l.stage === "odbio" ? null : l.nextFollowUp} />
                        </span>
                      </div>
                    );
                  })}
              </section>
            );
          })}
        </div>
      ) : null}
      {view === "lista" && sel.size > 0 && (
        <div className="fixed inset-x-0 bottom-20 z-40 flex justify-center px-4 lg:bottom-6 lg:pl-[14.5rem]">
          <div className="flex animate-in items-center gap-1 rounded-xl bg-bg-panel p-1.5 pl-4 text-sm shadow-pop">
            <span className="mr-2 tabular-nums text-fg-2">{t("Odabrano: {n}", { n: sel.size })}</span>
            <button onClick={() => bulkMove("izdvojen")} className="btn-solid">
              <Bookmark /> {t("Izdvoji")}
            </button>
            <Popover
              width={190}
              align="right"
              up
              trigger={(_, toggle) => (
                <button onClick={toggle} className="btn">
                  {t("Prebaci u")} <ChevronDown className="text-fg-3" />
                </button>
              )}
            >
              {(close) => (
                <>
                  {STAGES.map((st) => (
                    <MenuItem
                      key={st.key}
                      onClick={() => {
                        close();
                        bulkMove(st.key);
                      }}
                    >
                      <span className="flex items-center gap-2"><StatusIcon stage={st.key} /> {t(st.label)}</span>
                    </MenuItem>
                  ))}
                </>
              )}
            </Popover>
            <button onClick={() => setSel(new Set())} className="btn-ghost w-8 px-0" aria-label={t("Poništi odabir")}>
              <X />
            </button>
          </div>
        </div>
      )}
      {view === "tabla" && (
        <div className="overflow-x-auto px-4 py-4 lg:px-5">
          <div className="grid min-w-[82.5rem] grid-cols-7 gap-3">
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
                          {l.dealValue ? <span className="rounded border border-line px-1.5 text-[0.6875rem] leading-[1.125rem] tabular-nums text-fg-2">{km(l.dealValue)}</span> : null}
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
