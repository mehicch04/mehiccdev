"use client";
import { useT } from "./I18n";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { CalendarClock, CalendarPlus, Check, ChevronLeft, ChevronRight, Globe, Loader2, Mail, MessageCircle, Phone, RefreshCw, Send, Video, X } from "lucide-react";
import { googleCalendarUrl } from "@/lib/calendar";
import type { Booking, Status } from "@/lib/db";
import { Topbar } from "./Shell";
import { Kbd, useToast } from "./ui";

const OPEN = [1, 3, 5, 6];
const SLOTS = ["11:00", "12:00", "13:00", "14:00"];
const MONTHS = ["januar", "februar", "mart", "april", "maj", "juni", "juli", "august", "septembar", "oktobar", "novembar", "decembar"];
const DAY_LONG = ["Nedjelja", "Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota"];
const DAY_SHORT = ["ned", "pon", "uto", "sri", "čet", "pet", "sub"];
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAY_LONG_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAY_SHORT_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
type L = "bs" | "en";
const dayShort = (d: Date, lang: L) => (lang === "en" ? DAY_SHORT_EN : DAY_SHORT)[d.getDay()];

const ST: Record<Status, { l: string; dot: string; bar: string; cell: string }> = {
  pending: { l: "Čeka odobrenje", dot: "bg-alert", bar: "border-l-alert", cell: "bg-alert/[.07]" },
  approved: { l: "Odobreno", dot: "bg-s-dobijen", bar: "border-l-s-dobijen", cell: "bg-s-dobijen/[.08]" },
  declined: { l: "Odbijeno", dot: "bg-fg-4", bar: "border-l-fg-4", cell: "bg-bg-muted" },
  cancelled: { l: "Otkazano", dot: "bg-fg-4", bar: "border-l-fg-4", cell: "bg-bg-muted" },
};

