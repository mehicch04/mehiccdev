"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { FLEET_SIZES, TIMELINES } from "@/lib/schemas/rentACarInquiry";
import { PHONE_DIAL, WHATSAPP } from "@/lib/contact";
import { Head } from "@/components/ui/kit";
import { Btn } from "@/components/home/Btn";
import { Field, Pick } from "@/components/ui/Field";
import type { RcCopy } from "@/components/rjesenja/rentACarCopy";

type Fields = { fleetSize: string; timeline: string; fullName: string; company: string; phone: string; email: string; note: string; website: string };
const EMPTY: Fields = { fleetSize: "", timeline: "", fullName: "", company: "", phone: "", email: "", note: "", website: "" };

export function RcForm({ c }: { c: RcCopy }) {
  const f = c.form;
  const [v, setV] = useState<Fields>(EMPTY);
  const [err, setErr] = useState<Partial<Record<keyof Fields, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [server, setServer] = useState("");
  const box = useRef<HTMLFormElement>(null);
  const set = (k: keyof Fields) => (val: string) => { setV((p) => ({ ...p, [k]: val })); setErr((e) => ({ ...e, [k]: undefined })); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n: typeof err = {};
    if (!v.fleetSize) n.fleetSize = f.errors.fleet;
    if (!v.timeline) n.timeline = f.errors.timeline;
    if (v.fullName.trim().length < 2) n.fullName = f.errors.fullName;
    if (v.phone.trim().length < 6) n.phone = f.errors.phone;
    if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) n.email = f.errors.email;
    if (v.note.length > 500) n.note = f.errors.max500;
    setErr(n); setServer("");
    if (Object.keys(n).length) {
      requestAnimationFrame(() => box.current?.querySelector<HTMLElement>("[data-bad]")?.focus());
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/upit-rent-a-car", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (res.ok) { setState("done"); return; }
      setServer(res.status === 429 ? f.errors.rate : f.errors.server);
    } catch { setServer(f.errors.server); }
    setState("idle");
  };

  return (
    <section id="upit" className="scroll-mt-16">
      <div className="wrap">
        <div className="frm">
          <div className="frm-l">
            <Head h={f.heading} sub={f.sub} />
            <ol className="stp">
              {f.steps.map((x) => <li key={x.t}><b>{x.t}</b><span>{x.d}</span></li>)}
            </ol>
            <div className="who">
              <Image src="/team/bakir.jpg" alt="" width={112} height={112} />
              <p><b>{f.personName}</b>{f.personRole}</p>
            </div>
            <div className="who-a">
              <a href={`tel:${PHONE_DIAL}`} className="hm-link">{f.callBtn}</a>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="hm-link">{f.waBtn}</a>
            </div>
          </div>

          {state === "done" ? (
            <div className="frm-b done" role="status">
              <span><Check size={24} strokeWidth={2.6} /></span>
              <h3 className="h3">{f.successTitle}</h3>
              <p className="txt">{f.successBody}</p>
              <Btn href="/maximum" tone="navy">{f.successCta}</Btn>
            </div>
          ) : (
            <form ref={box} onSubmit={submit} noValidate className="frm-b">
              <Pick label={f.fleetSize} values={FLEET_SIZES} labels={f.fleetLabels} value={v.fleetSize} onPick={set("fleetSize")} err={err.fleetSize} />
              <Pick label={f.timeline} values={TIMELINES} labels={f.timelineLabels} value={v.timeline} onPick={set("timeline")} err={err.timeline} />
              <div className="frm-2">
                <Field label={f.fullName} err={err.fullName} autoComplete="name" placeholder={f.ph.fullName} value={v.fullName} onValue={set("fullName")} />
                <Field label={f.company} hint={f.optional} autoComplete="organization" placeholder={f.ph.company} value={v.company} onValue={set("company")} />
                <Field label={f.phone} err={err.phone} type="tel" autoComplete="tel" placeholder={f.ph.phone} value={v.phone} onValue={set("phone")} />
                <Field label={f.email} err={err.email} type="email" autoComplete="email" placeholder={f.ph.email} value={v.email} onValue={set("email")} />
              </div>
              <Field label={f.note} hint={f.noteHint} area rows={3} maxLength={500} placeholder={f.ph.note} value={v.note} onValue={set("note")} />
              <input type="text" tabIndex={-1} autoComplete="off" aria-hidden value={v.website} onChange={(e) => set("website")(e.target.value)} className="hidden" />
              {server && <p className="frm-e" role="alert">{server}</p>}
              <button type="submit" disabled={state === "sending"} className="hm-btn frm-s">{state === "sending" ? f.submitting : f.submit}</button>
              <p className="fine">{f.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
