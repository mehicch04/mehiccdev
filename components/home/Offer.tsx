"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { useKampanja } from "@/components/kampanja/Provider";
import { SaleNote, plansFor, saving, type Kind, type Lang } from "@/components/sections/PlanCards";
import { Btn } from "./Btn";
import { halves, money } from "./money";

type Key = Kind | "mk";

const T = {
  bs: {
    h: ["Plaćate jednom.", "Cijenu znate unaprijed."],
    from: "od", mo: "mjesečno", once: "jednokratno", base: "Sve iz prethodnog, plus",
    ask: "Zatražite ponudu", often: "Preporučujemo",
    inc: "U svakoj cijeni",
    incl: ["Bez provizije po rezervaciji", "Bez obavezne pretplate", "Podaci su vaši", "12 mjeseci garancije"],
    rows: {
      rc: { n: "Rent a car sistem", p: "Gotov sistem za flotu: sajt za goste, kalendar, ugovori i kazne.", more: "Sve o rent a car sistemu", href: "/rjesenja/rent-a-car" },
      app: { n: "Web aplikacije", p: "Termini, rezervacije, prodaja i evidencija, onako kako vi radite.", more: "Cijeli cjenovnik", href: "/cjenovnik" },
      web: { n: "Sajtovi", p: "Za obrt, ordinaciju, restoran ili firmu. Brz, jasan i vidljiv na Googleu.", more: "Cijeli cjenovnik", href: "/cjenovnik" },
      mk: { n: "Marketing", p: "Instagram, Facebook i oglasi koji dovode kupce na vaš novi sajt.", more: "", href: "" },
    },
    mk: "Nedim vodi mreže i oglase, a vi svaki mjesec dobijete izvještaj koji se razumije iz prve. Nema ugovorne obaveze, a uz svaku aplikaciju prvi mjesec je besplatan.",
    mkCta: "Zakažite poziv",
  },
  en: {
    h: ["You pay once.", "You know the price upfront."],
    from: "from", mo: "a month", once: "one time", base: "Everything before, plus",
    ask: "Request an offer", often: "Recommended",
    inc: "In every price",
    incl: ["No fee per booking", "No required subscription", "Your data is yours", "12 month warranty"],
    rows: {
      rc: { n: "Car rental system", p: "A ready system for a fleet: guest site, calendar, contracts and fines.", more: "All about the car rental system", href: "/rjesenja/rent-a-car" },
      app: { n: "Web apps", p: "Appointments, bookings, sales and records, set up the way you work.", more: "Full price list", href: "/cjenovnik" },
      web: { n: "Websites", p: "For a trade, clinic, restaurant or company. Fast, clear and visible on Google.", more: "Full price list", href: "/cjenovnik" },
      mk: { n: "Marketing", p: "Instagram, Facebook and ads that bring customers to your new site.", more: "", href: "" },
    },
    mk: "Nedim runs your social media and ads, and every month you get a report you can actually read. There is no contract commitment, and with every app the first month is free.",
    mkCta: "Book a call",
  },
};

const ORDER: Key[] = ["web", "app", "rc", "mk"];

export function Offer() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = T[l];
  const [open, setOpen] = useState<Key | null>("web");
  const sale = useKampanja();
  useEffect(() => {
    if (window.innerWidth < 900) setOpen(null);
    const show = (e: Event) => setOpen((e as CustomEvent<Key>).detail);
    window.addEventListener("mdv:ponuda", show);
    return () => window.removeEventListener("mdv:ponuda", show);
  }, []);

  return (
    <section id="usluge" className="strip of" aria-labelledby="of-h">
      <span id="cjenovnik" className="of-anchor" aria-hidden="true" />
      <div className="wrap">
        <h2 id="of-h" className="big">{d.h.map((x) => <span key={x}>{x} </span>)}</h2>

        <div className="of-list">
          {ORDER.map((k) => {
            const r = d.rows[k];
            const plans = k === "mk" ? [] : plansFor(k, l, sale);
            const on = open === k;
            const min = k === "mk" ? (l === "en" ? "€30" : "60 KM") : money(Math.min(...plans.map((p) => p.price)), l);
            return (
              <div className="of-row" key={k} data-on={on || undefined}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`of-${k}`} onClick={() => setOpen(on ? null : k)}>
                    <span className="of-n">{r.n}</span>
                    <span className="of-p">{r.p}</span>
                    <span className="of-c">{d.from} {min}{k === "mk" && <small>{d.mo}</small>}</span>
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10H18" /><path d="M10 2V18" /></svg>
                  </button>
                </h3>
                <div className="of-body" id={`of-${k}`} role="region" aria-label={r.n} inert={on ? undefined : ("" as unknown as boolean)}>
                  <div>
                    {k === "mk" ? (
                      <div className="of-mk"><p>{d.mk}</p><Btn href="#zakazi" tone="navy">{d.mkCta}</Btn></div>
                    ) : (
                      <>
                        {sale?.prices[k] && <SaleNote k={sale} lang={l} c="sale-n of-promo" />}
                        <div className="of-plans">
                          {plans.map((p, i) => (
                            <div className="of-plan" key={p.name} data-main={i === 1 || undefined}>
                              <p className="of-size">{p.size}{i === 1 && <mark>{d.often}</mark>}</p>
                              <h4>{p.name}</h4>
                              {p.old && sale && <p className="sale-l"><span>{sale.label[l]}</span><b>{saving(p, l)}</b></p>}
                              <p className="of-price"><b>{money(p.price, l)}</b>{p.old && <s>{money(p.old, l)}</s>}</p>
                              <p className="of-half">{halves(p.price, l).map((x) => <span key={x}>{x} </span>)}</p>
                              <p className="of-time">{d.once}, {p.time}</p>
                              <p className="of-tag">{p.tag}</p>
                              <ul>
                                {i > 0 && <li className="of-base">{d.base}</li>}
                                {p.top.map((x) => <li key={x}>{x}</li>)}
                              </ul>
                              {i > 0 ? <Btn href={k === "rc" ? "/rjesenja/rent-a-car#upit" : "#zakazi"} tone={i === 1 ? undefined : "navy"}>{d.ask}</Btn> : <a href={k === "rc" ? "/rjesenja/rent-a-car#upit" : "#zakazi"} className="hm-link">{d.ask}</a>}
                            </div>
                          ))}
                        </div>
                        <a href={r.href} className="hm-link of-more">{r.more}</a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="of-inc">
          <b>{d.inc}</b>
          <ul>{d.incl.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
