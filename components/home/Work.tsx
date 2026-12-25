"use client";

import { useEffect, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { useLanguage } from "@/components/ui/LanguageProvider";
import ff from "./img/p-ff.webp";
import gosto from "./img/p-gosto.webp";
import oxy from "./img/p-oxy.webp";
import roobet from "./img/p-roobet.webp";
import lap from "./img/lap.webp";
import mxNew from "./img/mx-novi-d.webp";
import mxOld from "./img/mx-stari-d.webp";
import ffLogo from "./img/ff-znak.webp";

const T = {
  bs: {
    h: "Radovi",
    lead: "Fitnes, medicina, online casino i rent a car. Svaki projekat izgleda drugačije, jer je i svaki posao drugačiji.",
    all: "Svi projekti", live: "Uživo", build: "U izradi",
    ff: { n: "Fast & Furious", p: "Sistem za rent a car s 35 automobila: sajt na tri jezika i kalendar cijele flote.", a: "Kalendar flote na monitoru i izbor vozila na telefonu" },
    go: { n: "Adnan Gosto", p: "Web aplikacija za IFBB Pro trenera: sajt koji prodaje pakete i panel u kojem ga čekaju prijave.", a: "Naslovna stranica na laptopu i admin panel na telefonu" },
    ox: { n: "OxyBaric Mostar", p: "Sajt centra za oporavak i rehabilitaciju, s upitom za termin.", a: "Naslovna stranica OxyBaric centra na laptopu" },
    rb: { n: "Roobet Rewards", p: "Dizajn programa nagrada za online casino s\u00a0kojim sarađuju UFC i\u00a0Chelsea.", a: "Roobet na telefonu" },
    mx: {
      n: "Maximum", p: "Stari sajt se na telefonu otvarao 21,6 sekundi. Novi se otvara za 3,2.",
      old: "Stari sajt", neu: "Novi sajt", again: "Izmjerite ponovo", sec: "s", dec: ",",
      drag: "Uporedite stari i novi sajt",
      altOld: "Stara naslovna stranica Maximuma", altNew: "Nova naslovna stranica Maximuma",
    },
    rv: {
      label: "Recenzija klijenta", stars: "Ocjena 5 od 5", who: "Fast & Furious Rent a Car", where: "Banja Luka", yes: "Preporučuje saradnju",
      h: "„Sve preporuke za Mehić Development!“",
      p: ["Sa saradnjom sam izuzetno zadovoljan. Od samog početka komunikacija je bila na visokom nivou, uz maksimalnu posvećenost, profesionalnost i razumijevanje svih naših zahtjeva i ideja. Posebno bih istakao spremnost da sasluša prijedloge, prihvati sugestije i uloži dodatni trud kako bi konačan rezultat bio što kvalitetniji. Sve dogovorene izmjene i dorade rješavali smo kroz korektnu i otvorenu komunikaciju. ", "Dobio sam upravo ono što sam očekivao", ", a saradnju bih svakako preporučio svima koji traže pouzdanog, odgovornog i profesionalnog developera."],
      when: "18. decembar 2026.", note: "", see: "Pogledajte projekat",
    },
  },
  en: {
    h: "Our work",
    lead: "Fitness, medicine, an online casino and car rental. Every project looks different, because every business is different.",
    all: "All projects", live: "Live", build: "In progress",
    ff: { n: "Fast & Furious", p: "A system for a car rental with 35 cars: a site in three languages and a calendar of the whole fleet.", a: "Fleet calendar on a monitor and car selection on a phone" },
    go: { n: "Adnan Gosto", p: "A web app for an IFBB Pro coach: a site that sells his plans and a panel where applications wait for him.", a: "Home page on a laptop and the admin panel on a phone" },
    ox: { n: "OxyBaric Mostar", p: "A website for a recovery and rehabilitation center, with appointment requests.", a: "OxyBaric home page on a laptop" },
    rb: { n: "Roobet Rewards", p: "Rewards program design for the online casino that partners with UFC and Chelsea.", a: "Roobet on a phone" },
    mx: {
      n: "Maximum", p: "The old site took 21.6 seconds to open on a phone. The new one opens in 3.2.",
      old: "Old site", neu: "New site", again: "Measure again", sec: "s", dec: ".",
      drag: "Compare the old and the new site",
      altOld: "The old Maximum home page", altNew: "The new Maximum home page",
    },
    rv: {
      label: "Client review", stars: "Rated 5 out of 5", who: "Fast & Furious Rent a Car", where: "Banja Luka", yes: "Recommends us",
      h: "“Full recommendation for Mehić Development!”",
      p: ["I am extremely satisfied with our cooperation. From the very beginning the communication was at a high level, with maximum dedication, professionalism and understanding of all our requests and ideas. I would especially point out the readiness to hear our proposals, accept suggestions and put in extra effort to make the final result as good as possible. We handled all agreed changes through fair and open communication. ", "I got exactly what I expected", ", and I would certainly recommend working together to anyone looking for a reliable, responsible and professional developer."],
      when: "18 December 2026", note: "Translated from Bosnian", see: "See the project",
    },
  },
};

const OLD = 21.6;
const NEW = 3.2;
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useSeen<E extends HTMLElement>(threshold: number) {
  const ref = useRef<E>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setSeen(true); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

function Race({ d, go }: { d: (typeof T)["bs"]["mx"]; go: boolean }) {
  const [t, setT] = useState(OLD);
  const [run, setRun] = useState(0);

  useEffect(() => { if (go && !still()) { setT(0); setRun(1); } }, [go]);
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

  const lane = (label: string, end: number, fast?: boolean) => {
    const now = Math.min(t, end);
    return (
      <div className="rc-lane" data-fast={fast || undefined} data-done={t >= end || undefined}>
        <span>{label}</span>
        <i aria-hidden="true"><i style={{ transform: `scaleX(${now / OLD})` }} /></i>
        <b>{now.toFixed(1).replace(".", d.dec)} {d.sec}</b>
      </div>
    );
  };

  return (
    <div className="rc">
      {lane(d.neu, NEW, true)}
      {lane(d.old, OLD)}
      <button type="button" disabled={t < OLD} onClick={() => { setT(0); setRun((r) => r + 1); }}>{d.again}</button>
    </div>
  );
}

function Compare({ d, go }: { d: (typeof T)["bs"]["mx"]; go: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const mine = useRef(false);
  const [x, setX] = useState(58);

  useEffect(() => {
    if (!go || still()) return;
    let id = 0;
    const start = performance.now() + 350;
    const step = (now: number) => {
      if (mine.current) return;
      const k = Math.min(1, Math.max(0, (now - start) / 1700));
      const e = 1 - Math.pow(1 - k, 3);
      setX(4 + 54 * e);
      if (k < 1) id = requestAnimationFrame(step);
    };
    setX(4);
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [go]);

  return (
    <div className="cp" ref={box} style={{ "--x": `${x}%` } as React.CSSProperties}>
      <div className="cp-scr">
        <img src={mxOld.src} width={mxOld.width} height={mxOld.height} alt={d.altOld} loading="lazy" decoding="async" draggable={false} />
        <img className="cp-new" src={mxNew.src} width={mxNew.width} height={mxNew.height} alt={d.altNew} loading="lazy" decoding="async" draggable={false} />
        <span className="cp-tag" data-on={x > 24 || undefined}>{d.neu}</span>
        <span className="cp-tag r" data-on={x < 76 || undefined}>{d.old}</span>
        <i className="cp-bar" aria-hidden="true"><i><svg viewBox="0 0 24 24"><path d="M9 7L4 12L9 17M15 7L20 12L15 17" /></svg></i></i>
        <input type="range" min={0} max={100} step={0.5} value={x} aria-label={d.drag}
          onPointerDown={() => { mine.current = true; }} onChange={(e) => { mine.current = true; setX(+e.target.value); }} />
      </div>
      <img className="cp-fr" src={lap.src} width={lap.width} height={lap.height} alt="" loading="lazy" decoding="async" draggable={false} />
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
  const [mx, mxSeen] = useSeen<HTMLDivElement>(0.45);
  const [rv, rvSeen] = useSeen<HTMLElement>(0.5);
  const small = "(max-width: 899px) 100vw, 460px";
  const big = "(max-width: 899px) 100vw, 780px";

  return (
    <section id="portfolio" className="strip wk" aria-labelledby="wk-h">
      <div className="wrap">
        <div className="wk-head">
          <h2 id="wk-h" className="big">{d.h}</h2>
          <p>{d.lead} <a href="/portfolio" className="hm-link">{d.all}</a></p>
        </div>
        <div className="wk-grid">
          <Tile c="ox" href="/portfolio" n={d.ox.n} p={d.ox.p} s={d.build} img={oxy} alt={d.ox.a} sizes={small} />
          <Tile c="go w" href="/portfolio" n={d.go.n} p={d.go.p} s={d.build} img={gosto} alt={d.go.a} sizes={big} />
          <Tile c="ff w" href="/fast-furious" n={d.ff.n} p={d.ff.p} s={d.live} img={ff} alt={d.ff.a} sizes={big} />
          <Tile c="rb" href="/portfolio" n={d.rb.n} p={d.rb.p} s={d.live} img={roobet} alt={d.rb.a} sizes={small} />

          <figure className="wk-t rv" ref={rv} data-seen={rvSeen || undefined} aria-label={d.rv.label}>
            <div className="rv-c">
              <figcaption>
                <img src={ffLogo.src} width={96} height={96} alt="" loading="lazy" />
                <span><b>{d.rv.who}</b>{d.rv.where}</span>
              </figcaption>
              <p className="rv-s">
                <span role="img" aria-label={d.rv.stars}>{[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 20 20" aria-hidden="true" style={{ "--i": i } as React.CSSProperties}><path d="M10 1.4L12.6 6.9L18.6 7.7L14.2 11.8L15.3 17.8L10 14.9L4.7 17.8L5.8 11.8L1.4 7.7L7.4 6.9Z" /></svg>)}</span>
                {d.rv.when}
              </p>
              <blockquote>
                <p className="rv-h">{d.rv.h}</p>
                <p>{d.rv.p[0]}<mark>{d.rv.p[1]}</mark>{d.rv.p[2]}</p>
              </blockquote>
              <div className="rv-f">
                <span className="rv-ok"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.4L8.6 14L15 6.8" /></svg>{d.rv.yes}</span>
                {d.rv.note && <span>{d.rv.note}</span>}
              </div>
            </div>
            <a href="/fast-furious" className="hm-link">{d.rv.see}</a>
          </figure>

          <div className="wk-t mx w" ref={mx}>
            <div className="mx-top">
              <a className="wk-x" href="/maximum">
                <b>{d.mx.n}</b>
                <span>{d.mx.p}</span>
                <em>{d.live}</em>
              </a>
              <Race d={d.mx} go={mxSeen} />
            </div>
            <Compare d={d.mx} go={mxSeen} />
          </div>
        </div>
      </div>
    </section>
  );
}
