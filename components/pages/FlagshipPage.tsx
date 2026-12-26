"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { PageHero } from "@/components/ui/PageHero";
import { Head } from "@/components/ui/kit";
import { Field } from "@/components/ui/Field";
import { Pic } from "@/components/home/Pic";
import { ROOMS } from "@/components/home/rooms";

const T = {
  bs: {
    h: "Platforma za nekretnine",
    sub: "Gradimo je za agencije i vlasnike nekretnina iz BiH, Srbije, Hrvatske i Crne Gore. Izlazi u oktobru 2027.",
    pic: "Reljefna maketa Balkana, a ispred nje platforma na laptopu i telefonu", picNote: "Prikaz dizajna. Oglasi i cijene na slici su primjer.",
    primary: "Prijavite agenciju", secondary: "Zakažite poziv",
    what: "Manje prekucavanja, više vremena za kupce", whatSub: "Tri stvari na kojima trenutno radimo.",
    f: [
      { t: "Opis oglasa", d: "Agent upiše podatke o stanu, a sistem predloži tekst koji može odmah doraditi." },
      { t: "Prenos postojećih oglasa", d: "Ako oglase već vodite u svom programu, prenose se sami preko XML-a." },
      { t: "Kreditni kalkulator", d: "Kupac uz svaki oglas odmah vidi okvirnu mjesečnu ratu." },
    ],
    inp: [["Grad", "Mostar, centar"], ["Površina", "78 m²"], ["Sobe", "3"], ["Dodatno", "renoviran, parking, pogled na Neretvu"]],
    ai: "Trosoban stan od 78 m² u centru Mostara. Renoviran je, ima parking u dvorištu i pogled na Neretvu.",
    ads: ["Trosoban stan, Centar", "Kuća s okućnicom, Bijeli Brijeg", "Stan na posljednjem spratu, Rondo", "Garsonjera, Zalik"], ok: "preneseno",
    price: "Stan od 185.000 KM, učešće 20%", years: "Rok otplate", y: (n: number) => `${n} godina`, rate: "Mjesečna rata", note: "Primjer uz kamatu od 4,5%.",
    eH: "Prijavite agenciju prije početka", eP: "Agencije koje se prijave prije početka prva dva mjeseca ne plaćaju. Ostavite email i javimo vam se kad krene testiranje.",
    email: "Email agencije", send: "Prijavite se", sending: "Šaljemo…", done: "Prijava je stigla", doneP: "Javimo vam se prije početka rada platforme.",
    bad: "Upišite ispravan email, npr. ime@agencija.ba", err: "Slanje trenutno ne radi. Pišite nam na bakir.mehic@mehiccdev.com",
  },
  en: {
    h: "A real estate platform",
    sub: "We are building it for agencies and property owners in Bosnia and Herzegovina, Serbia, Croatia and Montenegro. It launches in October 2027.",
    pic: "A relief model of the Balkans with the platform on a laptop and a phone in front of it", picNote: "Design preview. The listings and prices in the picture are examples.",
    primary: "Sign up your agency", secondary: "Book a call",
    what: "Less retyping, more time for buyers", whatSub: "Three things we are working on right now.",
    f: [
      { t: "Listing descriptions", d: "The agent enters the details and the system suggests a text that can be edited right away." },
      { t: "Moving existing listings", d: "If you already keep listings in your own software, they are carried over automatically through XML." },
      { t: "Loan calculator", d: "Next to every listing, buyers see a rough monthly payment." },
    ],
    inp: [["City", "Mostar, centre"], ["Size", "78 m²"], ["Rooms", "3"], ["Extras", "renovated, parking, Neretva view"]],
    ai: "Three room flat of 78 m² in the centre of Mostar. It is renovated, has parking in the yard and a view of the Neretva.",
    ads: ["Three room flat, Centre", "House with a garden, Bijeli Brijeg", "Top floor flat, Rondo", "Studio flat, Zalik"], ok: "carried over",
    price: "A €94,500 flat, 20% down", years: "Loan term", y: (n: number) => `${n} years`, rate: "Monthly payment", note: "Example at 4.5% interest.",
    eH: "Sign up your agency before launch", eP: "Agencies that sign up before launch don't pay for the first two months. Leave your email and we will write when testing starts.",
    email: "Agency email", send: "Sign up", sending: "Sending…", done: "Your sign up has arrived", doneP: "We will write to you before the platform launches.",
    bad: "Enter a valid email, e.g. name@agency.com", err: "Sending is not working right now. Write to us at bakir.mehic@mehiccdev.com",
  },
};

