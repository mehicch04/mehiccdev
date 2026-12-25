"use client";

import { useEffect, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { useLanguage } from "@/components/ui/LanguageProvider";
import ff from "./img/p-ff.webp";
import gosto from "./img/p-gosto.webp";
import oxy from "./img/p-oxy.webp";
import roobet from "./img/p-roobet.webp";
import tel from "./img/tel.webp";
import mxNew from "./img/mx-novi.webp";
import mxOld from "./img/mx-stari.webp";

const T = {
  bs: {
    h: "Radovi",
    lead: "Fitnes, medicina, gaming i rent a car. Svaki projekat izgleda drugačije, jer je i svaki posao drugačiji.",
    all: "Svi projekti", live: "Uživo", build: "U izradi",
    ff: { n: "Fast & Furious", p: "Sistem za rent a car s 35 automobila: sajt na tri jezika i kalendar cijele flote.", a: "Kalendar flote na laptopu i izbor vozila na telefonu" },
    go: { n: "Adnan Gosto", p: "Web aplikacija za IFBB Pro trenera, s paketima i prijavom u šest koraka.", a: "Paketi i naslovna na dva telefona" },
    ox: { n: "OxyBaric Mostar", p: "Sajt centra za oporavak i rehabilitaciju, s upitom za termin.", a: "Naslovna stranica OxyBaric centra na laptopu" },
    rb: { n: "Roobet Rewards", p: "Dizajn programa nagrada za međunarodnu gaming platformu.", a: "Roobet platforma na laptopu" },
    mx: { n: "Maximum", p: "Stari sajt se na telefonu otvarao 21,6 sekundi, novi se otvara za 3,2.", old: "Stari sajt", neu: "Novi sajt", run: "Pusti mjerenje ponovo", running: "Mjerenje traje", sec: "s", dec: "," },
    q: "Dobio sam upravo ono što sam očekivao, a saradnju bih svakako preporučio svima koji traže pouzdanog, odgovornog i profesionalnog developera.",
    who: "Fast & Furious Rent a Car", where: "Banja Luka",
  },
  en: {
    h: "Our work",
    lead: "Fitness, medicine, gaming and car rental. Every project looks different, because every business is different.",
    all: "All projects", live: "Live", build: "In progress",
    ff: { n: "Fast & Furious", p: "A system for a car rental with 35 cars: a site in three languages and a calendar of the whole fleet.", a: "Fleet calendar on a laptop and car selection on a phone" },
    go: { n: "Adnan Gosto", p: "A web app for an IFBB Pro coach, with plans and a six step application.", a: "Plans and home page on two phones" },
    ox: { n: "OxyBaric Mostar", p: "A website for a recovery and rehabilitation center, with appointment requests.", a: "OxyBaric home page on a laptop" },
    rb: { n: "Roobet Rewards", p: "Rewards program design for an international gaming platform.", a: "Roobet platform on a laptop" },
    mx: { n: "Maximum", p: "The old site took 21.6 seconds to open on a phone. The new one opens in 3.2.", old: "Old site", neu: "New site", run: "Run the test again", running: "Measuring", sec: "s", dec: "." },
    q: "I got exactly what I expected, and I would recommend working together to anyone looking for a reliable, responsible and professional developer.",
    who: "Fast & Furious Rent a Car", where: "Banja Luka",
  },
};

const OLD = 21.6;
const NEW = 3.2;

function Race({ d }: { d: (typeof T)["bs"]["mx"] }) {
  const box = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el || run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(OLD);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); setRun(1); }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [run]);

  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    const id = window.setInterval(() => {
      const s = Math.min(OLD, (performance.now() - start) / 1000);
      setT(s);
      if (s >= OLD) window.clearInterval(id);
    }, 100);
    return () => window.clearInterval(id);
  }, [run]);

  const lane = (label: string, end: number, img: StaticImageData) => {
    const now = Math.min(t, end);
    return (
      <figure className="rc-lane" data-done={t >= end || undefined}>
        <figcaption><b>{now.toFixed(1).replace(".", d.dec)} {d.sec}</b><span>{label}</span></figcaption>
        <div className="rc-ph">
          <div className="rc-scr">
            <img src={img.src} width={img.width} height={img.height} alt="" loading="lazy" />
            <i aria-hidden style={{ transform: `scaleX(${now / end})` }} />
          </div>
          <img className="rc-fr" src={tel.src} width={tel.width} height={tel.height} alt="" loading="lazy" decoding="async" />
        </div>
      </figure>
    );
  };

  return (
    <div className="rc" ref={box}>
      <div className="rc-in">
        {lane(d.neu, NEW, mxNew)}
        {lane(d.old, OLD, mxOld)}
      </div>
      <button type="button" className="rc-btn" disabled={t < OLD} onClick={() => { setT(0); setRun((r) => r + 1); }}>
        {t < OLD ? d.running : d.run}
      </button>
    </div>
  );
}

function Tile({ c, href, n, p, s, img, alt, sizes }: { c: string; href: string; n: string; p: string; s: string; img: StaticImageData; alt: string; sizes: string }) {
  return (
    <a className={`wk-t ${c}`} href={href}>
      <span className="wk-x">
        <b>{n}</b>
        <span>{p}</span>
        <em>{s}</em>
      </span>
      <img className="wk-i" src={img.src} width={img.width} height={img.height} alt={alt} sizes={sizes} loading="lazy" decoding="async" />
    </a>
  );
}

export function Work() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];

  return (
    <section id="portfolio" className="strip wk" aria-labelledby="wk-h">
      <div className="wrap">
        <div className="wk-head">
          <h2 id="wk-h" className="big">{d.h}</h2>
          <p>{d.lead} <a href="/portfolio" className="hm-link">{d.all}</a></p>
        </div>
        <div className="wk-grid">
          <Tile c="go" href="/portfolio" n={d.go.n} p={d.go.p} s={d.build} img={gosto} alt={d.go.a} sizes="(max-width: 899px) 100vw, 430px" />
          <Tile c="ox" href="/portfolio" n={d.ox.n} p={d.ox.p} s={d.build} img={oxy} alt={d.ox.a} sizes="(max-width: 899px) 100vw, 760px" />
          <Tile c="ff" href="/fast-furious" n={d.ff.n} p={d.ff.p} s={d.live} img={ff} alt={d.ff.a} sizes="(max-width: 899px) 100vw, 860px" />
          <div className="wk-t mx">
            <a className="wk-x" href="/maximum">
              <b>{d.mx.n}</b>
              <span>{d.mx.p}</span>
              <em>{d.live}</em>
            </a>
            <Race d={d.mx} />
          </div>
          <figure className="wk-t qt">
            <blockquote>{d.q}</blockquote>
            <figcaption><b>{d.who}</b><span>{d.where}</span></figcaption>
          </figure>
          <Tile c="rb" href="/portfolio" n={d.rb.n} p={d.rb.p} s={d.live} img={roobet} alt={d.rb.a} sizes="(max-width: 899px) 100vw, 760px" />
        </div>
      </div>
    </section>
  );
}
