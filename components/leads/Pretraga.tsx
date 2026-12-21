"use client";
import { useT } from "./I18n";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowUpRight, Check, ChevronDown, Loader2, MapPin, Plus, Search, Star, Tag, X } from "lucide-react";
import { CITIES, NICHES, nicheByKey } from "@/lib/leads/config";
import type { ScoredPlace } from "@/lib/leads/types";
import { Topbar } from "@/components/leads/Shell";
import { shownReasons } from "@/lib/leads/score";
import { Avatar, MenuItem, Popover, Priority, useToast } from "@/components/leads/ui";

type Result = ScoredPlace & { inList: boolean };
type Filter = "nove" | "vruce" | "bez-sajta" | "sve";
const KEY = "leads:search:v2";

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
    if (filter === "sve") return r;
    const fresh = r.filter((x) => !x.inList);
    if (filter === "vruce") return fresh.filter((x) => x.score >= 55);
    if (filter === "bez-sajta") return fresh.filter((x) => !x.website || x.signals.socialOnly);
    return fresh;
  }, [results, filter]);

  const selectable = shown.filter((r) => !r.inList);
  const allSel = selectable.length > 0 && selectable.every((r) => selected.has(r.placeId));

  async function add(ids: string[]) {
    if (!results || !ids.length) return;
    const places = results.filter((r) => ids.includes(r.placeId) && !r.inList);
    const res = await fetch("/api/admin/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ places }) });
    const data = (await res.json()) as { created?: { id: string; website: string | null }[]; error?: string };
    if (!res.ok) return toast(t(data.error ?? "Dodavanje nije uspjelo."));
    setResults((rs) => rs!.map((r) => (ids.includes(r.placeId) ? { ...r, inList: true } : r)));
    setSelected(new Set());
    const created = data.created ?? [];
    toast(lang === "en" ? `${created.length} ${created.length === 1 ? "company" : "companies"} added to calls` : `${p(created.length, ["firma dodana", "firme dodane", "firmi dodano"], ["", ""])} u pozive`);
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
            className="field min-w-[200px] flex-1"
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
          <div className="flex h-11 items-center gap-1 border-b border-line px-4 lg:px-5">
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
                className={clsx("flex h-7 items-center gap-1.5 rounded-md px-2.5 text-sm transition-colors", filter === k ? "bg-bg-hover font-medium text-fg" : "text-fg-3 hover:text-fg")}
              >
                {t(label)} <span className="tabular-nums text-fg-3">{counts[k]}</span>
              </button>
            ))}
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
            <table className="w-full text-sm">
              <thead className="sticky top-12 z-10 bg-bg">
                <tr className="h-9 border-b border-line text-left text-xs text-fg-3">
                  <th className="w-10 pl-5 font-normal">
                    <input
                      type="checkbox"
                      className="h-3.5 w-3.5 accent-[rgb(var(--lx-fg))]"
                      aria-label={t("Označi sve")}
                      checked={allSel}
                      onChange={() => setSelected(allSel ? new Set() : new Set(selectable.map((r) => r.placeId)))}
                    />
                  </th>
                  <th className="w-20 font-normal">{t("Prilika")}</th>
                  <th className="w-[230px] font-normal">{t("Firma")}</th>
                  <th className="hidden w-28 font-normal lg:table-cell">{t("Grad")}</th>
                  <th className="w-24 font-normal">Google</th>
                  <th className="hidden w-44 font-normal xl:table-cell">{t("Sajt")}</th>
                  <th className="font-normal">{t("Zašto")}</th>
                  <th className="w-28 pr-5" />
                </tr>
              </thead>
              <tbody>
                {shown.map((r) => {
                  const on = selected.has(r.placeId);
                  const host = r.website?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
                  return (
                    <tr key={r.placeId} className={clsx("group h-11 animate-fade border-b border-line transition-colors hover:bg-bg-hover", on && "bg-bg-hover")}>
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
                      <td>
                        <div className="flex items-center gap-2.5">
                          <Avatar name={r.name} />
                          <span className="font-medium text-fg">{r.name}</span>
                          <span className="hidden text-fg-3 2xl:inline">{r.phone}</span>
                        </div>
                      </td>
                      <td className="hidden text-fg-2 lg:table-cell">{r.city}</td>
                      <td className="tabular-nums text-fg-2">
                        {r.rating ? (
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 fill-[#F5B301] text-[#F5B301]" />
                            {r.rating.toFixed(1)} <span className="text-fg-3">{r.reviews}</span>
                          </span>
                        ) : (
                          <span className="text-fg-4">{t("nema")}</span>
                        )}
                      </td>
                      <td className="hidden xl:table-cell">
                        {!r.website ? (
                          <span className="font-medium text-alert">{t("Nema sajta")}</span>
                        ) : (
                          <a href={r.website} target="_blank" rel="noreferrer" className="inline-flex max-w-[150px] items-center gap-1 text-fg-2 hover:text-fg">
                            <span className="truncate">{host}</span>
                            <ArrowUpRight className="h-3 w-3 shrink-0 text-fg-3" />
                          </a>
                        )}
                      </td>
                      <td className="max-w-0 pr-4">
                        <span className="block truncate text-fg-3">
                          {shownReasons(r.reasons)
                            .slice(0, 3)
                            .map((x) => t(x.label))
                            .join(" · ")}
                        </span>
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
        <div className="fixed inset-x-0 bottom-20 z-40 flex justify-center px-4 lg:bottom-6 lg:pl-[232px]">
          <div className="flex animate-in items-center gap-1 rounded-xl bg-bg-panel p-1.5 pl-4 text-sm shadow-pop">
            <span className="mr-2 tabular-nums text-fg-2">
              {t("Odabrano: {n}", { n: selected.size })}
            </span>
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
