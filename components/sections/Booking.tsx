"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Loader2, Video } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { waLink } from "@/lib/contact";
import { toE164 } from "@/lib/phone";
import { PhoneInput } from "@/components/ui/PhoneInput";
import { Field } from "@/components/ui/Field";
import { Head } from "@/components/ui/kit";

type Lang = "bs" | "en";

const T = {
  bs: {
    h: "Zakažite poziv",
    sub: "Izaberite dan i vrijeme. Poziv je besplatan, traje 30 minuta, a na kraju znate okvirnu cijenu i rok.",
    role: "Osnivač, mehiccdev",
    title: "Upoznavanje i plan projekta",
    meta: ["30 minuta", "Google Meet ili telefon", "Pon, sri, pet i sub, od 11 do 15 h"],
    thisWeek: "Ova sedmica",
    nextWeek: "Sljedeća sedmica",
    s1: "Izaberite dan",
    s2: "Izaberite vrijeme",
    s3: "Vaši podaci",
    months: ["januar", "februar", "mart", "april", "maj", "juni", "juli", "august", "septembar", "oktobar", "novembar", "decembar"],
    days: ["Pon", "Uto", "Sri", "Čet", "Pet", "Sub", "Ned"],
    dayLong: ["Nedjelja", "Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota"],
    tz: "Vrijeme: Sarajevo (CET)",
    taken: "Zauzeto",
    legend: ["Slobodno", "Još malo termina", "Popunjeno"],
    pick: "Izaberite vrijeme",
    cont: "Nastavite",
    at: "u",
    dur: "30 minuta",
    name: "Ime i prezime",
    email: "Email",
    note: "Kratko o projektu",
    phone: "Broj telefona",
    site: "Vaš sajt",
    topicL: "Šta vam treba?",
    topics: ["Novi sajt", "Web aplikacija", "Sistem za rezervacije", "Redizajn", "Marketing"],
    confirm: "Pošaljite zahtjev",
    errTaken: "Ovaj termin je neko upravo zauzeo. Izaberite drugi.",
    change: "Promijenite termin",
    doneH: "Zahtjev je poslan",
    doneP: "Na email vam stiže potvrda da smo primili zahtjev. Link za poziv šaljemo čim odobrimo termin.",
    opt: "nije obavezno", choose: "Izaberite", codeL: "Pozivni broj",
    eName: "Upišite ime i prezime", eMail: "Upišite ispravan email, npr. ime@firma.ba", ePhone: "Upišite ispravan broj telefona",
    errSend: "Slanje nije uspjelo. Pokušajte ponovo ili nam",
    alt: "Radije pišete?",
    altForm: "Kontakt forma",
    wa: "pišite na WhatsApp",
    prev: "Prethodni mjesec",
    next: "Sljedeći mjesec",
  },
  en: {
    h: "Book a call",
    sub: "Pick a day and time. The call is free, takes 30 minutes, and at the end you know the rough price and timeline.",
    role: "Founder, mehiccdev",
    title: "Intro and project plan",
    meta: ["30 minutes", "Google Meet or phone", "Mon, Wed, Fri and Sat, 11am to 3pm"],
    thisWeek: "This week",
    nextWeek: "Next week",
    s1: "Pick a day",
    s2: "Pick a time",
    s3: "Your details",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    dayLong: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    tz: "Time: Sarajevo (CET)",
    taken: "Booked",
    legend: ["Available", "Few slots left", "Fully booked"],
    pick: "Pick a time",
    cont: "Continue",
    at: "at",
    dur: "30 minutes",
    name: "Full name",
    email: "Email",
    note: "About your project",
    phone: "Phone number",
    site: "Your website",
    topicL: "What do you need?",
    topics: ["New website", "Web app", "Booking system", "Redesign", "Marketing"],
    confirm: "Send request",
    errTaken: "This time was just booked. Please pick another one.",
    change: "Change time",
    doneH: "Request sent",
    doneP: "You'll get an email confirming we received it, and the call link as soon as we approve the time.",
    opt: "optional", choose: "Choose", codeL: "Country code",
    eName: "Enter your full name", eMail: "Enter a valid email, e.g. name@company.com", ePhone: "Enter a valid phone number",
    errSend: "Sending failed. Try again or",
    alt: "Prefer to write?",
    altForm: "Contact form",
    wa: "message us on WhatsApp",
    prev: "Previous month",
    next: "Next month",
  },
};

