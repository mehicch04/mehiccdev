"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/ui/LanguageProvider";

type Row = { n: string; p: string; b: string; f: number; w: number; red?: boolean; on?: boolean };
type Kind = "web" | "app";
const WEEKS: Record<Kind, number> = { web: 3, app: 5 };

const T = {
  bs: {
    h: "Svake sedmice znate šta se radi.",
    kinds: { web: "Sajt", app: "Web aplikacija" },
    ex: { web: "Primjer za paket Sajt, izrada 2\u00a0do\u00a03\u00a0sedmice.", app: "Primjer za paket Business, izrada 3\u00a0do\u00a05\u00a0sedmica." },
    week: "Sedmica", after: "Poslije", kind: "Vrsta projekta",
    call: { n: "Razgovor", p: "Javimo se u roku od 24 sata. Poziv traje 30 minuta i besplatan je.", b: "Poziv" },
    offer: { n: "Ponuda i plan", p: "Dobijete cijenu, rok i plan rada. Krećemo tek kad se složite.", b: "Ponuda" },
    build: { n: "Izrada", p: "Dizajn i razvoj. Napredak pratite cijelo vrijeme.", b: "Dizajn i razvoj" },
    hand: { n: "Testiranje i predaja", p: "Sve testiramo i predajemo s uputstvom za korištenje.", b: "Predaja" },
    care: { n: "Podrška", p: "Izmjene i pitanja rješavamo bez naplate, uz 12 mjeseci garancije.", web: "1 mjesec gratis", app: "2 mjeseca gratis" },
  },
  en: {
    h: "Every week you know what is being done.",
    kinds: { web: "Website", app: "Web app" },
    ex: { web: "Example for the Website package, built in 2\u00a0to\u00a03\u00a0weeks.", app: "Example for the Business package, built in 3\u00a0to\u00a05\u00a0weeks." },
    week: "Week", after: "After", kind: "Type of project",
    call: { n: "Call", p: "We get back to you within 24 hours. The call takes 30 minutes and it is free.", b: "Call" },
    offer: { n: "Offer and plan", p: "You get a price, a deadline and a work plan. We start only once you agree.", b: "Offer" },
    build: { n: "Build", p: "Design and development. You follow the progress the whole time.", b: "Design and development" },
    hand: { n: "Testing and handover", p: "We test everything and hand it over with a user guide.", b: "Handover" },
    care: { n: "Support", p: "Changes and questions at no cost, with a 12 month warranty.", web: "1 month free", app: "2 months free" },
  },
};

export function Schedule() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(true);
  const [kind, setKind] = useState<Kind>("web");
  const n = WEEKS[kind];

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    setSeen(false);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setSeen(true); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rows: Row[] = [
    { ...d.call, f: 0, w: 0.44 },
    { ...d.offer, f: 0.44, w: 0.56 },
    { ...d.build, f: 1, w: n - 1.65 },
    { ...d.hand, f: n - 0.65, w: 0.65, red: true },
    { n: d.care.n, p: d.care.p, b: d.care[kind], f: n, w: 1, on: true },
  ];
  const cols = [...Array.from({ length: n }, (_, i) => `${d.week} ${i + 1}`), d.after];

  return (
    <section id="proces" className="strip sc" aria-labelledby="sc-h">
      <div className="wrap">
        <div className="sc-head">
          <h2 id="sc-h" className="big">{d.h}</h2>
          <div>
            <div className="sc-pick" role="group" aria-label={d.kind}>
              {(["web", "app"] as Kind[]).map((k) => (
                <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{d.kinds[k]}</button>
              ))}
            </div>
            <p>{d.ex[kind]}</p>
          </div>
        </div>
        <div className="sc-cal" ref={ref} data-seen={seen || undefined} style={{ "--c": n + 1 } as React.CSSProperties}>
          <div className="sc-weeks" aria-hidden="true"><span /><div>{cols.map((w) => <span key={w}>{w}</span>)}</div></div>
          <ol>
            {rows.map((r, i) => (
              <li key={r.n}>
                <div className="sc-n"><b>{r.n}</b><p>{r.p}</p></div>
                <div className="sc-t">
                  <span className="sc-b" data-red={r.red || undefined} data-more={r.on || undefined} data-short={r.w < 0.6 || undefined}
                    style={{ "--f": r.f, "--w": r.w, "--i": i } as React.CSSProperties}><span>{r.b}</span></span>
                </div>
              </li>
            ))}
          </ol>
          <div className="sc-axis" aria-hidden="true">{cols.map((w, i) => <span key={w}>{i < n ? i + 1 : w}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
