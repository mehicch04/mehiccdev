"use client";
import { useT } from "./I18n";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowDown, ArrowUp, ArrowUpDown, Bookmark, ArrowUpRight, Check, ChevronDown, Loader2, MapPin, Plus, Search, Star, Tag, X } from "lucide-react";
import { CITIES, NICHES, nicheByKey } from "@/lib/leads/config";
import type { ScoredPlace } from "@/lib/leads/types";
import { Topbar } from "@/components/leads/Shell";
import { shownReasons } from "@/lib/leads/score";
import { Avatar, MenuItem, Popover, Priority, ReviewWhen, useToast, weighted } from "@/components/leads/ui";

type Result = ScoredPlace & { inList: boolean };
type Filter = "nove" | "vruce" | "bez-sajta" | "sve";
const KEY = "leads:search:v2";

const SITE_KEYS = new Set(["no-site", "broken"]);

type SortKey = "score" | "name" | "city" | "rating" | "reviews" | "last" | "site";
const FIRST_DIR: Record<SortKey, 1 | -1> = { score: -1, name: 1, city: 1, rating: -1, reviews: -1, last: -1, site: 1 };
const SORT_LABEL: Record<SortKey, string> = { score: "Prioritet", name: "Naziv", city: "Grad", rating: "Google ocjena", reviews: "Broj recenzija", last: "Zadnja recenzija", site: "Sajt" };
const siteRank = (r: ScoredPlace) => (!r.website ? 0 : r.signals.socialOnly ? 1 : r.reasons.some((x) => x.key === "broken") ? 2 : 3);
const SORTERS: Record<SortKey, (r: ScoredPlace) => number | string> = {
  score: (r) => r.score,
  name: (r) => r.name.toLowerCase(),
  city: (r) => r.city.toLowerCase(),
  rating: (r) => weighted(r.rating, r.reviews),
  reviews: (r) => r.reviews,
  last: (r) => (r.lastReview ? Date.parse(r.lastReview) : 0),
  site: siteRank,
};

function Pill({ children, hot, className }: { children: React.ReactNode; hot?: boolean; className?: string }) {
  return (
    <span className={clsx("inline-flex h-5 max-w-full shrink-0 items-center truncate rounded border px-1.5 text-xs leading-none", hot ? "border-alert/25 bg-alert/[.06] text-alert" : "border-line bg-bg-subtle text-fg-2", className)}>
      <span className="truncate">{children}</span>
    </span>
  );
}

