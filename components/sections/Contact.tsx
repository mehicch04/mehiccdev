"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Head } from "@/components/ui/kit";
import { EmailLink } from "@/components/ui/EmailLink";
import { Field, Pick } from "@/components/ui/Field";
import { PhoneInput } from "@/components/ui/PhoneInput";
import { toE164 } from "@/lib/phone";

const TEAM = [
  { name: "Bakir Mehić", email: "bakir.mehic@mehiccdev.com", photo: "/team/bakir.jpg" },
  { name: "Nedim Kupusija", email: "nedim.kupusija@mehiccdev.com", photo: "/team/nedim.jpg" },
];

const T = {
  bs: {
    h: "Pošaljite poruku",
    sub: "Napišite svojim riječima šta vam treba. Ne morate znati tehničke pojmove.",
    steps: [
      { t: "Javimo vam se", d: "U roku od 24 sata, najčešće istog dana." },
      { t: "Prođemo kroz ideju", d: "Na besplatnom pozivu od 30 minuta, bez obaveze." },
      { t: "Dobijete ponudu", d: "S cijenom, rokom i planom rada. Odluka je na vama." },
    ],
    direct: "Ili direktno jednom od nas",
    roles: ["razvoj i dizajn", "marketing i mreže"],
    name: "Ime i prezime", email: "Email", phone: "Telefon ili WhatsApp", code: "Pozivni broj",
    type: "Šta vam treba?", types: ["Sajt", "Web aplikacija", "Sistem za rezervacije", "Marketing", "Nešto drugo"],
    msg: "Poruka", msgPh: "Npr. imam frizerski salon i trebam sajt s online zakazivanjem.",
    eName: "Upišite ime i prezime", eMail: "Upišite ispravan email, npr. ime@firma.ba", ePhone: "Upišite ispravan broj telefona", eMsg: "Napišite nam ukratko šta vam treba",
    eSend: "Slanje trenutno ne radi. Pišite nam direktno na bakir.mehic@mehiccdev.com", eMany: "Previše poruka u kratkom roku. Pokušajte ponovo za nekoliko minuta.",
    submit: "Pošaljite poruku", sending: "Šaljemo…", privacy: "Vaše podatke ne dijelimo ni sa kim.",
    okH: "Poruka je poslana", okP: "Hvala što ste nam pisali. Javljamo se u roku od 24 sata.",
  },
  en: {
    h: "Send us a message",
    sub: "Tell us what you need in your own words. You don't have to know the technical terms.",
    steps: [
      { t: "We get back to you", d: "Within 24 hours, usually the same day." },
      { t: "We go through the idea", d: "On a free 30 minute call, with no obligation." },
      { t: "You get an offer", d: "With a price, a deadline and a work plan. The decision is yours." },
    ],
    direct: "Or write directly to one of us",
    roles: ["development and design", "marketing and social media"],
    name: "Full name", email: "Email", phone: "Phone or WhatsApp", code: "Country code",
    type: "What do you need?", types: ["Website", "Web app", "Booking system", "Marketing", "Something else"],
    msg: "Message", msgPh: "e.g. I have a hair salon and need a website with online booking.",
    eName: "Enter your full name", eMail: "Enter a valid email, e.g. name@company.com", ePhone: "Enter a valid phone number", eMsg: "Tell us briefly what you need",
    eSend: "Sending is not working right now. Write to us at bakir.mehic@mehiccdev.com", eMany: "Too many messages in a short time. Please try again in a few minutes.",
    submit: "Send message", sending: "Sending…", privacy: "We never share your data with anyone.",
    okH: "Your message has been sent", okP: "Thank you for writing to us. We will get back to you within 24 hours.",
  },
};

type Err = { name?: string; email?: string; phone?: string; message?: string };

export function Contact() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [honey, setHoney] = useState("");
  const [code, setCode] = useState("387");
  const [phone, setPhone] = useState("");
  const opened = useRef(0);
  const box = useRef<HTMLFormElement>(null);
  useEffect(() => { opened.current = Date.now(); }, []);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [err, setErr] = useState<Err>({});
  const set = (k: keyof typeof form) => (v: string) => { setForm((f) => ({ ...f, [k]: v })); setErr((e) => ({ ...e, [k]: undefined })); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tel = toE164(code, phone);
    const n: Err = {};
    if (form.name.trim().length < 2) n.name = d.eName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) n.email = d.eMail;
    if (!tel) n.phone = d.ePhone;
    if (form.message.trim().length < 5) n.message = d.eMsg;
    setErr(n); setError("");
    if (Object.keys(n).length) {
      requestAnimationFrame(() => box.current?.querySelector<HTMLElement>("[data-bad]")?.focus());
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, phone: tel, website: honey, t: Date.now() - opened.current }),
      });
      if (res.ok) { setState("done"); return; }
      setError(res.status === 429 ? d.eMany : d.eSend);
    } catch { setError(d.eSend); }
    setState("idle");
  };

  return (
    <section id="kontakt" className="scroll-mt-16">
      <div className="wrap">
        <div className="frm">
          <div className="frm-l">
            <Head h={d.h} sub={d.sub} />
            <ol className="stp">
              {d.steps.map((x) => <li key={x.t}><b>{x.t}</b><span>{x.d}</span></li>)}
            </ol>
            <h3 className="who-h">{d.direct}</h3>
            {TEAM.map((m, i) => (
              <div className="who" key={m.email}>
                <Image src={m.photo} alt="" width={112} height={112} />
                <div>
                  <p><b>{m.name}</b>{d.roles[i]}</p>
                  <EmailLink email={m.email} wrapClassName="block" className="hm-link sm">{m.email}</EmailLink>
                </div>
              </div>
            ))}
          </div>

          {state === "done" ? (
            <div className="frm-b done" role="status">
              <span><Check size={24} strokeWidth={2.6} /></span>
              <h3 className="h3">{d.okH}</h3>
              <p className="txt">{d.okP}</p>
            </div>
          ) : (
            <form ref={box} onSubmit={submit} noValidate className="frm-b">
              <div className="frm-2">
                <Field label={d.name} err={err.name} autoComplete="name" value={form.name} onValue={set("name")} />
                <Field label={d.email} err={err.email} type="email" autoComplete="email" value={form.email} onValue={set("email")} />
              </div>
              <div className="fl">
                <label htmlFor="ct-tel">{d.phone}</label>
                <PhoneInput id="ct-tel" code={code} number={phone} bad={!!err.phone} describe={err.phone ? "ct-tel-e" : undefined} codeLabel={d.code} placeholder="62 123 456"
                  onCode={setCode} onNumber={(v) => { setPhone(v); setErr((x) => ({ ...x, phone: undefined })); }} />
                {err.phone && <p id="ct-tel-e" className="fl-e">{err.phone}</p>}
              </div>
              <Pick label={d.type} values={d.types} value={form.subject} onPick={set("subject")} />
              <Field label={d.msg} err={err.message} area rows={5} placeholder={d.msgPh} value={form.message} onValue={set("message")} />
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden value={honey} onChange={(e) => setHoney(e.target.value)} className="hidden" />
              {error && <p className="frm-e" role="alert">{error}</p>}
              <button type="submit" disabled={state === "sending"} className="hm-btn frm-s">{state === "sending" ? d.sending : d.submit}</button>
              <p className="fine">{d.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
