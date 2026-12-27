"use client";

import { Suspense, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { Settings, Type, BadgePercent, Bookmark, Building2, CalendarCheck, Languages, Shield, CalendarClock, Download, Flame, Globe2, Inbox, LogOut, Moon, Phone, Search, Sun, Clock3, CornerDownLeft } from "lucide-react";
import type { Stage } from "@/lib/leads/types";
import { Avatar, Kbd, MenuItem, Popover, StatusIcon, ToastProvider } from "./ui";
import { setLang, useT } from "./I18n";

export type LeadLite = { id: string; name: string; city: string; stage: Stage; score: number };

const PaletteCtx = createContext<() => void>(() => {});
export const useOpenPalette = () => useContext(PaletteCtx);

const NAV = [
  { href: "/admin", label: "Danas", icon: CalendarCheck, key: "D" },
  { href: "/admin/pozivi", label: "Pozivi", icon: Phone, key: "P" },
  { href: "/admin/firme", label: "Firme", icon: Building2, key: "F" },
  { href: "/admin/pretraga", label: "Pretraga", icon: Search, key: "T" },
  { href: "/admin/termini", label: "Termini", icon: CalendarClock, key: "K" },
  { href: "/admin/kampanja", label: "Kampanja", icon: BadgePercent, key: "A" },
];

const VIEWS = [
  { f: "sajt", label: "Sa sajta", icon: Inbox },
  { f: "izdvojeni", label: "Izdvojeni", icon: Bookmark },
  { f: "vruce", label: "Vruće prilike", icon: Flame },
  { f: "bez-sajta", label: "Bez sajta", icon: Globe2 },
  { f: "danas", label: "Follow up danas", icon: Clock3 },
];

export const THEME_KEY = "lx-theme";
export const SIZE_KEY = "lx-size";
export const SIZES = [90, 100, 106, 113, 120];
export const themeScript = `try{var z=+localStorage.getItem("${SIZE_KEY}")||106;document.documentElement.style.fontSize=z+"%";}catch(e){}try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.getElementById("lx").classList.add("lx-dark")}catch(e){}`;

const isDark = () => document.getElementById("lx")?.classList.contains("lx-dark") ?? false;
export function setTheme(dark: boolean) {
  document.getElementById("lx")?.classList.toggle("lx-dark", dark);
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {}
}

function Seg<T extends string | number>({ value, options, onChange }: { value: T; options: { v: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="flex rounded-md bg-bg-muted p-0.5">
      {options.map((o) => (
        <button
          key={String(o.v)}
          onClick={() => onChange(o.v)}
          className={clsx("h-6 flex-1 rounded px-1 text-xs tabular-nums transition-colors", value === o.v ? "bg-bg font-medium text-fg shadow-card" : "text-fg-3 hover:text-fg")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function SettingsMenu({ lang }: { lang: "bs" | "en" }) {
  const { t } = useT();
  const [dark, setDark] = useState(false);
  const [z, setZ] = useState(106);
  useEffect(() => {
    setDark(isDark());
    try {
      setZ(+(localStorage.getItem(SIZE_KEY) ?? "") || 106);
    } catch {}
  }, []);
  const size = (v: number) => {
    setZ(v);
    document.documentElement.style.fontSize = `${v}%`;
    try {
      localStorage.setItem(SIZE_KEY, String(v));
    } catch {}
  };
  const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="px-2 py-1.5">
      <p className="mb-1.5 text-xs text-fg-3">{label}</p>
      {children}
    </div>
  );
  return (
    <Popover
      width={216}
      up
      trigger={(open, toggle) => (
        <button onClick={toggle} className={clsx("flex h-11 w-full items-center gap-2.5 rounded-md px-2 text-left transition-colors hover:bg-bg-hover", open && "bg-bg-hover")}>
          <Avatar name="Bakir Mehić" size={26} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium leading-5 text-fg">Bakir</span>
            <span className="block truncate text-xs leading-4 text-fg-3">{t("Postavke i odjava")}</span>
          </span>
          <Settings className="h-4 w-4 shrink-0 text-fg-3" />
        </button>
      )}
    >
      {(close) => (
        <>
          <Row label={t("Jezik")}>
            <Seg value={lang} options={[{ v: "bs", label: "Bosanski" }, { v: "en", label: "English" }]} onChange={(v) => setLang(v)} />
          </Row>
          <Row label={t("Tema")}>
            <Seg
              value={dark ? "d" : "l"}
              options={[{ v: "l", label: t("Svijetla") }, { v: "d", label: t("Tamna") }]}
              onChange={(v) => {
                setTheme(v === "d");
                setDark(v === "d");
              }}
            />
          </Row>
          <Row label={`${t("Veličina prikaza")} (%)`}>
            <Seg value={z} options={SIZES.map((v) => ({ v, label: String(v) }))} onChange={size} />
          </Row>
          <div className="my-1 h-px bg-line" />
          <a href="/api/admin/leads/export" onClick={close} className="flex h-8 items-center gap-2.5 rounded-md px-2 text-sm text-fg-2 hover:bg-bg-hover hover:text-fg">
            <Download className="h-4 w-4" /> {t("Izvoz CSV")}
          </a>
          <Link href="/admin/sigurnost" onClick={close} className="flex h-8 items-center gap-2.5 rounded-md px-2 text-sm text-fg-2 hover:bg-bg-hover hover:text-fg">
            <Shield className="h-4 w-4" /> {t("Sigurnost")}
          </Link>
          <button onClick={logout} className="flex h-8 w-full items-center gap-2.5 rounded-md px-2 text-sm text-fg-2 hover:bg-bg-hover hover:text-alert">
            <LogOut className="h-4 w-4" /> {t("Odjava")}
          </button>
        </>
      )}
    </Popover>
  );
}

function SizeToggle() {
  const { t } = useT();
  const [z, setZ] = useState(106);
  useEffect(() => {
    try {
      setZ(+(localStorage.getItem(SIZE_KEY) ?? "") || 106);
    } catch {}
  }, []);
  const apply = (v: number) => {
    setZ(v);
    document.documentElement.style.fontSize = `${v}%`;
    try {
      localStorage.setItem(SIZE_KEY, String(v));
    } catch {}
  };
  return (
    <Popover
      width={168}
      up
      align="right"
      trigger={(_, toggle) => (
        <button onClick={toggle} className="btn-ghost h-7 w-7 px-0" aria-label={t("Veličina prikaza")} title={t("Veličina prikaza")}>
          <Type />
        </button>
      )}
    >
      {(close) => (
        <>
          <p className="px-2 pb-1 pt-1.5 text-xs text-fg-3">{t("Veličina prikaza")}</p>
          {SIZES.map((v) => (
            <MenuItem
              key={v}
              active={z === v}
              onClick={() => {
                apply(v);
                close();
              }}
              hint={v === 106 ? <span className="text-xs text-fg-3">{t("zadano")}</span> : undefined}
            >
              {v}%
            </MenuItem>
          ))}
        </>
      )}
    </Popover>
  );
}

function ThemeToggle() {
  const { t, lang, when, ago, p } = useT();
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(isDark()), []);
  return (
    <button
      onClick={() => {
        setTheme(!dark);
        setDark(!dark);
      }}
      className="btn-ghost h-7 w-7 px-0"
      aria-label={t(dark ? "Svijetla tema" : "Tamna tema")}
      title={t(dark ? "Svijetla tema" : "Tamna tema")}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}

async function logout() {
  await fetch("/api/admin/login", { method: "DELETE" }).catch(() => null);
  window.location.href = "/admin";
}

function Sidebar({ counts, demo, onPalette }: { counts: Record<string, number>; demo: boolean; onPalette: () => void }) {
  const { t, lang, when, ago, p } = useT();
  const path = usePathname();
  const params = useSearchParams();
  const f = params.get("f");
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[14.5rem] flex-col border-r border-line bg-bg-subtle lg:flex">
      <Link href="/admin" className="flex h-14 items-center gap-2.5 px-3.5">
        <img src="/brand/mehiccdev-pecat-mali.svg" alt="" className="h-8 w-8 shrink-0" />
        <span className="min-w-0 leading-none">
          <span className="block text-[0.9375rem] font-bold tracking-tight text-fg">
            mehicc<span className="text-alert">dev</span>
          </span>
          <span className="mt-1 block text-[0.6875rem] font-medium text-fg-3">{t("Admin panel")}</span>
        </span>
      </Link>
      <div className="px-2.5">
        <button onClick={onPalette} className="flex h-8 w-full items-center gap-2 rounded-md border border-line bg-bg px-2.5 text-sm text-fg-3 shadow-card transition-colors hover:border-line-strong">
          <Search className="h-3.5 w-3.5" />
          {t("Traži ili pokreni...")}
          <span className="ml-auto flex gap-0.5">
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>
      </div>
      <nav className="mt-3 space-y-px px-2.5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? path === "/admin" : path.startsWith(href) && !(href === "/admin/firme" && f);
          return (
            <Link key={href} href={href} className={clsx("flex h-8 items-center gap-2.5 rounded-md px-2 text-sm transition-colors", active ? "bg-bg-hover font-medium text-fg" : "text-fg-2 hover:bg-bg-hover hover:text-fg")}>
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              {t(label)}
              {href === "/admin/pozivi" && counts.queue > 0 && <span className="ml-auto tabular-nums text-xs text-fg-3">{counts.queue}</span>}
              {href === "/admin/firme" && <span className="ml-auto tabular-nums text-xs text-fg-3">{counts.all}</span>}
              {href === "/admin/termini" && counts.pending > 0 && <span className="ml-auto rounded-full bg-alert px-1.5 text-[0.6875rem] font-semibold leading-[1.125rem] text-white">{counts.pending}</span>}
            </Link>
          );
        })}
      </nav>
      <p className="mb-1 mt-6 px-[18px] text-xs font-medium text-fg-3">{t("Pogledi")}</p>
      <nav className="space-y-px px-2.5">
        {VIEWS.map(({ f: key, label, icon: Icon }) => (
          <Link
            key={key}
            href={`/admin/firme?f=${key}`}
            className={clsx("flex h-8 items-center gap-2.5 rounded-md px-2 text-sm transition-colors", path === "/admin/firme" && f === key ? "bg-bg-hover font-medium text-fg" : "text-fg-2 hover:bg-bg-hover hover:text-fg")}
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} />
            {t(label)}
            <span className="ml-auto tabular-nums text-xs text-fg-3">{counts[key] ?? 0}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-auto border-t border-line p-2">
        {demo && <p className="mb-2 rounded-md bg-bg-muted px-2.5 py-2 text-xs leading-relaxed text-fg-2">{t("Demo: izmišljene firme, bez Googlea i baze.")}</p>}
        <SettingsMenu lang={lang} />
      </div>
    </aside>
  );
}

function MobileNav({ queue, pending }: { queue: number; pending: number }) {
  const { t, lang, when, ago, p } = useT();
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] lg:hidden">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = href === "/admin" ? path === "/admin" : path.startsWith(href);
        return (
          <Link key={href} href={href} className={clsx("relative flex h-14 min-w-0 flex-col items-center justify-center gap-0.5 text-[0.59rem] min-[375px]:text-[0.6875rem]", active ? "text-fg" : "text-fg-3")}>
            <Icon className="h-5 w-5" strokeWidth={active ? 2 : 1.6} />
            {t(label)}
            {href === "/admin/pozivi" && queue > 0 && <span className="absolute right-[28%] top-1.5 h-1.5 w-1.5 rounded-full bg-alert" />}
            {href === "/admin/termini" && pending > 0 && <span className="absolute right-[28%] top-1.5 h-1.5 w-1.5 rounded-full bg-alert" />}
          </Link>
        );
      })}
    </nav>
  );
}

