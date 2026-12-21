"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Maximize2, X } from "lucide-react";
import type { Activity, Lead } from "@/lib/leads/types";
import LeadPanel from "./LeadPanel";
import { Kbd } from "./ui";
import { useT } from "./I18n";

type Data = { lead: Lead; activities: Activity[]; followUp: string };

export default function Peek({ id, onClose, onChange }: { id: string | null; onClose: () => void; onChange: (l: Lead | null, id: string) => void }) {
  const { t, lang, when, ago, p } = useT();
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    if (!id) return setData(null);
    let alive = true;
    setData(null);
    fetch(`/api/admin/leads/${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && setData(d));
    return () => {
      alive = false;
    };
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !(e.target as HTMLElement).closest("input, textarea")) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, onClose]);

  if (!id) return null;
  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/10 lg:hidden" onClick={onClose} />
      <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[35rem] animate-slide flex-col border-l border-line bg-bg-panel shadow-pop" aria-label={t("Detalji firme")}>
        <div className="flex h-12 shrink-0 items-center gap-1 border-b border-line px-3">
          <span className="ml-1 text-sm text-fg-3">{t("Firma")}</span>
          <div className="ml-auto flex items-center gap-1">
            <span className="mr-1 hidden items-center gap-1 text-xs text-fg-3 sm:flex">
              <Kbd>Esc</Kbd> {t("zatvori")}
            </span>
            <Link href={`/admin/firma/${id}`} className="btn-ghost h-8 w-8 px-0" aria-label={t("Otvori cijelu stranicu")} title={t("Otvori cijelu stranicu")}>
              <Maximize2 />
            </Link>
            <button onClick={onClose} className="btn-ghost h-8 w-8 px-0" aria-label={t("Zatvori")}>
              <X />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {data ? (
            <LeadPanel lead={data.lead} activities={data.activities} followUp={data.followUp} variant="peek" onChange={(l) => onChange(l, id)} />
          ) : (
            <div className="space-y-3">
              <div className="h-9 w-2/3 animate-pulse rounded-md bg-bg-muted" />
              <div className="h-8 w-1/2 animate-pulse rounded-md bg-bg-muted" />
              <div className="h-48 animate-pulse rounded-lg bg-bg-muted" />
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