function Early({ d, l }: { d: (typeof T)["bs"]; l: "bs" | "en" }) {
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [bad, setBad] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const mail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { setBad(true); return; }
    setState("sending");
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: mail, email: mail, subject: "Platforma za nekretnine", message: l === "en" ? "Agencija se prijavila prije početka (engleski)." : "Agencija se prijavila prije početka.", early: true, website: hp, t: Date.now() - opened.current }),
      });
      setState(res.ok ? "done" : "error");
    } catch { setState("error"); }
  };

  if (state === "done") {
    return <div className="frm-b done" role="status"><span><Check size={24} strokeWidth={2.6} /></span><h3 className="h3">{d.done}</h3><p className="txt">{d.doneP}</p></div>;
  }
  return (
    <form onSubmit={submit} noValidate className="frm-b">
      <Field label={d.email} type="email" autoComplete="email" value={email} err={bad ? d.bad : undefined} onValue={(v) => { setEmail(v); setBad(false); }} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" />
      {state === "error" && <p className="frm-e" role="alert">{d.err}</p>}
      <button type="submit" disabled={state === "sending"} className="hm-btn frm-s">{state === "sending" ? d.sending : d.send}</button>
    </form>
  );
}

export function FlagshipPage() {
  const { lang } = useLanguage();
  const l = lang === "en" ? "en" : "bs";
  const d = T[l];
  const [years, setYears] = useState(25);
  const loan = (l === "bs" ? 185000 : 94500) * 0.8;
  const r = 0.045 / 12;
  const rate = Math.round((loan * r) / (1 - Math.pow(1 + r, -years * 12)));

  return (
    <main>
      <PageHero h1={d.h} sub={d.sub} primary={{ label: d.primary, href: "#prijava" }} secondary={{ label: d.secondary, href: "/zakazi" }}
        aside={<figure className="nk-h"><Pic room={ROOMS.nem} alt={d.pic} sizes="(max-width: 1023px) 94vw, 600px" now /><figcaption>{d.picNote}</figcaption></figure>} />
      <section>
        <div className="wrap">
          <Head h={d.what} sub={d.whatSub} />
          <div className="nk">
            <article>
              <div className="nk-b">
                <dl>{d.inp.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                <p>{d.ai}</p>
              </div>
              <h3 className="h3">{d.f[0].t}</h3><p className="txt">{d.f[0].d}</p>
            </article>
            <article>
              <div className="nk-b">
                <ul>{d.ads.map((x) => <li key={x}><span>{x}</span><small><Check size={15} strokeWidth={2.8} aria-hidden />{d.ok}</small></li>)}</ul>
              </div>
              <h3 className="h3">{d.f[1].t}</h3><p className="txt">{d.f[1].d}</p>
            </article>
            <article>
              <div className="nk-b">
                <b>{d.price}</b>
                <label className="rng">
                  <span>{d.years}<output>{d.y(years)}</output></span>
                  <input type="range" min={10} max={30} value={years} onChange={(e) => setYears(+e.target.value)} style={{ "--p": `${((years - 10) / 20) * 100}%` } as React.CSSProperties} />
                </label>
                <p className="nk-r">{d.rate}<b>{l === "bs" ? `${rate.toLocaleString("de-DE")} KM` : `€${rate.toLocaleString("en-US")}`}</b></p>
                <small>{d.note}</small>
              </div>
              <h3 className="h3">{d.f[2].t}</h3><p className="txt">{d.f[2].d}</p>
            </article>
          </div>
        </div>
      </section>
      <section id="prijava" className="sky scroll-mt-16">
        <div className="wrap nk-e"><Head h={d.eH} sub={d.eP} /><Early d={d} l={l} /></div>
      </section>
    </main>
  );
}