export default function Pretraga() {
  const { t, lang, when, ago, p } = useT();
  const router = useRouter();
  const toast = useToast();
  const [niche, setNiche] = useState("rent-a-car");
  const [custom, setCustom] = useState("");
  const [cities, setCities] = useState<string[]>(["Sarajevo", "Mostar", "Banja Luka"]);
  const [results, setResults] = useState<Result[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("nove");
  const adding = useRef(new Set<string>());
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 } | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [progress, setProgress] = useState<Record<string, "wait" | "run" | "err" | number>>({});

  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      if (s) {
        setNiche(s.niche);
        setCities(s.cities);
        setResults(s.results);
        setCustom(s.custom ?? "");
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!results) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ niche, cities, results, custom }));
    } catch {}
  }, [results, niche, cities, custom]);

  async function run() {
    if (!cities.length) return setError(t("Izaberi barem jedan grad."));
    setBusy(true);
    setError(null);
    setSelected(new Set());
    setFilter("nove");
    const list = [...cities];
    const pages = list.length > 4 ? 1 : 3;
    const merged = new Map<string, Result>();
    setProgress(Object.fromEntries(list.map((c) => [c, "wait"])));
    setResults(null);
    let next = 0;
    let failed = 0;
    const worker = async () => {
      while (next < list.length) {
        const c = list[next++];
        setProgress((p) => ({ ...p, [c]: "run" }));
        try {
          const res = await fetch("/api/admin/leads/search", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ niche, cities: [c], custom, pages }) });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error ?? "Greška");
          for (const r of data.results as Result[]) if (!merged.has(r.placeId)) merged.set(r.placeId, r);
          setResults(Array.from(merged.values()).sort((x, y) => y.score - x.score));
          setProgress((p) => ({ ...p, [c]: (data.results as Result[]).length }));
        } catch (e) {
          failed++;
          setProgress((p) => ({ ...p, [c]: "err" }));
          setError(e instanceof Error ? t(e.message) : t("Pretraga nije uspjela."));
        }
      }
    };
    await Promise.all([worker(), worker()]);
    if (!merged.size) setResults(failed ? null : []);
    setBusy(false);
  }

  const counts = useMemo(() => {
    const r = results ?? [];
    const fresh = r.filter((x) => !x.inList);
    return {
      nove: fresh.length,
      vruce: fresh.filter((x) => x.score >= 55).length,
      "bez-sajta": fresh.filter((x) => !x.website || x.signals.socialOnly).length,
      sve: r.length,
    };
  }, [results]);

  const shown = useMemo(() => {
    const r = results ?? [];
    const fresh = r.filter((x) => !x.inList);
    const list = filter === "sve" ? r : filter === "vruce" ? fresh.filter((x) => x.score >= 55) : filter === "bez-sajta" ? fresh.filter((x) => !x.website || x.signals.socialOnly) : fresh;
    if (!sort) return list;
    const get = SORTERS[sort.key];
    return [...list].sort((x, y) => {
      const a = get(x), b = get(y);
      const c = typeof a === "string" ? a.localeCompare(b as string, "bs") : (a as number) - (b as number);
      return c * sort.dir || y.score - x.score;
    });
  }, [results, filter, sort]);

  const sortBy = (key: SortKey) =>
    setSort((cur) => (!cur || cur.key !== key ? { key, dir: FIRST_DIR[key] } : cur.dir === FIRST_DIR[key] ? { key, dir: (cur.dir * -1) as 1 | -1 } : null));
  const Head = ({ k, children, className }: { k: SortKey; children: React.ReactNode; className?: string }) => {
    const on = sort?.key === k;
    return (
      <th className={clsx("font-normal", className)} aria-sort={on ? (sort!.dir === 1 ? "ascending" : "descending") : "none"}>
        <button onClick={() => sortBy(k)} className={clsx("group/h -ml-1.5 inline-flex h-6 items-center gap-1 rounded px-1.5 transition-colors hover:bg-bg-hover hover:text-fg", on && "text-fg")}>
          {children}
          {on ? (sort!.dir === 1 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />) : <ArrowDown className="h-3 w-3 opacity-0 transition-opacity group-hover/h:opacity-40" />}
        </button>
      </th>
    );
  };

  const selectable = shown.filter((r) => !r.inList);
  const allSel = selectable.length > 0 && selectable.every((r) => selected.has(r.placeId));

  async function add(ids: string[], stage: "novi" | "izdvojen" = "novi") {
    if (!results || !ids.length) return;
    const places = results.filter((r) => ids.includes(r.placeId) && !r.inList && !adding.current.has(r.placeId));
    if (!places.length) return;
    places.forEach((r) => adding.current.add(r.placeId));
    const res = await fetch("/api/admin/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ places, stage }) }).catch(() => null);
    const data = ((await res?.json().catch(() => null)) ?? {}) as { created?: { id: string; website: string | null }[]; error?: string };
    if (!res?.ok) {
      places.forEach((r) => adding.current.delete(r.placeId));
      return toast(t(data.error ?? "Dodavanje nije uspjelo."));
    }
    setResults((rs) => rs!.map((r) => (ids.includes(r.placeId) ? { ...r, inList: true } : r)));
    setSelected(new Set());
    const created = data.created ?? [];
    toast(lang === "en" ? `${created.length} ${created.length === 1 ? "company" : "companies"} added to ${stage === "izdvojen" ? "shortlist" : "calls"}` : `${p(created.length, ["firma dodana", "firme dodane", "firmi dodano"], ["", ""])} ${stage === "izdvojen" ? "u izdvojene" : "u pozive"}`);
    router.refresh();
    const withSite = created.filter((c) => c.website);
    let i = 0;
    const worker = async () => {
      while (i < withSite.length) {
        const c = withSite[i++];
        await fetch(`/api/admin/leads/${c.id}/speed`, { method: "POST" }).catch(() => null);
      }
    };
    void Promise.all([worker(), worker()]);
  }

  return (
    <>
      <Topbar crumbs={[{ label: t("Pretraga"), icon: <Search className="h-4 w-4" /> }]}>
        {results && counts.nove < counts.sve && (
          <Link href="/admin/pozivi" className="btn">
            {t("Na pozive")}
          </Link>
        )}
      </Topbar>

      <div className="border-b border-line px-4 py-4 lg:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <Popover
            width={240}
            trigger={(_, toggle) => (
              <button onClick={toggle} className="btn">
                <Tag className="text-fg-3" /> {t(nicheByKey(niche).label)} <ChevronDown className="text-fg-3" />
              </button>
            )}
          >
            {(close) =>
              NICHES.filter((n) => !n.hidden).map((n) => (
                <MenuItem
                  key={n.key}
                  active={niche === n.key}
                  onClick={() => {
                    setNiche(n.key);
                    close();
                  }}
                  hint={niche === n.key ? <Check className="h-3.5 w-3.5" /> : undefined}
                >
                  {t(n.label)}
                </MenuItem>
              ))
            }
          </Popover>

          <Popover
            width={260}
            trigger={(_, toggle) => (
              <button onClick={toggle} className="btn">
                <MapPin className="text-fg-3" />
                {cities.length === 0 ? t("Izaberi gradove") : cities.length === CITIES.length ? t("Cijela BiH") : cities.length <= 2 ? cities.join(", ") : `${cities.slice(0, 2).join(", ")} +${cities.length - 2}`}
                <ChevronDown className="text-fg-3" />
              </button>
            )}
          >
            {() => (
              <>
                <div className="flex gap-1 border-b border-line p-1 pb-1.5">
                  <button onClick={() => setCities(CITIES)} className="btn-ghost h-7 flex-1 text-xs">{t("Cijela BiH")}</button>
                  <button onClick={() => setCities([])} className="btn-ghost h-7 flex-1 text-xs">{t("Očisti")}</button>
                </div>
                <div className="max-h-72 overflow-y-auto pt-1">
                  {CITIES.map((c) => {
                    const on = cities.includes(c);
                    return (
                      <MenuItem key={c} active={on} onClick={() => setCities((cs) => (on ? cs.filter((x) => x !== c) : [...cs, c]))}>
                        <span className={clsx("grid h-3.5 w-3.5 place-items-center rounded-[4px] border", on ? "border-fg bg-fg text-bg" : "border-line-strong")}>{on && <Check className="h-2.5 w-2.5" strokeWidth={3} />}</span>
                        {c}
                      </MenuItem>
                    );
                  })}
                </div>
              </>
            )}
          </Popover>

          <input
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && run()}
            placeholder={t("Precizniji upit, npr. rent a car aerodrom")}
            className="field min-w-[12.5rem] flex-1"
            aria-label={t("Precizniji upit")}
          />
          <button onClick={run} disabled={busy} className="btn-solid">
            {busy ? <Loader2 className="animate-spin" /> : <Search />}
            {t(busy ? "Tražim..." : "Traži")}
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-alert">{error}</p>}
      </div>

      {!results && !busy && !Object.keys(progress).length && (
        <div className="mx-auto max-w-lg px-5 py-20 text-center">
          <p className="text-sm font-medium text-fg">{t("Nađi firme kojima treba sajt")}</p>
          <p className="mt-1 text-sm leading-relaxed text-fg-3">
            {t("Alat pretraži Google mapu, otvori sajt svake firme i provjeri mobitel, brzinu, rezervacije i jezike. Na vrhu liste su najbolje prilike.")}
          </p>
          <button onClick={run} className="btn mt-5">
            <Search /> {t("Rent a car u Sarajevu, Mostaru i Banjoj Luci")}
          </button>
        </div>
      )}

      {Object.keys(progress).length > 0 && (busy || Object.values(progress).includes("err")) && (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-line px-4 py-2.5 lg:px-5">
          {busy && <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin text-fg-3" />}
          {Object.entries(progress).map(([c, st]) => (
            <span
              key={c}
              className={clsx(
                "inline-flex h-6 items-center gap-1.5 rounded-full border px-2 text-xs transition-colors",
                st === "run" ? "border-fg-3 text-fg" : st === "err" ? "border-alert/40 text-alert" : typeof st === "number" ? "border-line text-fg-2" : "border-line text-fg-4",
              )}
            >
              {st === "run" && <span className="h-1.5 w-1.5 animate-tick rounded-full bg-fg" />}
              {typeof st === "number" && <Check className="h-3 w-3 text-s-dobijen" strokeWidth={3} />}
              {c}
              {typeof st === "number" && <span className="tabular-nums text-fg-3">{st}</span>}
            </span>
          ))}
          {busy && <span className="ml-1 text-xs text-fg-3">{t("otvaram sajtove i računam bodove...")}</span>}
        </div>
      )}

      {busy && !results && (
        <div>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex h-11 items-center gap-3 border-b border-line px-5" style={{ animationDelay: `${i * 40}ms` }}>
              <div className="h-3.5 w-3.5 animate-pulse rounded bg-bg-muted" />
              <div className="h-5 w-5 animate-pulse rounded bg-bg-muted" />
              <div className="h-3 animate-pulse rounded bg-bg-muted" style={{ width: 120 + ((i * 37) % 90) }} />
              <div className="ml-auto h-3 w-24 animate-pulse rounded bg-bg-muted" />
            </div>
          ))}
        </div>
      )}

      {results && (results.length > 0 || !busy) && (
        <>
          <div className="flex h-11 items-center gap-2 border-b border-line px-3 sm:px-4 lg:px-5">
            <div className="-my-2 flex min-w-0 items-center gap-0.5 overflow-x-auto py-2 [scrollbar-width:none] sm:gap-1">
            {(
              [
                ["nove", "Nove"],
                ["vruce", "Vruće"],
                ["bez-sajta", "Bez sajta"],
                ["sve", "Sve"],
              ] as [Filter, string][]
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={clsx("flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-sm transition-colors sm:px-2.5", filter === k ? "bg-bg-hover font-medium text-fg" : "text-fg-3 hover:text-fg")}
              >
                {t(label)} <span className="tabular-nums text-fg-3">{counts[k]}</span>
              </button>
            ))}
            </div>
            <span className="ml-auto shrink-0">
              <Popover
                width={210}
                align="right"
                trigger={(_, toggle) => (
                  <button onClick={toggle} aria-label={t("Sortiraj")} className={clsx("flex h-7 items-center gap-1.5 rounded-md border border-dashed px-2 text-xs transition-colors", sort ? "border-line bg-bg-hover text-fg" : "border-line-strong text-fg-3 hover:text-fg")}>
                    {!sort ? <ArrowUpDown className="h-3.5 w-3.5" /> : sort.dir === 1 ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />}
                    <span className="hidden sm:inline">{sort ? t(SORT_LABEL[sort.key]) : t("Sortiraj")}</span>
                  </button>
                )}
              >
                {(close) => (
                  <>
                    {(Object.keys(SORT_LABEL) as SortKey[]).map((k) => (
                      <MenuItem
                        key={k}
                        active={sort?.key === k}
                        onClick={() => {
                          setSort((c) => (c?.key === k ? { key: k, dir: (c.dir * -1) as 1 | -1 } : { key: k, dir: FIRST_DIR[k] }));
                          close();
                        }}
                        hint={sort?.key === k ? <span className="text-xs text-fg-3">{sort.dir === 1 ? "↑" : "↓"}</span> : undefined}
                      >
                        {t(SORT_LABEL[k])}
                      </MenuItem>
                    ))}
                  </>
                )}
              </Popover>
            </span>
          </div>

          <ul className="md:hidden">
            {shown.map((r) => {
              const on = selected.has(r.placeId);
              const why = shownReasons(r.reasons).slice(0, 2).map((x) => t(x.label)).join(" · ");
              return (
                <li key={r.placeId} className={clsx("flex animate-fade items-start gap-3 border-b border-line px-4 py-3", on && "bg-bg-hover")}>
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-[rgb(var(--lx-fg))]"
                    aria-label={t("Označi {name}", { name: r.name })}
                    disabled={r.inList}
                    checked={on}
                    onChange={() =>
                      setSelected((s) => {
                        const n = new Set(s);
                        n.has(r.placeId) ? n.delete(r.placeId) : n.add(r.placeId);
                        return n;
                      })
                    }
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Priority score={r.score} />
                      <span className="truncate font-medium text-fg">{r.name}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-fg-3">
                      {r.city}
                      {r.rating ? ` · ${r.rating.toFixed(1)} (${r.reviews})` : ""}
                      {r.lastReview && r.reviews > 0 && (
                        <>
                          {" · "}
                          {t("zadnja")} <ReviewWhen iso={r.lastReview} />
                        </>
                      )}
                    </p>
                    {why && <p className="mt-1 truncate text-xs text-fg-2">{why}</p>}
                  </div>
                  {r.inList ? (
                    <span className="mt-0.5 text-xs text-fg-3">{t("Na listi")}</span>
                  ) : (
                    <button onClick={() => add([r.placeId])} className="btn h-7 w-7 px-0" aria-label={t("Dodaj {name}", { name: r.name })}>
                      <Plus />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="hidden md:block">
            <table className="w-full table-fixed text-sm">
              <colgroup>
                <col className="w-11" />
                <col className="w-[92px]" />
                <col className="w-[30%] xl:w-[22%]" />
                <col className="hidden w-[120px] lg:table-column" />
                <col className="w-[72px]" />
                <col className="hidden w-[100px] lg:table-column" />
                <col className="hidden w-[180px] xl:table-column" />
                <col />
                <col className="w-[96px]" />
              </colgroup>
              <thead className="sticky top-12 z-10 bg-bg">
                <tr className="h-9 border-b border-line text-left text-xs text-fg-3">
                  <th className="pl-5 font-normal">
                    <input
                      type="checkbox"
                      className="h-3.5 w-3.5 accent-[rgb(var(--lx-fg))]"
                      aria-label={t("Označi sve")}
                      checked={allSel}
                      onChange={() => setSelected(allSel ? new Set() : new Set(selectable.map((r) => r.placeId)))}
                    />
                  </th>
                  <Head k="score">{t("Prioritet")}</Head>
                  <Head k="name">{t("Firma")}</Head>
                  <Head k="city" className="hidden lg:table-cell">{t("Grad")}</Head>
                  <Head k="rating">{t("Ocjena")}</Head>
                  <Head k="reviews" className="hidden lg:table-cell">{t("Recenzije")}</Head>
                  <Head k="site" className="hidden xl:table-cell">{t("Sajt")}</Head>
                  <th className="font-normal">{t("Zašto")}</th>
                  <th className="pr-5" />
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => {
                  const on = selected.has(r.placeId);
                  const host = r.website?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
                  return (
                    <tr key={r.placeId} className={clsx("group h-[3.75rem] animate-fade border-b border-line transition-colors hover:bg-bg-hover", on && "bg-bg-hover")}>
                      <td className="pl-5">
                        <input
                          type="checkbox"
                          className="h-3.5 w-3.5 accent-[rgb(var(--lx-fg))]"
                          aria-label={t("Označi {name}", { name: r.name })}
                          disabled={r.inList}
                          checked={on}
                          onChange={() =>
                            setSelected((s) => {
                              const n = new Set(s);
                              n.has(r.placeId) ? n.delete(r.placeId) : n.add(r.placeId);
                              return n;
                            })
                          }
                        />
                      </td>
                      <td>
                        <Priority score={r.score} showNumber />
                      </td>
                      <td className="pr-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <Avatar name={r.name} size={28} />
                          <div className="min-w-0">
                            <p className="truncate font-medium leading-5 text-fg" title={r.name}>{r.name}</p>
                            {r.phone ? (
                              <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="block truncate text-xs leading-4 tabular-nums text-fg-3 hover:text-fg">
                                {r.phone}
                              </a>
                            ) : (
                              <p className="text-xs leading-4 text-fg-4">{t("Nema broja")}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="hidden pr-4 lg:table-cell">
                        <span className="block truncate text-fg-2" title={r.city}>{r.city}</span>
                      </td>
                      <td className="tabular-nums">
                        {r.rating ? (
                          <span className="inline-flex items-center gap-1 text-fg">
                            <Star className="h-3 w-3 fill-[#F5B301] text-[#F5B301]" />
                            {r.rating.toFixed(1)}
                          </span>
                        ) : (
                          <span className="text-fg-4">{t("nema")}</span>
                        )}
                      </td>
                      <td className="hidden pr-3 lg:table-cell">
                        <span className="block tabular-nums leading-5 text-fg-2">{r.reviews || <span className="text-fg-4">0</span>}</span>
                        {r.reviews > 0 && <ReviewWhen iso={r.lastReview} className="block text-xs leading-4" />}
                      </td>
                      <td className="hidden pr-4 xl:table-cell">
                        {!r.website ? (
                          <Pill hot>{t("Nema sajta")}</Pill>
                        ) : (
                          <span className="flex min-w-0 items-center gap-2">
                            <a href={r.website} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-1 text-fg-2 hover:text-fg">
                              <span className="truncate">{host}</span>
                              <ArrowUpRight className="h-3 w-3 shrink-0 text-fg-3" />
                            </a>
                            {r.reasons.some((x) => x.key === "broken") && <Pill hot>{t("ne radi")}</Pill>}
                          </span>
                        )}
                      </td>
                      <td className="pr-4">
                        <div className="flex h-5 min-w-0 flex-wrap items-center gap-1 overflow-hidden">
                          {shownReasons(r.reasons)
                            .filter((x) => x.key !== "rated")
                            .slice(0, 3)
                            .map((x) => (
                              <Pill key={x.key} hot={x.tone === "hot"} className={SITE_KEYS.has(x.key) ? "xl:hidden" : undefined}>
                                {t(x.label)}
                              </Pill>
                            ))}
                        </div>
                      </td>
                      <td className="pr-5 text-right">
                        {r.inList ? (
                          <span className="inline-flex items-center gap-1 text-xs text-fg-3">
                            <Check className="h-3.5 w-3.5" /> {t("Na listi")}
                          </span>
                        ) : (
                          <button onClick={() => add([r.placeId])} className="btn h-7 px-2 text-xs opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100 max-lg:opacity-100">
                            <Plus /> {t("Dodaj")}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {shown.length === 0 && <p className="px-5 py-12 text-center text-sm text-fg-3">{t("Nema firmi za ovaj filter.")}</p>}
          </div>
        </>
      )}

      {selected.size > 0 && (
        <div className="fixed inset-x-0 bottom-20 z-40 flex justify-center px-4 lg:bottom-6 lg:pl-[14.5rem]">
          <div className="flex animate-in items-center gap-1 rounded-xl bg-bg-panel p-1.5 pl-4 text-sm shadow-pop">
            <span className="mr-2 tabular-nums text-fg-2">
              {t("Odabrano: {n}", { n: selected.size })}
            </span>
            <button onClick={() => add(Array.from(selected), "izdvojen")} className="btn">
              <Bookmark /> {t("Izdvoji")}
            </button>
            <button onClick={() => add(Array.from(selected))} className="btn-solid">
              <Plus /> {t("Dodaj u pozive")}
            </button>
            <button onClick={() => setSelected(new Set())} className="btn-ghost w-8 px-0" aria-label={t("Poništi odabir")}>
              <X />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
