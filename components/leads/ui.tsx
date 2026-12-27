"use client";
import { useT } from "./I18n";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { Stage } from "@/lib/leads/types";
import { stageLabel } from "@/lib/leads/config";
import { ageDays, fmtAge, fmtDay, openStatus, type Period } from "@/lib/leads/format";

const STAGE_COLOR: Record<Stage, string> = {
  novi: "rgb(var(--lx-s-novi))",
  izdvojen: "rgb(var(--lx-s-izdvojen))",
  kontaktiran: "rgb(var(--lx-s-kontaktiran))",
  call: "rgb(var(--lx-s-call))",
  ponuda: "rgb(var(--lx-s-ponuda))",
  dobijen: "rgb(var(--lx-s-dobijen))",
  odbio: "rgb(var(--lx-s-odbio))",
};

export function StatusIcon({ stage, size = 14 }: { stage: Stage; size?: number }) {
  const { t, lang, when, ago, p } = useT();
  const c = STAGE_COLOR[stage];
  const r = 5.25;
  const arc = (f: number) => {
    const a = f * Math.PI * 2 - Math.PI / 2;
    const x = 7 + 3 * Math.cos(a);
    const y = 7 + 3 * Math.sin(a);
    return `M7 7 L7 4 A3 3 0 ${f > 0.5 ? 1 : 0} 1 ${x.toFixed(3)} ${y.toFixed(3)} Z`;
  };
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
      {stage === "izdvojen" && (
        <>
          <circle cx="7" cy="7" r={r} fill="none" stroke={c} strokeWidth="1.5" />
          <circle cx="7" cy="7" r="1.9" fill={c} />
        </>
      )}
      {stage === "novi" && <circle cx="7" cy="7" r={r} fill="none" stroke={c} strokeWidth="1.5" strokeDasharray="2.1 1.9" />}
      {(stage === "kontaktiran" || stage === "call" || stage === "ponuda") && (
        <>
          <circle cx="7" cy="7" r={r} fill="none" stroke={c} strokeWidth="1.5" />
          <path d={arc(stage === "kontaktiran" ? 0.25 : stage === "call" ? 0.5 : 0.75)} fill={c} />
        </>
      )}
      {stage === "dobijen" && (
        <>
          <circle cx="7" cy="7" r="6" fill={c} />
          <path d="M4.4 7.2 6.2 9 9.7 5.3" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {stage === "odbio" && (
        <>
          <circle cx="7" cy="7" r="6" fill={c} />
          <path d="M5 5l4 4M9 5l-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function Status({ stage }: { stage: Stage }) {
  const { t, lang, when, ago, p } = useT();
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-fg-2">
      <StatusIcon stage={stage} />
      {t(stageLabel(stage))}
    </span>
  );
}

export const priorityLevel = (score: number) => (score >= 75 ? 4 : score >= 55 ? 3 : score >= 35 ? 2 : 1);
export const priorityLabel = (score: number) => ["", "Slaba", "Srednja", "Dobra", "Odlična"][priorityLevel(score)];

export function Priority({ score, showNumber = false }: { score: number; showNumber?: boolean }) {
  const { t, lang, when, ago, p } = useT();
  const lvl = priorityLevel(score);
  const hot = lvl >= 3;
  return (
    <span className="inline-flex items-center gap-1.5" title={`${t("Prioritet")} ${score}/100`}>
      {lvl === 4 ? (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
          <rect x="1" y="1" width="12" height="12" rx="3" fill="rgb(var(--lx-alert))" />
          <path d="M7 3.6v4.1" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="7" cy="10" r=".95" fill="white" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={1.5 + i * 4}
              y={9 - i * 3}
              width="3"
              height={3 + i * 3}
              rx=".8"
              fill={i < lvl ? (hot ? "rgb(var(--lx-fg))" : "rgb(var(--lx-fg-2))") : "rgb(var(--lx-fg-4))"}
            />
          ))}
        </svg>
      )}
      {showNumber && <span className="tabular-nums text-sm text-fg-2">{score}</span>}
    </span>
  );
}

const HUES = [210, 262, 330, 24, 150, 190, 45, 290];
export function Avatar({ name, size = 20 }: { name: string; size?: number }) {
  const { t, lang, when, ago, p } = useT();
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const hue = HUES[h % HUES.length];
  const letters = name
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-[5px] font-semibold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        background: `hsl(${hue} 70% 50% / .14)`,
        color: `hsl(${hue} 55% 42%)`,
      }}
      aria-hidden="true"
    >
      {letters || "?"}
    </span>
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  const { t, lang, when, ago, p } = useT();
  return <kbd className="kbd">{children}</kbd>;
}