const pad = (n: number) => String(n).padStart(2, "0");
const key = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const monday = (d: Date) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
};
const plus = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
const startWeek = () => {
  const t = new Date();
  return t.getDay() === 0 ? plus(monday(t), 7) : monday(t);
};
const longDay = (s: string, lang: L = "bs") => {
  const d = parse(s);
  return lang === "en" ? `${DAY_LONG_EN[d.getDay()]}, ${MONTHS_EN[d.getMonth()]} ${d.getDate()}` : `${DAY_LONG[d.getDay()]}, ${d.getDate()}. ${MONTHS[d.getMonth()]}`;
};
const sent = (ms: number, lang: L = "bs") => {
  const d = new Date(ms);
  return lang === "en" ? `${MONTHS_EN[d.getMonth()]} ${d.getDate()} at ${pad(d.getHours())}:${pad(d.getMinutes())}` : `${d.getDate()}. ${MONTHS[d.getMonth()]} u ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const active = (b: Booking) => b.status === "pending" || b.status === "approved";

function StatusDot({ s }: { s: Status }) {
  const { t, lang, when, ago, p } = useT();
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-fg-2">
      <span className={clsx("h-2 w-2 rounded-full", ST[s].dot)} />
      {t(ST[s].l)}
    </span>
  );
}

function Detail({ b, meetDefault, onSaved, onClose }: { b: Booking; meetDefault: string; onSaved: (b: Booking) => void; onClose: () => void }) {
  const { t, lang, when, ago, p } = useT();
  const toast = useToast();
  const [meet, setMeet] = useState(b.meet ?? meetDefault);
  const [busy, setBusy] = useState<"" | "approve" | "decline" | "cancel">("");
  const [err, setErr] = useState("");

  const act = async (action: "approve" | "decline" | "cancel") => {
    if (action === "decline" && !window.confirm(t("Odbiti termin? {name} dobija email da izabere novi termin.", { name: b.name }))) return;
    if (action === "cancel" && !window.confirm(t("Otkazati poziv? {name} dobija email o otkazivanju.", { name: b.name }))) return;
    setBusy(action);
    setErr("");
    const r = await fetch("/api/admin/bookings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: b.id, action, meet }) }).catch(() => null);
    setBusy("");
    if (!r?.ok) return setErr(t(r?.status === 422 ? "Unesi ispravan link koji počinje sa https://" : "Akcija nije uspjela, pokušaj ponovo."));
    const j = (await r.json()) as { booking: Booking; mailed: boolean };
    onSaved(j.booking);
    const what = t(action === "approve" ? (b.status === "approved" ? "Link je poslan ponovo" : "Termin je odobren") : action === "decline" ? "Termin je odbijen" : "Poziv je otkazan");
    toast(t(j.mailed ? "{what}, klijent je dobio email." : "{what}, ali email klijentu nije poslan.", { what }));
  };

  const wa = `https://wa.me/${b.phone.replace(/\D/g, "")}`;

  return (
    <div className="animate-in space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <StatusDot s={b.status} />
          <h2 className="mt-2 text-lg font-semibold tracking-tight text-fg">{b.name}</h2>
          <p className="text-sm text-fg">
            {t("{d} u {t}", { d: longDay(b.date, lang), t: b.time })}
          </p>
          <p className="text-sm text-fg-3">{t("30 minuta, Google Meet")}{b.lang === "en" ? t(", na engleskom") : ""}</p>
        </div>
        <button onClick={onClose} className="btn-ghost h-8 w-8 px-0" aria-label={t("Zatvori")}>
          <X />
        </button>
      </div>

      {(b.topic || b.site) && (
        <div className="flex flex-wrap items-center gap-2">
          {b.topic && <span className="rounded-md border border-line px-2 py-0.5 text-xs font-medium text-fg-2">{b.topic}</span>}
          {b.site && (
            <a href={b.site} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-fg-2 underline decoration-fg-4 underline-offset-4 hover:text-fg">
              <Globe className="h-3.5 w-3.5" /> {b.site.replace(/^https?:\/\//, "")}
            </a>
          )}
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        <a href={`tel:${b.phone}`} className="btn-solid">
          <Phone /> {t("Pozovi")}
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn">
          <MessageCircle /> {t("WhatsApp")}
        </a>
        <a href={`mailto:${b.email}`} className="btn">
          <Mail /> {t("Email")}
        </a>
      </div>

      <div className="rounded-lg border border-line px-3 py-1">
        <div className="flex h-8 items-center gap-3 text-sm">
          <span className="w-16 text-fg-3">{t("Telefon")}</span>
          <span className="truncate text-fg">{b.phone}</span>
        </div>
        <div className="flex h-8 items-center gap-3 text-sm">
          <span className="w-16 text-fg-3">{t("Email")}</span>
          <span className="truncate text-fg">{b.email}</span>
        </div>
        <div className="flex h-8 items-center gap-3 text-sm">
          <span className="w-16 text-fg-3">{t("Poslano")}</span>
          <span className="truncate text-fg-2">{sent(b.createdAt, lang)}</span>
        </div>
      </div>

      {b.note && (
        <div>
          <p className="eyebrow mb-1.5">{t("O projektu")}</p>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-fg">{b.note}</p>
        </div>
      )}

      <div className="border-t border-line pt-5">
        {active(b) && (
          <>
            <label className="eyebrow" htmlFor={`meet-${b.id}`}>
              {t("Link za poziv")}
            </label>
            <input id={`meet-${b.id}`} value={meet} onChange={(e) => setMeet(e.target.value)} placeholder={t("https://meet.google.com/...")} className="field mt-1.5 h-9" />
            <p className="mt-1.5 text-xs text-fg-3">{t("Klijent dobija ovaj link u emailu, s pozivnicom za kalendar.")}</p>
            {err && <p className="mt-2 text-sm text-alert">{err}</p>}
          </>
        )}

        {b.status === "pending" && (
          <div className="mt-4 flex flex-col gap-2">
            <button disabled={!!busy} onClick={() => act("approve")} className="btn-solid h-9">
              {busy === "approve" ? <Loader2 className="animate-spin" /> : <Check />} Odobri i pošalji link
            </button>
            <button disabled={!!busy} onClick={() => act("decline")} className="btn h-9 text-alert">
              {busy === "decline" && <Loader2 className="animate-spin" />} Odbij termin
            </button>
          </div>
        )}

        {b.status === "approved" && (
          <div className="mt-4 flex flex-col gap-2">
            <button disabled={!!busy} onClick={() => act("approve")} className="btn-solid h-9">
              {busy === "approve" ? <Loader2 className="animate-spin" /> : <Send />} Pošalji link ponovo
            </button>
            <div className="grid grid-cols-2 gap-2">
              <a href={googleCalendarUrl(b)} target="_blank" rel="noopener noreferrer" className="btn">
                <CalendarPlus /> {t("Google kalendar")}
              </a>
              {b.meet ? (
                <a href={b.meet} target="_blank" rel="noopener noreferrer" className="btn">
                  <Video /> {t("Otvori Meet")}
                </a>
              ) : (
                <span />
              )}
            </div>
            <button disabled={!!busy} onClick={() => act("cancel")} className="btn-ghost mt-1 h-8 text-alert">
              {t("Otkaži poziv")}
            </button>
          </div>
        )}

        {(b.status === "declined" || b.status === "cancelled") && (
          <p className="text-sm leading-relaxed text-fg-2">{t(b.status === "declined" ? "Termin je odbijen. Klijent je dobio email s linkom da izabere novi termin." : "Poziv je otkazan. Klijent je dobio email s linkom da izabere novi termin.")}</p>
        )}
      </div>
    </div>
  );
}

type Tab = "pending" | "upcoming" | "past" | "closed";

export default function Termini() {
  const { t, lang, when, ago, p } = useT();
  const [data, setData] = useState<Booking[]>([]);
  const [meetDefault, setMeetDefault] = useState("");
  const [mailOn, setMailOn] = useState(true);
  const [fail, setFail] = useState("");
  const [loading, setLoading] = useState(true);
  const [blocks, setBlocks] = useState<string[]>([]);
  const [wait, setWait] = useState("");
  const toast = useToast();
  const [sel, setSel] = useState<string | null>(null);
  const [wk, setWk] = useState(startWeek);
  const [tab, setTab] = useState<Tab>("pending");
  const jumped = useRef(false);

  const load = useCallback(async () => {
    setLoading(true);
    const r = await fetch("/api/admin/bookings", { cache: "no-store" }).catch(() => null);
    setLoading(false);
    if (r?.status === 401) return window.location.reload();
    if (!r?.ok) return setFail(r?.status === 503 ? "Baza nije podešena. Na Vercelu poveži Upstash Redis (Storage)." : "Učitavanje nije uspjelo.");
    const j = (await r.json()) as { bookings: Booking[]; blocks?: string[]; meet: string; mail: boolean };
    setFail("");
    setBlocks(j.blocks ?? []);
    setData(j.bookings);
    setMeetDefault(j.meet);
    setMailOn(j.mail);
  }, []);

  useEffect(() => {
    load();
    const id = new URLSearchParams(window.location.search).get("b");
    if (id) setSel(id);
  }, [load]);

  useEffect(() => {
    if (jumped.current || !sel) return;
    const b = data.find((x) => x.id === sel);
    if (b) {
      setWk(monday(parse(b.date)));
      jumped.current = true;
    }
  }, [sel, data]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      if (e.key === "Escape") setSel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const mark = async (id: string, set: string[], clear: string[]) => {
    setWait(id);
    const r = await fetch("/api/admin/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ set, clear }) }).catch(() => null);
    setWait("");
    if (!r?.ok) return toast(t("Akcija nije uspjela, pokušaj ponovo."));
    setBlocks(((await r.json()) as { blocks: string[] }).blocks);
  };

  const saved = (b: Booking) => setData((d) => d.map((x) => (x.id === b.id ? b : x)));

  const today = key(new Date());
  const lists = useMemo(
    () => ({
      pending: data.filter((b) => b.status === "pending"),
      upcoming: data.filter((b) => b.status === "approved" && b.date >= today),
      past: data.filter((b) => b.status === "approved" && b.date < today).reverse(),
      closed: data.filter((b) => b.status === "declined" || b.status === "cancelled").reverse(),
    }),
    [data, today],
  );
  const thisWeek = useMemo(() => {
    const s = key(startWeek());
    const e = key(plus(startWeek(), 6));
    return data.filter((b) => b.status === "approved" && b.date >= today && b.date >= s && b.date <= e).length;
  }, [data, today]);
  const next = lists.upcoming[0];
  const days = OPEN.map((dow) => plus(wk, dow - 1));
  const at = useMemo(() => {
    const m: Record<string, Booking> = {};
    data.filter(active).forEach((b) => (m[`${b.date} ${b.time}`] ??= b));
    return m;
  }, [data]);
  const end = plus(wk, 5);
  const weekLabel =
    lang === "en"
      ? `${MONTHS_EN[wk.getMonth()]} ${wk.getDate()} to ${wk.getMonth() === end.getMonth() ? "" : MONTHS_EN[end.getMonth()] + " "}${end.getDate()}`
      : wk.getMonth() === end.getMonth()
        ? `${wk.getDate()}. do ${end.getDate()}. ${MONTHS[end.getMonth()]}`
        : `${wk.getDate()}. ${MONTHS[wk.getMonth()]} do ${end.getDate()}. ${MONTHS[end.getMonth()]}`;
  const current = data.find((b) => b.id === sel) ?? null;
  const TABS: [Tab, string][] = [
    ["pending", "Na čekanju"],
    ["upcoming", "Predstojeći"],
    ["past", "Prošli"],
    ["closed", "Odbijeni"],
  ];

  return (
    <>
      <Topbar crumbs={[{ label: t("Termini"), icon: <CalendarClock className="h-4 w-4" /> }]}>
        <button onClick={load} className="btn-ghost h-8 w-8 px-0" aria-label={t("Osvježi")} title={t("Osvježi")}>
          <RefreshCw className={loading ? "animate-spin" : ""} />
        </button>
      </Topbar>

      <div className={clsx("mx-auto max-w-[1180px] px-4 py-6 lg:px-8 lg:py-8", current && "xl:pr-[420px]")}>
        {fail && <p className="mb-4 rounded-lg border border-alert/30 px-3.5 py-2.5 text-sm text-alert">{t(fail)}</p>}
        {!mailOn && <p className="mb-4 rounded-lg border border-line bg-bg-subtle px-3.5 py-2.5 text-sm text-fg-2">{t("Emailovi se ne šalju dok RESEND_API_KEY nije podešen na Vercelu.")}</p>}

        <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-line md:grid-cols-4">
          <button onClick={() => setTab("pending")} className="px-4 py-3.5 text-left transition-colors hover:bg-bg-hover">
            <p className="text-xs text-fg-3">{t("Na čekanju")}</p>
            <p className={clsx("mt-1 text-[1.375rem] font-semibold leading-7 tabular-nums", lists.pending.length ? "text-alert" : "text-fg")}>{lists.pending.length}</p>
          </button>
          <div className="border-l border-line px-4 py-3.5">
            <p className="text-xs text-fg-3">{t("Ove sedmice")}</p>
            <p className="mt-1 text-[1.375rem] font-semibold leading-7 tabular-nums text-fg">{thisWeek}</p>
          </div>
          <div className="border-t border-line px-4 py-3.5 md:border-l md:border-t-0">
            <p className="text-xs text-fg-3">{t("Predstojeći")}</p>
            <p className="mt-1 text-[1.375rem] font-semibold leading-7 tabular-nums text-fg">{lists.upcoming.length}</p>
          </div>
          <button disabled={!next} onClick={() => next && setSel(next.id)} className="border-l border-t border-line px-4 py-3.5 text-left transition-colors hover:bg-bg-hover md:border-t-0">
            <p className="text-xs text-fg-3">{t("Sljedeći poziv")}</p>
            {next ? (
              <>
                <p className="mt-1 truncate text-sm font-medium text-fg">{next.name}</p>
                <p className="text-xs text-fg-3">
                  {t("{d} u {t}", { d: longDay(next.date, lang), t: next.time })}
                </p>
              </>
            ) : (
              <p className="mt-1 text-sm text-fg-3">{t("Nema zakazanih")}</p>
            )}
          </button>
        </div>

        <section className="mt-6 overflow-hidden rounded-lg border border-line">
          <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-bg-subtle px-3.5 py-2">
            <div className="text-sm">
              <span className="font-medium text-fg">{t("Kalendar")}</span>
              <span className="ml-2 text-fg-3">
                {weekLabel} {end.getFullYear()}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setWk(startWeek())} className="btn-ghost h-7 px-2 text-xs">
                {t("Ova sedmica")}
              </button>
              <button onClick={() => setWk(plus(wk, -7))} className="btn-ghost h-7 w-7 px-0" aria-label={t("Prethodna sedmica")}>
                <ChevronLeft />
              </button>
              <button onClick={() => setWk(plus(wk, 7))} className="btn-ghost h-7 w-7 px-0" aria-label={t("Sljedeća sedmica")}>
                <ChevronRight />
              </button>
            </div>
          </header>
          <div className="overflow-x-auto">
            <div className="grid min-w-[35rem] grid-cols-[56px_repeat(4,minmax(0,1fr))]">
              <span className="border-b border-line" />
              {days.map((d) => {
                const isToday = key(d) === today;
                return (
                  <div key={key(d)} className="border-b border-l border-line px-3 py-2">
                    <span className={clsx("text-xs", isToday ? "font-medium text-alert" : "text-fg-3")}>{dayShort(d, lang)}</span>{" "}
                    <span className={clsx("text-sm font-medium tabular-nums", isToday ? "text-alert" : "text-fg")}>{d.getDate()}.</span>
                  </div>
                );
              })}
              {SLOTS.map((slot, ti) => (
                <Fragment key={slot}>
                  <p className={clsx("px-3 pt-2 text-xs tabular-nums text-fg-3", ti < SLOTS.length - 1 && "border-b border-line")}>{slot}</p>
                  {days.map((d) => {
                    const b = at[`${key(d)} ${slot}`];
                    const past = key(d) < today;
                    const cls = clsx("h-16 border-l border-line p-1", ti < SLOTS.length - 1 && "border-b");
                    if (!b) {
                      if (key(d) <= today) return <div key={key(d)} className={clsx(cls, "bg-bg-subtle")} />;
                      const one = `${key(d)} ${slot}`;
                      const every = `w${d.getDay()} ${slot}`;
                      const week = blocks.includes(every);
                      if (week || blocks.includes(one)) {
                        return (
                          <div key={key(d)} className={cls}>
                            <div className={clsx("flex h-full flex-col justify-between rounded-md bg-bg-muted px-2 py-1 transition-opacity", wait === one && "opacity-50")}>
                              <p className="flex items-center justify-between text-sm font-medium text-fg-2">
                                {t(week ? "Zauzeto svake sedmice" : "Zauzeto")}
                                <button disabled={!!wait} onClick={() => mark(one, [], [one, every])} className="grid h-6 w-6 place-items-center rounded text-fg-3 hover:bg-bg-hover hover:text-fg" aria-label={t("Oslobodi termin")} title={t("Oslobodi termin")}>
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </p>
                              {!week && (
                                <button disabled={!!wait} onClick={() => mark(one, [every], [one])} className="self-start text-xs text-fg-3 underline decoration-fg-4 underline-offset-2 hover:text-fg">
                                  {t("Ponavljaj svake sedmice")}
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      }
                      return (
                        <div key={key(d)} className={cls}>
                          <button disabled={!!wait} onClick={() => mark(one, [one], [])} className="group h-full w-full rounded-md px-2 text-left text-xs text-fg-4 transition-colors hover:bg-bg-hover hover:text-fg">
                            <span className="group-hover:hidden group-focus-visible:hidden">{t("Slobodno")}</span>
                            <span className="hidden group-hover:inline group-focus-visible:inline">{t("Označi kao zauzeto")}</span>
                          </button>
                        </div>
                      );
                    }
                    return (
                      <div key={key(d)} className={cls}>
                        <button
                          onClick={() => setSel(b.id)}
                          className={clsx(
                            "h-full w-full rounded-md border-l-2 px-2 py-1 text-left transition",
                            ST[b.status].bar,
                            ST[b.status].cell,
                            sel === b.id ? "ring-1 ring-fg-3" : "hover:brightness-95",
                            past && "opacity-60",
                          )}
                        >
                          <p className="truncate text-sm font-medium text-fg">{b.name}</p>
                          <p className="truncate text-xs text-fg-3">{t(ST[b.status].l)}</p>
                        </button>
                      </div>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>
          <p className="border-t border-line px-3.5 py-2.5 text-xs text-fg-3">{t("Klikni na slobodan termin kad imaš druge obaveze. Na sajtu se odmah vidi kao zauzet i niko ga ne može izabrati.")}</p>
        </section>

        <section className="mt-6 overflow-hidden rounded-lg border border-line">
          <div className="flex gap-1 overflow-x-auto border-b border-line px-2 py-1.5">
            {TABS.map(([k, l]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={clsx("flex h-7 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-sm transition-colors", tab === k ? "bg-bg-hover font-medium text-fg" : "text-fg-3 hover:text-fg")}
              >
                {t(l)} <span className="tabular-nums text-fg-3">{lists[k].length}</span>
              </button>
            ))}
          </div>
          {lists[tab].length === 0 && <p className="px-4 py-10 text-center text-sm text-fg-3">{t("Ovdje još nema ničega.")}</p>}
          {lists[tab].map((b) => {
            const d = parse(b.date);
            return (
              <button
                key={b.id}
                onClick={() => {
                  setSel(b.id);
                  setWk(monday(d));
                }}
                className={clsx("flex h-12 w-full items-center gap-3 border-b border-line px-3.5 text-left text-sm last:border-0 hover:bg-bg-hover", sel === b.id && "bg-bg-hover")}
              >
                <span className={clsx("h-2 w-2 shrink-0 rounded-full", ST[b.status].dot)} />
                <span className="w-24 shrink-0 tabular-nums text-fg-3">
                  {dayShort(d, lang)} {d.getDate()}. {b.time}
                </span>
                <span className="min-w-0 truncate font-medium text-fg">{b.name}</span>
                <span className="ml-auto hidden shrink-0 text-fg-3 sm:inline">{b.phone}</span>
              </button>
            );
          })}
        </section>
      </div>

      {current && (
        <>
          <div className="fixed inset-0 z-40 bg-black/10 xl:hidden" onClick={() => setSel(null)} />
          <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-[400px] animate-slide overflow-y-auto border-l border-line bg-bg-panel p-5 shadow-pop" aria-label={t("Detalji termina")}>
            <p className="mb-4 flex items-center gap-1 text-xs text-fg-3">
              <Kbd>Esc</Kbd> {t("zatvori")}
            </p>
            <Detail key={current.id} b={current} meetDefault={meetDefault} onSaved={saved} onClose={() => setSel(null)} />
          </aside>
        </>
      )}
    </>
  );
}
