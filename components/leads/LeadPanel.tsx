"use client";
import { useT } from "./I18n";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowUpRight, Check, Copy, Loader2, Search, MapPin, MessageCircle, Phone, Star, Trash2, X } from "lucide-react";
import type { Activity, Lead, Stage } from "@/lib/leads/types";
import { ACTIVITY_LABEL, STAGES, nicheByKey, stageLabel } from "@/lib/leads/config";
import { atDays, fmtAge, fmtAgo, fmtDay, fmtWhen, fromLocalInput, intlPhone, isDue, isLate, km, toLocalInput, waLink } from "@/lib/leads/format";
import { shownReasons } from "@/lib/leads/score";
import { Avatar, MenuItem, OpenNow, Popover, Priority, Status, StatusIcon, priorityLabel, useToast } from "./ui";

const inDays = (days: number, hour = 10) => atDays(days, hour).toISOString();

function Prop({ label, children }: { label: string; children: React.ReactNode }) {
  const { t, lang, when, ago, p } = useT();
  return (
    <div className="flex min-h-[2rem] items-center gap-3">
      <span className="w-[92px] shrink-0 text-sm text-fg-3">{label}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function InlineInput({ value, placeholder, onSave, type = "text", inputMode }: { value: string; placeholder: string; onSave: (v: string) => void; type?: string; inputMode?: "numeric" }) {
  const { t, lang, when, ago, p } = useT();
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  return (
    <input
      value={v}
      type={type}
      inputMode={inputMode}
      placeholder={placeholder}
      onChange={(e) => setV(inputMode === "numeric" ? e.target.value.replace(/\D/g, "") : e.target.value)}
      onBlur={() => v !== value && onSave(v)}
      onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
      className="-ml-2 h-8 w-full rounded-md bg-transparent px-2 text-sm text-fg outline-none transition-colors placeholder:text-fg-4 hover:bg-bg-hover focus:bg-bg-hover"
    />
  );
}

function Check2({ ok, label, value }: { ok: boolean | null; label: string; value?: string }) {
  const { t, lang, when, ago, p } = useT();
  return (
    <li className="flex h-9 items-center gap-2.5 border-b border-line text-sm last:border-0">
      <span className={clsx("grid h-4 w-4 place-items-center rounded-full", ok === null ? "bg-bg-muted" : ok ? "bg-s-dobijen/15 text-s-dobijen" : "bg-alert/10 text-alert")}>
        {ok === null ? null : ok ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : <X className="h-2.5 w-2.5" strokeWidth={3} />}
      </span>
      <span className="text-fg-2">{label}</span>
      {value && <span className="ml-auto text-fg-3">{value}</span>}
    </li>
  );
}

export default function LeadPanel({
  lead: initial,
  activities: initialActs,
  followUp,
  variant = "page",
  onChange,
}: {
  lead: Lead;
  activities: Activity[];
  followUp: string;
  variant?: "page" | "peek";
  onChange?: (l: Lead | null) => void;
}) {
  const { t, lang, when, ago, p } = useT();
  const router = useRouter();
  const toast = useToast();
  const [lead, setLead] = useState(initial);
  const [acts, setActs] = useState(initialActs);
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState(followUp);

  useEffect(() => {
    setLead(initial);
    setActs(initialActs);
    setMsg(followUp);
  }, [initial, initialActs, followUp]);

  const s = lead.signals;
  const niche = nicheByKey(lead.niche);
  const tel = intlPhone(lead.phone);
  const wa = waLink(lead.phone, msg);
  const realSite = s.hasWebsite && !s.socialOnly;

  const [finding, setFinding] = useState(false);
  async function refreshSite(): Promise<{ found?: boolean; lead?: Lead } | null> {
    setFinding(true);
    const r = await fetch(`/api/admin/leads/${lead.id}/speed`, { method: "POST" }).catch(() => null);
    setFinding(false);
    const d = r?.ok ? ((await r.json()) as { found?: boolean; lead?: Lead }) : null;
    if (d?.lead) {
      setLead(d.lead);
      onChange?.(d.lead);
      router.refresh();
    }
    return d;
  }
  async function findSite() {
    const d = await refreshSite();
    toast(t(d?.lead?.website ? "Sajt pronađen i provjeren." : "Sajt nije pronađen. Ako ga znaš, upiši adresu."));
  }
  async function saveSite(v: string) {
    await patch({ website: v });
    const d = await refreshSite();
    if (d?.lead) toast(t("Sajt spremljen i provjeren."));
  }

  async function patch(body: Record<string, unknown>) {
    const res = await fetch(`/api/admin/leads/${lead.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) return toast(t("Spremanje nije uspjelo."));
    const next = (await res.json()).lead as Lead;
    setLead(next);
    onChange?.(next);
    router.refresh();
  }

  async function log(type: string, text: string | null) {
    const res = await fetch(`/api/admin/leads/${lead.id}/activity`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, note: text }) });
    if (res.ok) {
      const d = await res.json();
      setActs((a) => [d.activity, ...a]);
      if (d.lead) {
        setLead(d.lead);
        onChange?.(d.lead);
      }
    }
  }

  async function setStage(stage: Stage) {
    if (stage === lead.stage) return;
    const from = lead.stage;
    const res = await fetch(`/api/admin/leads/${lead.id}/activity`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: stage === "dobijen" ? "dobijen" : "faza", note: `Iz faze ${stageLabel(from)} u fazu ${stageLabel(stage)}` }),
    });
    if (!res.ok) return toast(t("Promjena faze nije uspjela."));
    const d = await res.json();
    setActs((a) => [d.activity, ...a]);
    await patch({ stage });
    toast(t("{name} je sada u fazi {stage}", { name: lead.name, stage: t(stageLabel(stage)) }), {
      action: {
        label: t("Poništi"),
        run: async () => {
          await fetch(`/api/admin/leads/${lead.id}/undo`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ activityId: d.activity.id, prev: { ...d.prev, stage: from } }) });
          setActs((a) => a.filter((x) => x.id !== d.activity.id));
          await patch({ stage: from });
        },
      },
    });
  }

  async function remove() {
    if (!window.confirm(t("Obrisati firmu {name} s liste? Ovo se ne može poništiti.", { name: lead.name }))) return;
    await fetch(`/api/admin/leads/${lead.id}`, { method: "DELETE" });
    onChange?.(null);
    toast(t("Firma je obrisana."));
    if (variant === "page") router.push("/admin/firme");
    router.refresh();
  }

  const props = (
    <div className="space-y-0.5">
      <Prop label={t("Faza")}>
        <Popover
          width={200}
          trigger={(_, toggle) => (
            <button onClick={toggle} className="-ml-2 flex h-8 items-center rounded-md px-2 hover:bg-bg-hover">
              <Status stage={lead.stage} />
            </button>
          )}
        >
          {(close) =>
            STAGES.map((st) => (
              <MenuItem
                key={st.key}
                active={st.key === lead.stage}
                onClick={() => {
                  close();
                  setStage(st.key);
                }}
                hint={st.key === lead.stage ? <Check className="h-3.5 w-3.5" /> : undefined}
              >
                <StatusIcon stage={st.key} /> {t(st.label)}
              </MenuItem>
            ))
          }
        </Popover>
      </Prop>
      <Prop label={t("Prioritet")}>
        <span className="flex items-center gap-2 text-sm text-fg-2">
          <Priority score={lead.score} /> {t(priorityLabel(lead.score))} <span className="tabular-nums text-fg-3">{lead.score}/100</span>
        </span>
      </Prop>
      <Prop label={t("Follow up")}>
        <Popover
          width={240}
          trigger={(_, toggle) => (
            <button onClick={toggle} className={clsx("-ml-2 flex h-8 items-center rounded-md px-2 text-sm hover:bg-bg-hover", lead.nextFollowUp ? (isLate(lead.nextFollowUp) ? "font-medium text-alert" : isDue(lead.nextFollowUp) ? "font-medium text-fg" : "text-fg") : "text-fg-4")}>
              {lead.nextFollowUp ? when(lead.nextFollowUp) : t("Postavi")}
            </button>
          )}
        >
          {(close) => (
            <>
              {[
                ["Danas poslijepodne", inDays(0, 15)],
                ["Sutra ujutro", inDays(1, 10)],
                ["Za 2 dana", inDays(2, 10)],
                ["Sljedeće sedmice", inDays(7, 10)],
              ].map(([label, iso]) => (
                <MenuItem
                  key={label}
                  onClick={() => {
                    close();
                    patch({ nextFollowUp: iso });
                  }}
                  hint={<span className="text-xs text-fg-3">{when(iso)}</span>}
                >
                  {t(label)}
                </MenuItem>
              ))}
              <div className="my-1 border-t border-line" />
              <div className="p-1">
                <input
                  type="datetime-local"
                  defaultValue={toLocalInput(lead.nextFollowUp)}
                  onChange={(e) => {
                    const iso = fromLocalInput(e.target.value);
                    if (iso) patch({ nextFollowUp: iso });
                  }}
                  className="field"
                  aria-label={t("Tačno vrijeme")}
                />
              </div>
              {lead.nextFollowUp && (
                <MenuItem
                  onClick={() => {
                    close();
                    patch({ nextFollowUp: null });
                  }}
                >
                  {t("Ukloni follow up")}
                </MenuItem>
              )}
            </>
          )}
        </Popover>
      </Prop>
      {lead.source === "sajt" && (
        <Prop label={t("Izvor")}>
          <span className="text-sm font-medium text-alert">{t(lead.origin ?? "Sa sajta")}</span>
        </Prop>
      )}
      <Prop label={t("Radno vrijeme")}>
        <OpenNow hours={lead.hours} />
      </Prop>
      <Prop label={t("Kontakt")}>
        <InlineInput value={lead.contactName ?? ""} placeholder={t("Ime ili uloga")} onSave={(v) => patch({ contactName: v })} />
      </Prop>
      <Prop label={t("Telefon")}>
        <InlineInput value={lead.phone ?? ""} placeholder={t("Dodaj broj")} onSave={(v) => patch({ phone: v })} />
      </Prop>
      <Prop label={t("Email")}>
        <InlineInput value={lead.email ?? ""} placeholder={t("Dodaj email")} type="email" onSave={(v) => patch({ email: v })} />
      </Prop>
      <Prop label={t("Vozila")}>
        <InlineInput value={lead.fleetSize ? String(lead.fleetSize) : ""} placeholder={t("Broj vozila")} inputMode="numeric" onSave={(v) => patch({ fleetSize: v || null })} />
      </Prop>
      <Prop label={t("Vrijednost")}>
        <InlineInput value={lead.dealValue ? String(lead.dealValue) : ""} placeholder={t("KM")} inputMode="numeric" onSave={(v) => patch({ dealValue: v || null })} />
      </Prop>
      <Prop label={t("Sajt")}>
        {lead.website ? (
          <a href={lead.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 truncate text-sm text-fg hover:underline">
            <span className="truncate">{lead.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg-3" />
          </a>
        ) : (
          <span className="flex min-w-0 items-center gap-1">
            <InlineInput value="" placeholder={t("Nije na Googleu, upiši adresu")} onSave={(v) => v.trim() && saveSite(v)} />
            <button onClick={findSite} disabled={finding} className="btn-ghost h-7 shrink-0 px-2 text-xs">
              {finding ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />} {t("Potraži")}
            </button>
          </span>
        )}
      </Prop>
      <Prop label={t("Google")}>
        {lead.rating ? (
          <a href={lead.mapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm text-fg hover:underline">
            <Star className="h-3.5 w-3.5 fill-[#F5B301] text-[#F5B301]" /> {lead.rating.toFixed(1)} <span className="text-fg-3">· {p(lead.reviews, ["recenzija", "recenzije", "recenzija"], ["review", "reviews"])}</span>
          </a>
        ) : (
          <span className="text-sm text-fg-3">{t("Nema ocjena")}</span>
        )}
      </Prop>
      {lead.lastReview && lead.reviews > 0 && (
        <Prop label={t("Zadnja recenzija")}>
          <span className="text-sm text-fg">
            {fmtAge(lead.lastReview, lang)} <span className="text-fg-3">· {fmtDay(lead.lastReview, lang)}</span>
          </span>
        </Prop>
      )}
      <Prop label={t("Grad")}>
        <span className="text-sm text-fg">{lead.city}</span>
      </Prop>
      <Prop label={t("Niša")}>
        <span className="text-sm text-fg">{t(niche.label)}</span>
      </Prop>
    </div>
  );

  const main = (
    <div className="space-y-8">
      <section>
        <h3 className="eyebrow mb-2">{t("Zašto je dobra prilika")}</h3>
        <ul className="overflow-hidden rounded-lg border border-line">
          {shownReasons(lead.reasons).map((r) => (
            <li key={r.key} className="flex h-9 items-center gap-2.5 border-b border-line px-3 text-sm last:border-0">
              <span className={clsx("h-1.5 w-1.5 rounded-full", r.tone === "hot" ? "bg-alert" : r.tone === "warm" ? "bg-s-ponuda" : "bg-fg-4")} />
              <span className="text-fg">{t(r.label)}</span>
              <span className="ml-auto tabular-nums text-xs text-fg-3">{r.points > 0 ? `+${r.points}` : r.points}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="eyebrow mb-2">{t("Analiza sajta")}</h3>
        {lead.source === "sajt" ? (
          <p className="rounded-lg border border-line px-3 py-2.5 text-sm leading-relaxed text-fg-2">
            {t(lead.origin ?? "Javio se preko sajta")}. {t(lead.website ? "Sajt koji je naveo nalazi se u detaljima." : "Nije naveo postojeći sajt.")}
          </p>
        ) : !realSite ? (
          <p className="rounded-lg border border-line px-3 py-2.5 text-sm leading-relaxed text-fg-2">
            {t(s.socialOnly ? "Ima samo Facebook ili Instagram stranicu." : "Na Google profilu nema sajta.")} {t("Gost s mape ne može vidjeti ponudu ni poslati upit.")}
          </p>
        ) : (
          <ul className="rounded-lg border border-line px-3">
            <Check2 ok={s.reachable} label={t("Sajt se otvara")} value={s.loadMs ? `${(s.loadMs / 1000).toFixed(1)} s` : undefined} />
            <Check2 ok={s.reachable ? s.mobileReady : null} label={t("Prilagođen mobitelu")} />
            <Check2 ok={s.reachable && s.speedScore !== null ? s.speedScore >= 70 : null} label={t("Brzina na mobitelu")} value={s.speedScore !== null ? `${s.speedScore}/100` : "mjeri se"} />
            {niche.bookingMatters && <Check2 ok={s.reachable ? s.onlineBooking : null} label={t("Online rezervacija")} />}
            <Check2 ok={s.reachable ? s.https : null} label={t("HTTPS")} />
            <Check2 ok={s.reachable ? s.languages.includes("en") : null} label={t("Engleska verzija")} value={s.languages.length ? s.languages.join(" · ").toUpperCase() : undefined} />
            {s.copyrightYear && <Check2 ok={s.copyrightYear >= new Date().getFullYear() - 2} label={t("Ažuriran")} value={String(s.copyrightYear)} />}
            {s.builder && <Check2 ok={null} label={t("Platforma")} value={s.builder} />}
          </ul>
        )}
      </section>

      <section>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="eyebrow">{t("Poruka za WhatsApp")}</h3>
          <div className="flex gap-1">
            <button onClick={() => navigator.clipboard.writeText(msg).then(() => toast(t("Poruka kopirana.")))} className="btn-ghost h-7 px-2 text-xs">
              <Copy /> {t("Kopiraj")}
            </button>
            {wa && (
              <a href={wa} target="_blank" rel="noreferrer" className="btn-ghost h-7 px-2 text-xs">
                <MessageCircle /> {t("Otvori")}
              </a>
            )}
          </div>
        </div>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} className="field resize-none" aria-label={t("Poruka za WhatsApp")} />
      </section>

      <section>
        <h3 className="eyebrow mb-3">{t("Aktivnost")}</h3>
        <ol className="relative space-y-4 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-line">
          {acts.map((a) => (
            <li key={a.id} className="relative">
              <span className="absolute -left-6 top-0.5 grid h-[0.9375rem] w-[15px] place-items-center rounded-full bg-bg">
                <span className={clsx("h-[0.4375rem] w-[7px] rounded-full", a.type === "dobijen" ? "bg-s-dobijen" : a.type === "nije_zainteresovan" ? "bg-fg-3" : a.type === "biljeska" ? "bg-fg-4" : "bg-s-kontaktiran")} />
              </span>
              <p className="text-sm">
                <span className="font-medium text-fg">{t(ACTIVITY_LABEL[a.type])}</span>
                <span className="text-fg-3"> · {ago(a.createdAt)}</span>
              </p>
              {a.note && <p className="mt-0.5 text-sm leading-relaxed text-fg-2">{a.note}</p>}
            </li>
          ))}
          <li className="relative">
            <span className="absolute -left-6 top-0.5 grid h-[0.9375rem] w-[15px] place-items-center rounded-full bg-bg">
              <span className="h-[0.4375rem] w-[7px] rounded-full border border-fg-4" />
            </span>
            <p className="text-sm text-fg-3">{t(lead.source === "sajt" ? "Dodano sa sajta" : "Dodano iz pretrage")} · {ago(lead.createdAt)}</p>
          </li>
        </ol>
        <div className="mt-4 rounded-lg border border-line bg-bg focus-within:border-fg-3">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && note.trim()) {
                log("biljeska", note.trim());
                setNote("");
              }
            }}
            rows={2}
            placeholder={t("Dodaj bilješku...")}
            className="block w-full resize-none bg-transparent px-3 py-2.5 text-sm text-fg outline-none placeholder:text-fg-3"
            aria-label={t("Bilješka")}
          />
          <div className="flex items-center justify-end gap-2 px-2 pb-2">
            <span className="text-xs text-fg-3">{t("Ctrl + Enter")}</span>
            <button
              disabled={!note.trim()}
              onClick={() => {
                log("biljeska", note.trim());
                setNote("");
              }}
              className="btn h-7 px-2.5 text-xs"
            >
              {t("Dodaj")}
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const header = (
    <div className="flex items-start gap-3">
      <Avatar name={lead.name} size={36} />
      <div className="min-w-0 flex-1">
        <h1 className={clsx("font-semibold tracking-tight text-fg", variant === "page" ? "text-xl" : "text-lg")}>{lead.name}</h1>
        <p className="mt-0.5 truncate text-sm text-fg-3">{lead.address || lead.city}</p>
      </div>
    </div>
  );

  const actions = (
    <div className="flex gap-2">
      <a href={tel ? `tel:${tel}` : undefined} className={clsx("btn-solid", !tel && "pointer-events-none opacity-50")}>
        <Phone /> {lead.phone ?? t("Nema broja")}
      </a>
      {wa && (
        <a href={wa} target="_blank" rel="noreferrer" className="btn" aria-label={t("WhatsApp")}>
          <MessageCircle /> <span className="hidden sm:inline">{t("WhatsApp")}</span>
        </a>
      )}
      <a href={lead.mapsUrl} target="_blank" rel="noreferrer" className="btn" aria-label={t("Google mapa")}>
        <MapPin /> <span className="hidden sm:inline">{t("Mapa")}</span>
      </a>
      <button onClick={remove} className="btn-ghost ml-auto w-8 px-0" aria-label={t("Obriši firmu")} title={t("Obriši")}>
        <Trash2 />
      </button>
    </div>
  );

  if (variant === "peek")
    return (
      <div className="space-y-6">
        {header}
        {actions}
        <div className="rounded-lg border border-line px-3 py-1.5">{props}</div>
        {main}
      </div>
    );

  return (
    <div className="grid min-h-[calc(100vh-48px)] lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="mx-auto w-full max-w-[760px] space-y-6 px-5 py-8 lg:px-10">
        {header}
        {actions}
        <div className="lg:hidden">
          <div className="rounded-lg border border-line px-3 py-1.5">{props}</div>
        </div>
        {main}
      </div>
      <aside className="hidden border-l border-line bg-bg-subtle px-5 py-6 lg:block">
        <h3 className="eyebrow mb-2">{t("Detalji")}</h3>
        {props}
        {lead.dealValue ? <p className="mt-6 text-xs text-fg-3">{t("Ponuda")} {km(lead.dealValue)}</p> : null}
      </aside>
    </div>
  );
}
