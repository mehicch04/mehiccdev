"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { CalendarCheck, Phone } from "lucide-react";
import type { Activity, Lead } from "@/lib/leads/types";
import { ACTIVITY_LABEL, STAGES } from "@/lib/leads/config";
import { fmtAgo, fmtWhen, km, parts } from "@/lib/leads/format";
import { Topbar } from "./Shell";
import { shownReasons } from "@/lib/leads/score";
import Peek from "./Peek";
import { Avatar, Kbd, Priority, StatusIcon } from "./ui";
import { useT } from "./I18n";

const DAYS = ["nedjelja", "ponedjeljak", "utorak", "srijeda", "četvrtak", "petak", "subota"];
const MONTHS = ["januar", "februar", "mart", "april", "maj", "juni", "juli", "august", "septembar", "oktobar", "novembar", "decembar"];
const GOAL = 40;

function Group({ title, count, tone, children }: { title: string; count: number; tone?: "late"; children: React.ReactNode }) {
  const { t, lang, when, ago, p } = useT();
  return (
    <section className="overflow-hidden rounded-lg border border-line">
      <header className="flex h-9 items-center gap-2 border-b border-line bg-bg-subtle px-3.5 text-sm">
        <span className={clsx("font-medium", tone === "late" ? "text-alert" : "text-fg")}>{title}</span>
        <span className="tabular-nums text-fg-3">{count}</span>
      </header>
      {children}
    </section>
  );
}