type Cmd = { id: string; label: string; group: string; icon: React.ReactNode; run: () => void; hint?: string };

function Palette({ open, onClose, leads }: { open: boolean; onClose: () => void; leads: LeadLite[] }) {
  const { t, lang, when, ago, p } = useT();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQ("");
      setI(0);
      setTimeout(() => input.current?.focus(), 0);
    }
  }, [open]);

  const items = useMemo<Cmd[]>(() => {
    const go = (href: string) => () => {
      router.push(href);
      onClose();
    };
    const actions: Cmd[] = [
      { id: "a-calls", label: "Kreni s pozivima", group: "Akcije", icon: <Phone className="h-4 w-4" />, run: go("/admin/pozivi"), hint: "G P" },
      { id: "a-search", label: "Nova pretraga firmi", group: "Akcije", icon: <Search className="h-4 w-4" />, run: go("/admin/pretraga"), hint: "G T" },
      { id: "a-board", label: "Otvori tablu", group: "Akcije", icon: <Building2 className="h-4 w-4" />, run: go("/admin/firme?view=tabla") },
      { id: "a-termini", label: "Termini sa sajta", group: "Akcije", icon: <CalendarClock className="h-4 w-4" />, run: go("/admin/termini"), hint: "G K" },
      { id: "a-kampanja", label: "Uredi kampanju", group: "Akcije", icon: <BadgePercent className="h-4 w-4" />, run: go("/admin/kampanja"), hint: "G A" },
      {
        id: "a-lang",
        label: "Prebaci na engleski",
        group: "Akcije",
        icon: <Languages className="h-4 w-4" />,
        run: () => setLang(lang === "en" ? "bs" : "en"),
      },
      { id: "a-sec", label: "Sigurnost", group: "Akcije", icon: <Shield className="h-4 w-4" />, run: go("/admin/sigurnost") },
      { id: "a-hot", label: "Vruće prilike", group: "Akcije", icon: <Flame className="h-4 w-4" />, run: go("/admin/firme?f=vruce") },
      {
        id: "a-export",
        label: "Izvezi listu u CSV",
        group: "Akcije",
        icon: <Download className="h-4 w-4" />,
        run: () => {
          window.location.href = "/api/admin/leads/export";
          onClose();
        },
      },
      {
        id: "a-theme",
        label: "Promijeni temu",
        group: "Akcije",
        icon: <Moon className="h-4 w-4" />,
        run: () => {
          setTheme(!isDark());
          onClose();
        },
      },
    ];
    const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const nq = norm(q.trim());
    const firms: Cmd[] = leads
      .filter((l) => !nq || norm(`${l.name} ${l.city}`).includes(nq))
      .slice(0, nq ? 8 : 5)
      .map((l) => ({
        id: l.id,
        label: l.name,
        group: "Firme",
        icon: <Avatar name={l.name} size={18} />,
        hint: l.city,
        run: go(`/admin/firma/${l.id}`),
      }));
    return [...actions.filter((a) => !nq || norm(t(a.label)).includes(nq) || norm(a.label).includes(nq)), ...firms];
  }, [q, leads, router, onClose, t, lang]);

  useEffect(() => {
    list.current?.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: "nearest" });
  }, [i]);

  if (!open) return null;
  let lastGroup = "";
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/25 px-4 pt-[14vh]" onMouseDown={onClose}>
      <div className="w-full max-w-[560px] animate-in overflow-hidden rounded-xl bg-bg-panel shadow-pop" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label={t("Komandna paleta")}>
        <div className="flex items-center gap-2.5 border-b border-line px-4">
          <Search className="h-4 w-4 text-fg-3" />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setI(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setI((x) => Math.min(x + 1, items.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setI((x) => Math.max(x - 1, 0));
              } else if (e.key === "Enter") {
                items[i]?.run();
              } else if (e.key === "Escape") onClose();
            }}
            placeholder={t("Upiši firmu ili akciju...")}
            className="h-12 flex-1 bg-transparent text-[0.9375rem] text-fg outline-none placeholder:text-fg-3"
            aria-label={t("Pretraga")}
          />
          <Kbd>Esc</Kbd>
        </div>
        <div ref={list} className="max-h-[22.5rem] overflow-y-auto p-1.5">
          {items.length === 0 && <p className="px-3 py-6 text-center text-sm text-fg-3">{t("Ništa ne odgovara.")}</p>}
          {items.map((it, idx) => {
            const head = it.group !== lastGroup ? it.group : null;
            lastGroup = it.group;
            return (
              <div key={it.id}>
                {head && <p className="px-2.5 pb-1 pt-2 text-xs font-medium text-fg-3">{t(head)}</p>}
                <button
                  data-i={idx}
                  onMouseMove={() => setI(idx)}
                  onClick={it.run}
                  className={clsx("flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-sm", idx === i ? "bg-bg-hover text-fg" : "text-fg-2")}
                >
                  <span className="text-fg-3">{it.icon}</span>
                  {t(it.label)}
                  {it.hint && <span className="ml-auto text-xs text-fg-3">{it.hint}</span>}
                  {idx === i && <CornerDownLeft className="h-3.5 w-3.5 text-fg-3" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Shell({ children, leads, counts, demo }: { children: React.ReactNode; leads: LeadLite[]; counts: Record<string, number>; demo: boolean }) {
  const { t, lang, when, ago, p } = useT();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const openPalette = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    let g = false;
    let t: ReturnType<typeof setTimeout>;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "g") {
        g = true;
        clearTimeout(t);
        t = setTimeout(() => (g = false), 900);
        return;
      }
      if (g) {
        const map: Record<string, string> = { d: "/admin", p: "/admin/pozivi", f: "/admin/firme", t: "/admin/pretraga", b: "/admin/firme?view=tabla", k: "/admin/termini", a: "/admin/kampanja" };
        const href = map[e.key.toLowerCase()];
        if (href) {
          e.preventDefault();
          router.push(href);
        }
        g = false;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  useEffect(() => {
    try {
      document.documentElement.style.fontSize = `${+(localStorage.getItem(SIZE_KEY) ?? "") || 106}%`;
    } catch {}
    return () => {
      document.documentElement.style.fontSize = "";
    };
  }, []);

  return (
    <div id="lx" className="lx min-h-screen bg-bg text-fg" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    <PaletteCtx.Provider value={openPalette}>
      <ToastProvider>
        <Suspense>
          <Sidebar counts={counts} demo={demo} onPalette={openPalette} />
        </Suspense>
        <MobileNav queue={counts.queue ?? 0} pending={counts.pending ?? 0} />
        <div className="min-h-screen pb-14 lg:pb-0 lg:pl-[14.5rem]">{children}</div>
        <Palette open={open} onClose={close} leads={leads} />
      </ToastProvider>
    </PaletteCtx.Provider>
    </div>
  );
}

export function Topbar({ crumbs, children }: { crumbs: { label: string; href?: string; icon?: React.ReactNode }[]; children?: React.ReactNode }) {
  const { t, lang, when, ago, p } = useT();
  const openPalette = useOpenPalette();
  return (
    <header className="sticky top-0 z-30 flex h-12 items-center gap-3 border-b border-line bg-bg/90 px-4 backdrop-blur lg:px-5">
      <img src="/brand/mehiccdev-pecat-mali.svg" alt="" className="h-6 w-6 lg:hidden" />
      <nav className="flex min-w-0 items-center gap-1.5 text-sm" aria-label={t("Putanja")}>
        {crumbs.map((c, i) => (
          <span key={i} className="flex min-w-0 items-center gap-1.5">
            {i > 0 && <span className="text-fg-4">/</span>}
            {c.href ? (
              <Link href={c.href} className="flex items-center gap-1.5 truncate text-fg-2 hover:text-fg">
                {c.icon}
                {t(c.label)}
              </Link>
            ) : (
              <span className="flex items-center gap-1.5 truncate font-medium text-fg">
                {c.icon}
                {t(c.label)}
              </span>
            )}
          </span>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        {children}
        <button onClick={openPalette} className="btn-ghost h-8 w-8 px-0 lg:hidden" aria-label={t("Traži")}>
          <Search />
        </button>
      </div>
    </header>
  );
}

export function StageDot({ stage }: { stage: Stage }) {
  const { t, lang, when, ago, p } = useT();
  return <StatusIcon stage={stage} />;
}
