"use client";

import { useEffect, useState } from "react";
import { Check, Minus } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Head } from "@/components/ui/kit";
import { Faq } from "@/components/sections/Faq";
import { Booking } from "@/components/sections/Booking";
import { KIND_LABEL, KIND_SHORT, PlanCard, SaleNote, UI, plansFor, type Kind, type Lang } from "@/components/sections/PlanCards";
import { money } from "@/components/home/money";
import { useKampanja } from "@/components/kampanja/Provider";

const KINDS: Kind[] = ["web", "app", "rc"];
const CALC: Record<Kind, { v: number; vmax: number; n: number; nmax: number }> = {
  web: { v: 150, vmax: 600, n: 3, nmax: 20 },
  app: { v: 60, vmax: 300, n: 5, nmax: 60 },
  rc: { v: 180, vmax: 600, n: 6, nmax: 30 },
};

const T = {
  bs: {
    h: "Platite jednom, ne svaki mjesec.",
    sub: "Gotove platforme naplaćuju pretplatu dok god ih koristite. Kod nas je sistem vaš, a mjesečno plaćate samo hosting.",
    from: "od",
    rows: { web: "Gotov za 7 dana do 4 sedmice", app: "Gotova za 2 do 8 sedmica", rc: "Sajt, kalendar flote i panel za vas" },
    pick: "Izaberite paket", pickSub: "Cijene su početne. Tačnu potvrdimo na besplatnom pozivu, kad čujemo šta vam treba.",
    tabs: "Vrsta usluge", rcMore: "Sve o rent a car sistemu",
    how: "Kako ide saradnja",
    steps: [
      { t: "Besplatan poziv", d: "Pokažemo vam sistem uživo i potvrdimo cijenu." },
      { t: "Platite pola i krećemo", d: "Dobijete link na kojem svake sedmice vidite dokle smo stigli." },
      { t: "Testirate, pa platite ostatak", d: "Drugu polovinu plaćate tek kad ste zadovoljni." },
    ],
    calc: "Kad se paket isplati?",
    calcV: { web: "Jedan posao vam donosi", app: "Jedan termin vam donosi", rc: "Jedan najam vam donosi" },
    calcN: { web: "Novih poslova mjesečno", app: "Novih termina mjesečno", rc: "Novih najmova mjesečno" },
    out: (n: number) => <>vrati se za <b>{n} {n % 10 === 1 && n % 100 !== 11 ? "dan" : "dana"}</b>.</>,
    pkg: "Paket",
    calcNote: "Računica je okvirna: cijena paketa podijeljena s onim što vam novi poslovi donesu dnevno.",
    care: "Mjesečno održavanje nije obavezno",
    careSub: "Sistem radi i bez nas. Podršku uzmite ako vam zatreba, a otkažite je kad god želite.",
    boxes: [
      { l: "Bez održavanja", p: "0 KM", per: "mjesečno", d: "Sistem radi sam i nama mjesečno ne plaćate ništa." },
      { l: "Mjesečna podrška", p: "100 KM", per: "mjesečno", d: "Oko 50 €. Dobijate 3 sata mjesečno za izmjene i pomoć kad nešto zapne, a vaši zahtjevi idu prvi na red. Kod većih sistema cijena zavisi od obima posla." },
      { l: "Po potrebi", p: "50 KM", per: "po satu", d: "Oko 25 €. Plaćate samo utrošeno vrijeme, kad vam nešto zatreba." },
    ],
    host: "Hosting plaćate direktno Vercelu, oko 40 KM (20 $) mjesečno, a nalog glasi na vas. Baza podataka, ako je potrebna, radi na besplatnom planu.",
    mk: "Marketing, mjesec po mjesec",
    mkSub: "Uz svaku aplikaciju prvi mjesec je besplatan. Poslije nastavljate samo ako želite, bez ugovorne obaveze.",
    mkH: "Šta dobijate", mo: "mjesečno",
    mkN: [["Start", "od 60 KM"], ["Rast", "od 150 KM"], ["Plus", "od 250 KM"]],
    mkR: [
      ["Društvene mreže", "jedna", "Instagram i Facebook", "Instagram i Facebook"],
      ["Objava mjesečno", "8", "16", "do 30"],
      ["Mjesečni izvještaj", "osnovni", "detaljan", "detaljan"],
      ["Google Business profil", true, true, true],
      ["Stories i Reels", false, true, true],
      ["Plan objava za cijeli mjesec", false, true, true],
      ["Oglasi", false, "jedna kampanja", "više kampanja"],
      ["Snimanje Reels videa", false, false, true],
      ["Odgovaranje na komentare i poruke", false, false, true],
    ],
    mkNote: "Budžet za oglase plaćate posebno, direktno Meti i Googleu.",
    yes: "da", no: "ne",
  },
  en: {
    h: "Pay once, not every month.",
    sub: "Ready made platforms charge a subscription for as long as you use them. With us the system is yours, and monthly you pay only for hosting.",
    from: "from",
    rows: { web: "Ready in 7 days to 4 weeks", app: "Ready in 2 to 8 weeks", rc: "Website, fleet calendar and your panel" },
    pick: "Choose a package", pickSub: "These are starting prices. We confirm the exact one on a free call, once we hear what you need.",
    tabs: "Type of service", rcMore: "All about the car rental system",
    how: "How it works",
    steps: [
      { t: "Free call", d: "We show you the system live and confirm the price." },
      { t: "You pay half and we start", d: "You get a link where you can see our progress every week." },
      { t: "You test, then pay the rest", d: "You pay the second half only when you are happy." },
    ],
    calc: "When does it pay off?",
    calcV: { web: "One job brings you", app: "One appointment brings you", rc: "One rental brings you" },
    calcN: { web: "New jobs a month", app: "New appointments a month", rc: "New rentals a month" },
    out: (n: number) => <>pays for itself in <b>{n} {n === 1 ? "day" : "days"}</b>.</>,
    pkg: "The package",
    calcNote: "A rough estimate: the package price divided by what the new work brings you per day.",
    care: "Monthly maintenance is optional",
    careSub: "The system runs without us. Take support if you need it and cancel it whenever you want.",
    boxes: [
      { l: "No maintenance", p: "€0", per: "a month", d: "The system runs on its own and you pay us nothing monthly." },
      { l: "Monthly support", p: "€50", per: "a month", d: "About 100 KM. You get 3 hours a month for changes and help when something goes wrong, and your requests go first. For larger systems the price depends on the scope of work." },
      { l: "As needed", p: "€25", per: "an hour", d: "About 50 KM. You pay only for the time spent, when you need something." },
    ],
    host: "You pay for hosting directly to Vercel, about €20 a month, and the account is in your name. The database, if needed, runs on the free plan.",
    mk: "Marketing, month by month",
    mkSub: "With every app the first month is free. After that you continue only if you want to, with no contract commitment.",
    mkH: "What you get", mo: "a month",
    mkN: [["Start", "from €30"], ["Growth", "from €75"], ["Plus", "from €125"]],
    mkR: [
      ["Social networks", "one", "Instagram and Facebook", "Instagram and Facebook"],
      ["Posts a month", "8", "16", "up to 30"],
      ["Monthly report", "basic", "detailed", "detailed"],
      ["Google Business profile", true, true, true],
      ["Stories and Reels", false, true, true],
      ["Posting plan for the whole month", false, true, true],
      ["Ads", false, "one campaign", "several campaigns"],
      ["Filming Reels", false, false, true],
      ["Replying to comments and messages", false, false, true],
    ],
    mkNote: "You pay the ad budget separately, directly to Meta and Google.",
    yes: "yes", no: "no",
  },
};