export default function Danas({
  late,
  today,
  fresh,
  freshTotal,
  leads,
  activities,
  names,
  callsWeek,
  termini,
}: {
  late: Lead[];
  today: Lead[];
  fresh: Lead[];
  freshTotal: number;
  leads: Lead[];
  activities: Activity[];
  names: Record<string, string>;
  callsWeek: number;
  termini: { pending: number; next: { id: string; name: string; date: string; time: string } | null };
}) {
  const { t, lang, when, ago, p } = useT();
  const [peek, setPeek] = useState<string | null>(null);
  const close = useCallback(() => setPeek(null), []);
  const d = parts();
  const offers = leads.filter((l) => l.stage === "ponuda");
  const won = leads.filter((l) => l.stage === "dobijen");
  const queue = late.length + today.length + freshTotal;
  const maxStage = Math.max(1, ...STAGES.map((s) => leads.filter((l) => l.stage === s.key).length));

  const Row = ({ l, right }: { l: Lead; right: React.ReactNode }) => (
    <button onClick={() => setPeek(l.id)} className={clsx("flex h-11 w-full items-center gap-3 border-b border-line px-3.5 text-left text-sm last:border-0 hover:bg-bg-hover", peek === l.id && "bg-bg-hover")}>
      <Priority score={l.score} />
      <StatusIcon stage={l.stage} />
      <Avatar name={l.name} />
      <span className="min-w-0 truncate font-medium text-fg">{l.name}</span>
      <span className="hidden shrink-0 text-fg-3 sm:inline">{l.city}</span>
      <span className="ml-auto shrink-0">{right}</span>
    </button>
  );

  return (
    <>
      <Topbar crumbs={[{ label: "Danas", icon: <CalendarCheck className="h-4 w-4" /> }]}>
        <Link href="/admin/pozivi" className="btn-solid">
          <Phone /> {t("Kreni s pozivima")}
          <span className="ml-1 hidden gap-0.5 opacity-60 sm:flex">
            <span className="text-[0.6875rem]">G</span>
            <span className="text-[0.6875rem]">P</span>
          </span>
        </Link>
      </Topbar>

      <div className={clsx("mx-auto max-w-[1080px] px-4 py-8 transition-[padding] lg:px-8", peek && "xl:pr-[580px]")}>
        <h1 className="text-xl font-semibold tracking-tight text-fg">{t(d.h < 12 ? "Dobro jutro, Bakire" : d.h < 18 ? "Dobar dan, Bakire" : "Dobro veče, Bakire")}</h1>
        <p className="mt-0.5 text-sm text-fg-3">
          {lang === "en" ? `${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.wd]}, ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.m - 1]} ${d.d}` : `${DAYS[d.wd]}, ${d.d}. ${MONTHS[d.m - 1]}`} · {t("{n} na listi za pozive", { n: queue })}
        </p>

        <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-lg border border-line md:grid-cols-4">
          {[
            { label: t("Danas na redu"), value: String(late.length + today.length + Math.min(freshTotal, 20)), sub: `${p(late.length + today.length, ["follow up", "follow upa", "follow upa"], ["follow up", "follow ups"])} · ${p(Math.min(freshTotal, 20), ["nova", "nove", "novih"], ["new", "new"])}` },
            { label: t("Pozivi ove sedmice"), value: `${callsWeek}`, sub: t("cilj {n}", { n: GOAL }), bar: callsWeek / GOAL },
            { label: t("Otvorene ponude"), value: km(offers.reduce((s, l) => s + (l.dealValue ?? 0), 0)), sub: p(offers.length, ["ponuda", "ponude", "ponuda"], ["proposal", "proposals"]) },
            { label: t("Dobijeno"), value: km(won.reduce((s, l) => s + (l.dealValue ?? 0), 0)), sub: p(won.length, ["posao", "posla", "poslova"], ["deal", "deals"]) },
          ].map((s, i) => (
            <div key={t(s.label)} className={clsx("px-4 py-3.5", i % 2 === 1 && "border-l border-line", i >= 2 && "border-t border-line md:border-t-0", i === 2 && "md:border-l")}>
              <p className="text-xs text-fg-3">{t(s.label)}</p>
              <p className="mt-1 text-[1.375rem] font-semibold leading-7 tracking-tight tabular-nums text-fg">{s.value}</p>
              {"bar" in s && s.bar !== undefined ? (
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-bg-muted">
                    <div className="h-full rounded-full bg-fg" style={{ width: `${Math.min(100, Math.round(s.bar * 100))}%` }} />
                  </div>
                  <span className="text-xs text-fg-3">{s.sub}</span>
                </div>
              ) : (
                <p className="mt-0.5 text-xs text-fg-3">{s.sub}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-4">
            {late.length > 0 && (
              <Group title={t("Kasni")} count={late.length} tone="late">
                {late.map((l) => (
                  <Row key={l.id} l={l} right={<span className="text-xs font-medium text-alert">{when(l.nextFollowUp)}</span>} />
                ))}
              </Group>
            )}
            <Group title={t("Follow up danas")} count={today.length}>
              {today.length ? (
                today.map((l) => <Row key={l.id} l={l} right={<span className="text-xs tabular-nums text-fg-2">{when(l.nextFollowUp)}</span>} />)
              ) : (
                <p className="px-3.5 py-6 text-center text-sm text-fg-3">{t("Nema zakazanih follow upa za danas.")}</p>
              )}
            </Group>
            <Group title={t("Najbolje nove prilike")} count={freshTotal}>
              {fresh.map((l) => (
                <Row key={l.id} l={l} right={<span className="hidden truncate text-xs text-fg-3 sm:inline">{t(shownReasons(l.reasons)[0]?.label ?? "")}</span>} />
              ))}
              {freshTotal > fresh.length && (
                <Link href="/admin/firme?f=vruce" className="flex h-9 items-center px-3.5 text-xs text-fg-3 hover:text-fg">
                  {t("Prikaži sve")}
                </Link>
              )}
            </Group>
          </div>

          <aside className="space-y-6">
            <section>
              <h2 className="eyebrow mb-2">{t("Termini sa sajta")}</h2>
              <Link href={termini.next ? `/admin/termini?b=${termini.next.id}` : "/admin/termini"} className="block rounded-lg border border-line px-3.5 py-3 transition-colors hover:bg-bg-hover">
                {termini.next ? (
                  <>
                    <p className="text-sm font-medium text-fg">{termini.next.name}</p>
                    <p className="text-xs text-fg-3">
                      {t("{d} u {t}", { d: `${termini.next.date.split("-").reverse().slice(0, 2).map(Number).join(". ")}.`, t: termini.next.time })}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-fg-3">{t("Nema zakazanih poziva")}</p>
                )}
                {termini.pending > 0 && <p className="mt-2 text-xs font-medium text-alert">{lang === "en" ? `${termini.pending} awaiting approval` : `${p(termini.pending, ["termin", "termina", "termina"], ["", ""])} ${termini.pending % 10 >= 2 && termini.pending % 10 <= 4 && (termini.pending % 100 < 12 || termini.pending % 100 > 14) ? "čekaju" : "čeka"} odobrenje`}</p>}
              </Link>
            </section>
            <section>
              <h2 className="eyebrow mb-2">{t("Po fazama")}</h2>
              <ul className="space-y-1">
                {STAGES.map((s) => {
                  const n = leads.filter((l) => l.stage === s.key).length;
                  return (
                    <li key={s.key}>
                      <Link href="/admin/firme?view=tabla" className="flex h-8 items-center gap-2.5 rounded-md px-2 text-sm hover:bg-bg-hover">
                        <StatusIcon stage={s.key} />
                        <span className="w-24 text-fg-2">{t(s.label)}</span>
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-muted">
                          <span className="block h-full rounded-full bg-fg-3" style={{ width: `${(n / maxStage) * 100}%` }} />
                        </span>
                        <span className="w-6 text-right tabular-nums text-fg-3">{n}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
            <section>
              <h2 className="eyebrow mb-2">{t("Aktivnost")}</h2>
              <ul className="space-y-3">
                {activities.map((a) => (
                  <li key={a.id} className="text-sm">
                    <button onClick={() => setPeek(a.leadId)} className="text-left">
                      <span className="font-medium text-fg hover:underline">{names[a.leadId]}</span>
                      <span className="text-fg-3"> · {t(ACTIVITY_LABEL[a.type]).toLowerCase()}</span>
                    </button>
                    <p className="text-xs text-fg-3">{ago(a.createdAt)}</p>
                  </li>
                ))}
              </ul>
            </section>
            <p className="hidden items-center gap-1.5 text-xs text-fg-3 lg:flex">
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd> {t("brza pretraga")}
            </p>
          </aside>
        </div>
      </div>

      <Peek id={peek} onClose={close} onChange={() => {}} />
    </>
  );
}
