"use client";

import { useLanguage } from "@/components/ui/LanguageProvider";
import { Booking } from "@/components/sections/Booking";
import { Btn } from "@/components/home/Btn";
import { Pic } from "@/components/home/Pic";
import mxShot from "@/components/home/img/mx-novi-d.webp";
import { PROJECTS, type Project } from "./data";

type L = "bs" | "en";
const T = {
  bs: {
    h: "Radovi", sub: "Četiri projekta su završena i možete ih otvoriti odmah. Na ostala dva upravo radimo.",
    live: "Live", build: "U izradi", list: "Projekti", got: "Šta smo napravili", page: "Pogledajte projekat", site: "Otvorite", more: "Više o platformi",
    next: "Imate posao za koji ovo treba?", nextP: "Napišite nam čime se bavite. Javimo se u roku od 24 sata.", cta: "Pošaljite poruku",
  },
  en: {
    h: "Our work", sub: "Four projects are finished and you can open them right away. We are working on the other two.",
    live: "Live", build: "In progress", list: "Projects", got: "What we built", page: "See the project", site: "Open", more: "More about the platform",
    next: "Need something like this for your business?", nextP: "Tell us what you do. We get back to you within 24 hours.", cta: "Send a message",
  },
};

const SIZES = {
  wide: "(max-width: 1311px) 94vw, 1200px",
  over: "(max-width: 1311px) 94vw, 1200px",
  split: "(max-width: 1023px) 94vw, 700px",
  stage: "(max-width: 1699px) 100vw, 1700px",
  map: "100vw",
};

function One({ p, l }: { p: Project; l: L }) {
  const d = T[l];
  return (
    <article id={p.id} className="pj" data-shape={p.shape}>
      <div className="wrap">
        <div className="pj-i">
          <Pic room={p.room} alt={p.alt[l]} sizes={SIZES[p.shape]} />
          {p.id === "maximum" && <img className="pj-mx" src={mxShot.src} width={mxShot.width} height={mxShot.height} alt="" loading="lazy" />}
        </div>
        <div className="pj-x">
          <div>
            <h2>{p.name[l]}</h2>
            <p className="pj-k">{p.kind[l]}<mark data-live={p.live || undefined}>{p.live ? d.live : d.build}</mark></p>
          </div>
          <p>{p.desc[l]}</p>
          {p.does && <dl>{p.does[l].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
          <ul aria-label={d.got}>{p.got[l].map((x) => <li key={x}>{x}</li>)}</ul>
          {(p.page || p.site) && (
            <div className="pj-a">
              {p.page && <Btn href={p.page} tone="navy">{p.id === "nekretnine" ? d.more : d.page}</Btn>}
              {p.site && <a href={p.site} target="_blank" rel="noopener noreferrer" className="hm-link">{d.site} {p.url}</a>}
            </div>
          )}
          {p.note && <small>{p.note[l]}</small>}
        </div>
      </div>
    </article>
  );
}

export function PortfolioPage() {
  const { lang } = useLanguage();
  const l: L = lang === "en" ? "en" : "bs";
  const d = T[l];
  return (
    <main>
      <section className="ph">
        <div className="wrap ph-split">
          <div>
            <h1>{d.h}</h1>
            <p className="lead">{d.sub}</p>
          </div>
          <nav aria-label={d.list}>
            <ul className="quick">
              {PROJECTS.map((p) => (
                <li key={p.id}><a href={`#${p.id}`}><b>{p.name[l]}</b><small>{p.kind[l]}</small><em data-live={p.live || undefined}>{p.live ? d.live : d.build}</em></a></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <section id="projekti" className="pjs">
        {PROJECTS.map((p) => <One key={p.id} p={p} l={l} />)}
      </section>
      <section className="dk nx">
        <div className="wrap"><div><h2 className="h2">{d.next}</h2><p>{d.nextP}</p></div><Btn href="/kontakt#kontakt">{d.cta}</Btn></div>
      </section>
      <Booking />
    </main>
  );
}