const OPEN = [1, 3, 5, 6];
const SLOTS = ["11:00", "12:00", "13:00", "14:00"];

const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const pad = (n: number) => String(n).padStart(2, "0");
const key = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const monday = (d: Date) => { const x = day0(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

function plural(n: number, l: Lang) {
  if (l === "en") return `${n} ${n === 1 ? "slot" : "slots"} left`;
  const w = n % 10 === 1 && n % 100 !== 11 ? "slobodan termin" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "slobodna termina" : "slobodnih termina";
  return `Još ${n} ${w}`;
}

type Status = "off" | "full" | "few" | "open";

type Bad = { name?: boolean; email?: boolean; phone?: boolean };

export function Booking({ first: top = false }: { first?: boolean }) {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = T[l];
  const wa = waLink(l);

  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(day0(new Date())), []);
  const [real, setReal] = useState<Record<string, string[]>>({});
  useEffect(() => {
    fetch("/api/zakazi/slots", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { slots: [] }))
      .then((j: { slots: { d: string; t: string }[] }) => {
        const m: Record<string, string[]> = {};
        j.slots.forEach(({ d: k, t }) => { (m[k] ??= []).push(t); });
        setReal(m);
      })
      .catch(() => {});
  }, []);

  const first = useMemo(() => {
    if (!today) return null;
    const x = new Date(today);
    do x.setDate(x.getDate() + 1); while (!OPEN.includes(x.getDay()));
    return x;
  }, [today]);
  const base = first ? monday(first).getTime() : 0;

  const busy = (x: Date) => {
    const r = real[key(x)];
    return r ? SLOTS.filter((t) => r.includes(t)) : [];
  };
  const status = (x: Date): Status => {
    if (!today || x <= today || !OPEN.includes(x.getDay())) return "off";
    const n = busy(x).length;
    return n >= SLOTS.length ? "full" : n >= 2 ? "few" : "open";
  };

  const firstFree = useMemo(() => {
    if (!first) return null;
    const x = new Date(first);
    for (let i = 0; i < 90 && (status(x) === "off" || status(x) === "full"); i++) x.setDate(x.getDate() + 1);
    return x;
  }, [first, real]);

  const [view, setView] = useState<Date | null>(null);
  const [sel, setSel] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<"pick" | "form" | "done">("pick");
  const [form, setForm] = useState({ name: "", email: "", note: "", website: "", code: "387", phone: "", topic: "", site: "" });
  const opened = useRef(0);
  useEffect(() => {
    if (step === "form") opened.current = Date.now();
    if (step !== "pick" && (boxRef.current?.getBoundingClientRect().top ?? 100) < 64) boxRef.current?.scrollIntoView({ block: "start" });
  }, [step]);
  const [err, setErr] = useState<"" | "send" | "taken">("");
  const [bad, setBad] = useState<Bad>({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!firstFree || sel) return;
    setSel(firstFree);
    setView(new Date(firstFree.getFullYear(), firstFree.getMonth(), 1));
  }, [firstFree]);

  const cells = useMemo(() => {
    if (!view || !today) return Array<null>(35).fill(null);
    const y = view.getFullYear(), m = view.getMonth();
    const offset = (new Date(y, m, 1).getDay() + 6) % 7;
    const n = new Date(y, m + 1, 0).getDate();
    const all = [...Array<null>(offset).fill(null), ...Array.from({ length: n }, (_, i) => new Date(y, m, i + 1))];
    const rows: (Date | null)[][] = [];
    for (let i = 0; i < all.length; i += 7) rows.push(all.slice(i, i + 7));
    return rows.filter((r) => r.some((x) => x && x > today)).flat();
  }, [view, today]);

  const [weekFree, weekTotal] = useMemo(() => {
    if (!today || !base) return [0, 0];
    let f = 0, t = 0;
    for (let i = 0; i < 7; i++) {
      const x = new Date(base); x.setDate(x.getDate() + i);
      if (status(x) !== "off") { f += SLOTS.length - busy(x).length; t += SLOTS.length; }
    }
    return [f, t];
  }, [today, base, real]);

  const ready = !!(today && view && sel);
  const thisWeek = !!today && monday(today).getTime() === base;
  const taken = sel ? busy(sel) : [];
  const canPrev = !!(view && firstFree) && view.getFullYear() * 12 + view.getMonth() > firstFree.getFullYear() * 12 + firstFree.getMonth();
  const move = (k: number) => view && setView(new Date(view.getFullYear(), view.getMonth() + k, 1));
  const when = sel ? (l === "en" ? `${d.dayLong[sel.getDay()]}, ${d.months[sel.getMonth()]} ${sel.getDate()}` : `${d.dayLong[sel.getDay()]}, ${sel.getDate()}. ${d.months[sel.getMonth()]}`) : "";

  const submit = async () => {
    if (!sel || !slot) return;
    const phone = toE164(form.code, form.phone);
    const b: Bad = { name: form.name.trim().length < 2, email: !isEmail(form.email.trim()), phone: !phone };
    setBad(b);
    if (b.name || b.email || b.phone) {
      requestAnimationFrame(() => boxRef.current?.querySelector<HTMLElement>("[data-bad]")?.focus());
      return;
    }
    setErr("");
    setSending(true);
    try {
      const r = await fetch("/api/zakazi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, note: form.note, website: form.website, topic: form.topic, site: form.site, phone, t: Date.now() - opened.current, date: key(sel), time: slot, label: `${when} ${d.at} ${slot}`, lang: l }),
      });
      if (r.status === 409) {
        setReal((m) => ({ ...m, [key(sel)]: [...(m[key(sel)] ?? []), slot] }));
        setSlot(null);
        setStep("pick");
        setErr("taken");
        return;
      }
      if (!r.ok) throw new Error(String(r.status));
      setReal((m) => ({ ...m, [key(sel)]: [...(m[key(sel)] ?? []), slot] }));
      setStep("done");
    } catch {
      setErr("send");
    } finally {
      setSending(false);
    }
  };

  const Num = ({ n, on }: { n: number; on: boolean }) => (
    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-semibold ${on ? "bg-[#0F172A] text-white" : "bg-[#E2E8F0] text-[#475569]"}`}>{n}</span>
  );

  return (
    <section id="zakazi" className="scroll-mt-16">
      <div className="wrap">
        {top ? <div className="hd"><h1>{d.h}</h1><p>{d.sub}</p></div> : <Head h={d.h} sub={d.sub} />}

        <div ref={boxRef} className="mt-8 grid scroll-mt-20 overflow-hidden rounded-[20px] bg-white lg:mt-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.25fr)_minmax(0,0.95fr)]">
          <div className="flex flex-col bg-[#0F172A] p-6 text-white sm:p-8">
            <div className="flex items-center gap-3.5">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl"><Image src="/team/bakir.jpg" alt="" fill sizes="48px" className="object-cover" /></span>
              <span>
                <span className="block text-[16px] font-semibold">Bakir Mehić</span>
                <span className="block text-[14px] text-[#A9B7CA]">{d.role}</span>
              </span>
            </div>
            <p className="!mt-6 text-[20px] font-semibold !leading-tight tracking-[-0.02em]">{d.title}</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-[#CBD5E1] lg:mb-7">
              {[Clock, Video, CalendarDays].map((Icon, i) => (
                <li key={i} className="flex items-center gap-3"><Icon size={16} className="shrink-0 text-[#8FB3D9]" /> {d.meta[i]}</li>
              ))}
            </ul>
            <div className="mt-7 hidden rounded-2xl bg-white/[0.05] p-4 lg:mt-auto lg:block">
              <p className="text-[14px] font-semibold">{thisWeek ? d.thisWeek : d.nextWeek}</p>
              <div className="mt-2.5 flex gap-[3px]">
                {Array.from({ length: weekTotal || 16 }, (_, i) => (
                  <span key={i} className={`h-2 flex-1 rounded-[2px] ${ready && i < weekTotal - weekFree ? "bg-[#DC2626]" : "bg-white/20"}`} />
                ))}
              </div>
              <p className={`!mt-2.5 text-[14px] font-medium text-[#E2E8F0] transition-opacity ${ready ? "opacity-100" : "opacity-0"}`}>{plural(weekFree, l)}</p>
            </div>
          </div>

          <div className={`border-b border-[#EEF2F6] p-6 sm:p-8 lg:border-b-0 lg:border-r ${step === "pick" ? "" : "hidden"}`}>
            <div className="flex items-center gap-2.5"><Num n={1} on={step === "pick"} /><p className="text-[15px] font-semibold text-[#0F172A]">{d.s1}</p></div>
            <div className="mt-5 flex items-center justify-between">
              <p className="text-[16px] font-semibold capitalize text-[#0F172A]">{view ? `${d.months[view.getMonth()]} ${view.getFullYear()}` : " "}</p>
              <div className="flex gap-1.5">
                <button type="button" disabled={!canPrev} onClick={() => move(-1)} aria-label={d.prev} className="grid h-9 w-9 place-items-center rounded-xl border border-[#E2E8F0] text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:text-[#CBD5E1] disabled:hover:bg-transparent"><ChevronLeft size={17} /></button>
                <button type="button" disabled={!ready} onClick={() => move(1)} aria-label={d.next} className="grid h-9 w-9 place-items-center rounded-xl border border-[#E2E8F0] text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"><ChevronRight size={17} /></button>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-7 gap-1.5 text-center text-[13px] font-medium text-[#64748B]">
              {d.days.map((x) => <span key={x}>{x}</span>)}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1.5">
              {cells.map((x, i) => {
                const cell = "grid aspect-square place-items-center rounded-xl text-[14px] font-semibold tabular-nums transition-colors";
                if (!x) return <span key={i} className={ready ? "" : `${cell} bg-[#F8FAFC]`} />;
                const st = status(x);
                const on = !!sel && key(sel) === key(x);
                if (st === "off") return <span key={i} aria-hidden className={`${cell} font-medium text-[#7A889D]`}>{x.getDate()}</span>;
                if (st === "full") return <span key={i} title={d.legend[2]} className={`${cell} bg-[#F1F5F9] text-[#64748B] line-through`}>{x.getDate()}</span>;
                const tone = on ? "bg-[#0F172A] text-white" : st === "few" ? "bg-[#FEE2E2] text-[#B91C1C] hover:bg-[#FECACA]" : "bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]";
                return <button key={i} type="button" aria-pressed={on} aria-label={`${d.dayLong[x.getDay()]}, ${x.getDate()}. ${d.months[x.getMonth()]}, ${st === "few" ? d.legend[1] : d.legend[0]}`} onClick={() => { setSel(x); setSlot(null); setStep("pick"); setErr(""); }} className={`${cell} ${tone}`}>{x.getDate()}</button>;
              })}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-[#526077]">
              {["bg-[#DCFCE7]", "bg-[#FEE2E2]", "bg-[#F1F5F9]"].map((c, i) => (
                <span key={c} className="inline-flex items-center gap-1.5"><span className={`h-3 w-3 rounded ${c}`} /> {d.legend[i]}</span>
              ))}
            </div>
          </div>

          <div className={`flex flex-col p-6 sm:p-8 ${step === "pick" ? "" : "lg:col-span-2"}`}>
            {step === "pick" && (
              <>
                <div className="flex items-center gap-2.5"><Num n={2} on /><p className="text-[15px] font-semibold text-[#0F172A]">{d.s2}</p></div>
                <p className="mt-5 min-h-[24px] text-[16px] font-semibold text-[#0F172A]">{when}</p>
                <p className="mt-0.5 text-[14px] text-[#526077]">{d.tz}</p>
                {err === "taken" && <p className="mt-2 text-[14px] font-medium text-[#B91C1C]">{d.errTaken}</p>}
                <div className="mt-4 grid grid-cols-2 gap-2 lg:mb-5 lg:grid-cols-1">
                  {SLOTS.map((t) => {
                    if (!ready) return <span key={t} className="h-[48px] rounded-xl bg-[#F8FAFC]" />;
                    const on = slot === t;
                    return taken.includes(t) ? (
                      <span key={t} className="flex items-center justify-between rounded-xl border border-dashed border-[#E2E8F0] px-4 py-3 text-[15px] text-[#64748B]">
                        <span className="line-through">{t}</span><span className="text-[13px] font-medium">{d.taken}</span>
                      </span>
                    ) : (
                      <button key={t} type="button" aria-pressed={on} onClick={() => setSlot(t)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-[14px] font-semibold transition-colors ${on ? "border-[#0F172A] bg-[#0F172A] text-white" : "border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]"}`}>
                        {t}{on ? <Check size={16} strokeWidth={2.5} /> : <span className="h-2 w-2 rounded-full bg-[#16A34A]" />}
                      </button>
                    );
                  })}
                </div>
                <button type="button" disabled={!slot} onClick={() => setStep("form")}
                  className="hm-btn mt-6 w-full lg:mt-auto">
                  {slot ? d.cont : d.pick}
                </button>
              </>
            )}

            {step === "form" && (
              <>
                <div className="flex items-center gap-2.5"><Num n={3} on /><p className="text-[15px] font-semibold text-[#0F172A]">{d.s3}</p></div>
                <div className="mt-5 rounded-xl bg-[#F8FAFC] px-4 py-3">
                  <p className="text-[14.5px] font-semibold text-[#0F172A]">{when}</p>
                  <p className="text-[14px] text-[#526077]">{d.at} {slot}, {d.dur}</p>
                </div>
                <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                  <Field label={d.name} err={bad.name ? d.eName : undefined} value={form.name} onValue={(v) => { setForm({ ...form, name: v }); setBad({ ...bad, name: false }); }} autoComplete="name" />
                  <Field label={d.email} err={bad.email ? d.eMail : undefined} type="email" value={form.email} onValue={(v) => { setForm({ ...form, email: v }); setBad({ ...bad, email: false }); }} autoComplete="email" />
                  <div className="fl">
                    <label htmlFor="bk-tel">{d.phone}</label>
                    <PhoneInput id="bk-tel" code={form.code} number={form.phone} bad={bad.phone} describe={bad.phone ? "bk-tel-e" : undefined} codeLabel={d.codeL} placeholder="62 123 456"
                      onCode={(v) => setForm({ ...form, code: v })} onNumber={(v) => { setForm({ ...form, phone: v }); setBad({ ...bad, phone: false }); }} />
                    {bad.phone && <p id="bk-tel-e" className="fl-e">{d.ePhone}</p>}
                  </div>
                  <div className="fl">
                    <label htmlFor="bk-topic">{d.topicL}<span>{d.opt}</span></label>
                    <span className="fld-sel">
                      <select id="bk-topic" className="fld" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                        <option value="">{d.choose}</option>
                        {d.topics.map((x) => <option key={x} value={x}>{x}</option>)}
                      </select>
                      <ChevronDown size={16} aria-hidden />
                    </span>
                  </div>
                  <Field label={d.site} hint={d.opt} value={form.site} onValue={(v) => setForm({ ...form, site: v })} inputMode="url" autoComplete="url" placeholder="www.vasafirma.ba" />
                  <Field label={d.note} hint={d.opt} value={form.note} onValue={(v) => setForm({ ...form, note: v })} maxLength={600} />
                  <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                </div>
                {err === "send" && (
                  <p className="frm-e mt-4" role="alert">
                    {d.errSend}{wa && <> <a href={wa} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{d.wa}</a>.</>}
                  </p>
                )}
                <span className="hidden lg:block lg:flex-1" />
                <button type="button" disabled={sending} onClick={submit}
                  className="hm-btn mt-6 w-full">
                  {d.confirm}{sending && <Loader2 size={17} className="ml-2 animate-spin" />}
                </button>
                <button type="button" onClick={() => { setStep("pick"); setErr(""); }} className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-1.5 text-[15px] font-semibold text-[#475569] transition-colors hover:text-[#0F172A]">
                  <ArrowLeft size={14} /> {d.change}
                </button>
              </>
            )}

            {step === "done" && (
              <div role="status" className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#DCFCE7] text-[#16A34A]"><Check size={26} strokeWidth={2.5} /></span>
                <p className="mt-5 text-[21px] font-semibold text-[#0F172A]">{d.doneH}</p>
                <p className="mt-1.5 text-[14px] text-[#475569]">{when} {d.at} {slot}</p>
                <p className="mt-4 max-w-[280px] text-[15px] leading-relaxed text-[#475569]">{d.doneP}</p>
              </div>
            )}
          </div>
        </div>

        <p className="alt">
          <span>{d.alt}</span>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="hm-link">WhatsApp</a>}
          <a href="mailto:bakir.mehic@mehiccdev.com" className="hm-link">Email</a>
          <a href="/kontakt" className="hm-link">{d.altForm}</a>
        </p>
      </div>
    </section>
  );
}