export function Popover({
  trigger,
  children,
  align = "left",
  width = 220,
  up = false,
}: {
  trigger: (open: boolean, toggle: () => void) => React.ReactNode;
  children: (close: () => void) => React.ReactNode;
  align?: "left" | "right";
  width?: number;
  up?: boolean;
}) {
  const { t, lang, when, ago, p } = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      {trigger(open, () => setOpen((o) => !o))}
      {open && (
        <div
          className={clsx("absolute z-50 animate-pop rounded-lg bg-bg-panel p-1 shadow-pop", up ? "bottom-full mb-2 origin-bottom" : "top-full mt-1 origin-top", align === "right" ? "right-0" : "left-0")}
          style={{ width }}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

export function ReviewWhen({ iso, short = true, className }: { iso?: string | null; short?: boolean; className?: string }) {
  const { t, lang } = useT();
  if (!iso) return null;
  const d = ageDays(iso);
  return (
    <span className={clsx("truncate", d <= 90 ? "text-fg-2" : d <= 365 ? "text-fg-3" : "text-fg-4", className)} title={`${t("Zadnja recenzija")}: ${fmtDay(iso, lang)}`}>
      {fmtAge(iso, lang, short)}
    </span>
  );
}

export function MenuItem({ children, onClick, active, hint }: { children: React.ReactNode; onClick: () => void; active?: boolean; hint?: React.ReactNode }) {
  const { t, lang, when, ago, p } = useT();
  return (
    <button onClick={onClick} className={clsx("flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm transition-colors hover:bg-bg-hover", active ? "text-fg" : "text-fg-2")}>
      {children}
      {hint && <span className="ml-auto">{hint}</span>}
    </button>
  );
}

type ToastOpts = { action?: { label: string; run: () => void }; ms?: number };
type Toast = { id: number; text: string; action?: ToastOpts["action"]; leaving?: boolean };
const ToastCtx = createContext<(text: string, opts?: ToastOpts) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { t, lang, when, ago, p } = useT();
  const [toasts, setToasts] = useState<Toast[]>([]);
  const drop = useCallback((id: number) => {
    setToasts((t) => t.map((x) => (x.id === id ? { ...x, leaving: true } : x)));
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 160);
  }, []);
  const push = useCallback(
    (text: string, opts?: ToastOpts) => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t.slice(-2), { id, text, action: opts?.action }]);
      setTimeout(() => drop(id), opts?.ms ?? (opts?.action ? 6000 : 2800));
    },
    [drop],
  );
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-[76px] left-1/2 z-[70] flex w-[calc(100%-32px)] max-w-sm -translate-x-1/2 flex-col items-center gap-2 lg:bottom-auto lg:left-auto lg:right-5 lg:top-[60px] lg:w-auto lg:max-w-md lg:translate-x-0 lg:items-end" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={clsx(
              "pointer-events-auto flex items-center gap-3 rounded-lg bg-bg-panel py-2 pl-3.5 pr-2 text-sm text-fg shadow-pop transition-all duration-150",
              t.leaving ? "translate-y-1 opacity-0" : "animate-up",
              !t.action && "pr-3.5",
            )}
          >
            <span className="min-w-0">{t.text}</span>
            {t.action && (
              <button
                onClick={() => {
                  t.action!.run();
                  drop(t.id);
                }}
                className="shrink-0 rounded-md px-2 py-1 text-sm font-medium text-fg underline decoration-fg-4 underline-offset-2 hover:bg-bg-hover hover:decoration-fg"
              >
                {t.action.label}
              </button>
            )}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function OpenNow({ hours, compact = false }: { hours: Period[] | null | undefined; compact?: boolean }) {
  const { t, lang, when, ago, p } = useT();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);
  const st = openStatus(hours, now);
  if (!st) return compact ? null : <span className="text-sm text-fg-3">{t("Nije navedeno")}</span>;
  return (
    <span className={clsx("inline-flex items-center gap-1.5", compact ? "text-xs" : "text-sm", st.open ? "text-fg" : "text-fg-3")} suppressHydrationWarning>
      <span className={clsx("h-1.5 w-1.5 shrink-0 rounded-full", st.open ? "bg-s-dobijen" : "bg-fg-4")} />
      {t(st.label)}
    </span>
  );
}

export function weighted(rating: number | null | undefined, reviews: number): number {
  if (!rating || !reviews) return 0;
  const m = 25;
  const c = 4.3;
  return (reviews / (reviews + m)) * rating + (m / (reviews + m)) * c + reviews / 1e7;
}