function Range({ label, value, min, max, step, shown, onValue }: { label: string; value: number; min: number; max: number; step: number; shown: string; onValue: (v: number) => void }) {
  return (
    <label className="rng">
      <span>{label}<output>{shown}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onValue(+e.target.value)} style={{ "--p": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} />
    </label>
  );
}

export function PricingPage() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = T[l];
  const u = UI[l];
  const [kind, setKind] = useState<Kind>("web");
  const [val, setVal] = useState(CALC.web.v);
  const [num, setNum] = useState(CALC.web.n);
  const [tier, setTier] = useState(1);
  const k = useKampanja();
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("paket");
    if (KINDS.includes(q as Kind)) choose(q as Kind);
  }, []);

  const choose = (k: Kind) => { setKind(k); setVal(CALC[k].v); setNum(CALC[k].n); setTier(1); };
  const plans = plansFor(kind, l, k);
  const cost = (x: Kind, i: number) => plansFor(x, l, k)[i].price;
  const days = Math.max(1, Math.ceil(cost(kind, tier) / ((val * num) / 30)));

  return (
    <main>
      <section className="ph">
        <div className="wrap ph-split">
          <div>
            <h1>{d.h}</h1>
            <p className="lead">{d.sub}</p>
          </div>
          <ul className="quick">
            {KINDS.map((k) => (
              <li key={k}>
                <a href="#cjenovnik" onClick={() => choose(k)}>
                  <b>{KIND_LABEL[l][k]}</b>
                  <span>{d.from} {money(cost(k, 0), l)}</span>
                  <small>{d.rows[k]}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="cjenovnik" className="scroll-mt-16">
        <div className="wrap">
          <Head h={d.pick} sub={d.pickSub} />
          <div className="tabs" role="group" aria-label={d.tabs}>
            {KINDS.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => choose(k)}><span className="lg">{KIND_LABEL[l][k]}</span><span className="sm">{KIND_SHORT[l][k]}</span></button>)}
          </div>
          {k?.prices[kind] && <SaleNote k={k} lang={l} />}
          <div className="pls">
            {plans.map((p, i) => <PlanCard key={kind + p.name} p={p} i={i} lang={l} href={kind === "rc" ? "/rjesenja/rent-a-car#upit" : "#zakazi"} />)}
          </div>
          <ul className="inc">{u.always.map((a) => <li key={a}>{a}</li>)}</ul>
          {kind === "rc" && <p className="mt-6"><a href="/rjesenja/rent-a-car" className="hm-link">{d.rcMore}</a></p>}
        </div>
      </section>

      <section className="sky">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="h2">{d.how}</h2>
            <ol className="stp">{d.steps.map((s) => <li key={s.t}><b>{s.t}</b><span>{s.d}</span></li>)}</ol>
          </div>
          <div>
            <h2 className="h2">{d.calc}</h2>
            <div className="calc">
              <div className="calc-t" role="group" aria-label={d.pick}>
                {plans.map((p, i) => <button key={p.name} type="button" aria-pressed={tier === i} onClick={() => setTier(i)}>{p.name}</button>)}
              </div>
              <Range label={d.calcV[kind]} value={val} min={10} max={CALC[kind].vmax} step={10} shown={money(val, l)} onValue={setVal} />
              <Range label={d.calcN[kind]} value={num} min={1} max={CALC[kind].nmax} step={1} shown={String(num)} onValue={setNum} />
              <p className="calc-o" aria-live="polite">{d.pkg} {plans[tier].name} ({money(cost(kind, tier), l)}) {d.out(days)}</p>
            </div>
            <p className="fine">{d.calcNote}</p>
          </div>
        </div>
      </section>

      <section id="odrzavanje" className="scroll-mt-16">
        <div className="wrap">
          <Head h={d.care} sub={d.careSub} />
          <ul className="svc">
            {d.boxes.map((b) => <li key={b.l}><h3>{b.l}</h3><p className="svc-c"><b>{b.p}</b> {b.per}</p><p>{b.d}</p></li>)}
          </ul>
          <p className="fine">{d.host}</p>
        </div>
      </section>

      <section id="marketing" className="sky scroll-mt-16">
        <div className="wrap">
          <Head h={d.mk} sub={d.mkSub} />
          <table className="mkt">
            <thead>
              <tr><th scope="col">{d.mkH}</th>{d.mkN.map(([n, p]) => <th key={n} scope="col"><b>{n}</b>{p}<small>{d.mo}</small></th>)}</tr>
            </thead>
            <tbody>
              {d.mkR.map(([label, ...v]) => (
                <tr key={String(label)}>
                  <th scope="row">{label}</th>
                  {v.map((x, i) => (
                    <td key={i}>{x === true ? <><Check size={19} strokeWidth={2.6} aria-hidden /><i>{d.yes}</i></> : x === false ? <><Minus size={18} aria-hidden /><i>{d.no}</i></> : x}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fine">{d.mkNote}</p>
        </div>
      </section>

      <Faq />
      <Booking />
    </main>
  );
}
