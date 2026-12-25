"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { PROMO_END, plansFor, type Lang } from "@/components/sections/PlanCards";
import { money } from "./money";
import { SCREENS } from "./screens";
import { TRADES } from "./trades";
import m1a from "./img/most-1480.avif";
import m2a from "./img/most-2160.avif";
import m3a from "./img/most-2960.avif";
import m1 from "./img/most-1480.webp";
import m2 from "./img/most-2160.webp";
import m3 from "./img/most-2960.webp";
import w1a from "./img/most-w-1920.avif";
import w2a from "./img/most-w-2880.avif";
import w3a from "./img/most-w-3840.avif";
import w1 from "./img/most-w-1920.webp";
import w2 from "./img/most-w-2880.webp";
import w3 from "./img/most-w-3840.webp";
import s1a from "./img/most-m-900.avif";
import s2a from "./img/most-m-1400.avif";
import s3a from "./img/most-m-2000.avif";
import s1 from "./img/most-m-900.webp";
import s2 from "./img/most-m-1400.webp";
import s3 from "./img/most-m-2000.webp";
import n1a from "./img/nebo-1920.avif";
import n1 from "./img/nebo-1920.webp";
import n2a from "./img/nebo-m-1000.avif";
import n2 from "./img/nebo-m-1000.webp";
import duo from "./img/duo.webp";
import duo2 from "./img/duo-2x.webp";
import tel from "./img/tel.webp";

const T = {
  bs: {
    h: ["Gradimo most", "do vaših kupaca."],
    p: "Sajtovi, web aplikacije i marketing za firme koje žele više upita i manje ručnog posla.",
    a: "Zakažite besplatan poziv", b: "Pogledajte radove",
    most: "Stari most u Mostaru",
    pick: "Kako bi to izgledalo kod vas?",
    from: "od", once: "plaćate jednom", time: "Rok izrade", price: "Cijena", get: "Dobijate",
    sample: "Primjer dizajna", real: "Stvarni sistem: Fast & Furious, Banja Luka",
    more: "Paketi i cijene", rc: "Sve o rent a car sistemu",
  },
  en: {
    h: ["A bridge to", "your customers."],
    p: "Websites, web apps and marketing for businesses that want more inquiries and less manual work.",
    a: "Book a free call", b: "See our work",
    most: "The Old Bridge in Mostar",
    pick: "What would it look like for you?",
    from: "from", once: "you pay once", time: "Delivery", price: "Price", get: "You get",
    sample: "Design example", real: "Real system: Fast & Furious, Banja Luka",
    more: "Packages and prices", rc: "All about the car rental system",
  },
};

const EVERY = 5200;
const WIDE = "(min-width: 2161px), (min-width: 1000px) and (min-aspect-ratio: 178/100)";
const WIDE_SIZE = "max(min(133vw, 231vh, 2880px), 101vw)";
const SMALL_SIZE = "(max-width: 699px) 72vw, 101vw";
const LAP_SIZE = "(max-width: 699px) 75vw, (max-width: 999px) 57vw, 53vw";

export function Hero() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = T[l];
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const [auto, setAuto] = useState(false);
  const [promo, setPromo] = useState(true);
  const dev = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  const show = (i: number) => {
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
    setOn(i);
  };
  const stop = () => { touched.current = true; setAuto(false); };

  useEffect(() => {
    setPromo(Date.now() < PROMO_END);
    const el = dev.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting && !touched.current), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const next = (on + 1) % TRADES.length;
    const pre = window.setTimeout(() => setSeen((s) => (s.includes(next) ? s : [...s, next])), 700);
    const go = window.setTimeout(() => {
      if (next === 0) stop();
      show(next);
    }, EVERY);
    return () => { window.clearTimeout(pre); window.clearTimeout(go); };
  }, [auto, on]);

  useEffect(() => {
    const box = tabs.current;
    const el = box?.children[on] as HTMLElement | undefined;
    if (!box || !el || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    stop();
    const i = (on + step + TRADES.length) % TRADES.length;
    show(i);
    (tabs.current?.children[i] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };

  const pics = SCREENS[l];

  return (
    <section className="hr strip" aria-labelledby="hr-h">
      <div className="hr-top">
        <picture aria-hidden="true">
          <source media="(min-width: 1000px)" type="image/avif" srcSet={n1a.src} />
          <source media="(min-width: 1000px)" type="image/webp" srcSet={n1.src} />
          <source type="image/avif" srcSet={n2a.src} />
          <img className="hr-sky" src={n2.src} alt="" decoding="async" draggable={false} />
        </picture>
        <picture className="hr-pic">
          <source media={WIDE} type="image/avif" srcSet={`${w1a.src} 1920w, ${w2a.src} 2880w, ${w3a.src} 3840w`} sizes={WIDE_SIZE} />
          <source media={WIDE} type="image/webp" srcSet={`${w1.src} 1920w, ${w2.src} 2880w, ${w3.src} 3840w`} sizes={WIDE_SIZE} />
          <source media="(min-width: 1000px)" type="image/avif" srcSet={`${m1a.src} 1480w, ${m2a.src} 2160w, ${m3a.src} 2960w`} sizes="103vw" />
          <source media="(min-width: 1000px)" type="image/webp" srcSet={`${m1.src} 1480w, ${m2.src} 2160w, ${m3.src} 2960w`} sizes="103vw" />
          <source type="image/avif" srcSet={`${s1a.src} 900w, ${s2a.src} 1400w, ${s3a.src} 2000w`} sizes={SMALL_SIZE} />
          <img className="hr-most" src={s1.src} srcSet={`${s1.src} 900w, ${s2.src} 1400w, ${s3.src} 2000w`} sizes={SMALL_SIZE} width={s3.width} height={s3.height} alt={d.most} fetchPriority="high" decoding="async" />
        </picture>

        <div className="hr-copy">
          <h1 id="hr-h"><span>{d.h[0]}</span> <span>{d.h[1]}</span></h1>
          <p>{d.p}</p>
          <div className="hr-act">
            <a href="#zakazi" className="hm-btn">{d.a}</a>
            <a href="#portfolio" className="hm-btn white">{d.b}</a>
          </div>
        </div>
      </div>

      <div className="hr-dev" ref={dev} onPointerDown={stop}>
        {([0, 1] as const).map((k) => (
          <div key={k} className={k ? "hr-scr hr-ph" : "hr-scr hr-lap"}>
            {TRADES.map((x, i) => seen.includes(i) && (
              <img key={`${x.id}${l}`} src={pics[x.id][k].src} width={pics[x.id][k].width} height={pics[x.id][k].height}
                srcSet={k ? undefined : `${pics[x.id][2].src} 900w, ${pics[x.id][0].src} 1500w`} sizes={k ? undefined : LAP_SIZE}
                alt={i === on && !k ? x[l].alt : ""} data-on={i === on || undefined} loading="lazy" decoding="async" draggable={false} />
            ))}
            {k === 1 && (
              <div className="hr-msg" key={on} aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M3 6H21V18H3ZM3 6.5L12 13L21 6.5" /></svg>
                <b>{TRADES[on][l].msg[0]}<span>{TRADES[on][l].msg[1]}</span></b>
              </div>
            )}
          </div>
        ))}
        <picture>
          <source media="(max-width: 699px)" srcSet={tel.src} />
          <img className="hr-frame" src={duo.src} srcSet={`${duo.src} 1240w, ${duo2.src} 2480w`} sizes="(max-width: 999px) 96vw, 86vw" alt="" width={duo2.width} height={duo2.height} decoding="async" draggable={false} />
        </picture>
      </div>

      <div className="wrap hr-pick">
        <h2>{d.pick}</h2>
        <div className="hr-tabs" role="tablist" aria-label={d.pick} ref={tabs} onKeyDown={onKey} onPointerEnter={() => setSeen(TRADES.map((_, i) => i))}>
          {TRADES.map((x, i) => (
            <button key={x.id} type="button" role="tab" id={`t-${x.id}`} aria-selected={i === on} aria-controls={`p-${x.id}`} tabIndex={i === on ? 0 : -1}
              data-run={(i === on && auto) || undefined} onClick={() => { stop(); show(i); }}>
              {x[l].tab}
            </button>
          ))}
        </div>
        <div className="hr-all">
          {TRADES.map((x, i) => {
            const t = x[l];
            const plan = plansFor(x.kind, l)[x.plan];
            const cost = x.kind === "rc" && !promo && plan.old ? plan.old : plan.price;
            const rc = x.id === "rac";
            return (
              <div key={x.id} className="hr-info" id={`p-${x.id}`} role="tabpanel" aria-labelledby={`t-${x.id}`} data-on={i === on || undefined}>
                <div className="hr-say">
                  <h3>{t.h}</h3>
                  <p>{t.p}</p>
                </div>
                <ul aria-label={d.get}>{t.get.map((g) => <li key={g}>{g}</li>)}</ul>
                <dl>
                  <div><dt>{d.price}</dt><dd>{d.from} {money(cost, l)}</dd><dd className="s">{d.once}</dd></div>
                  <div><dt>{d.time}</dt><dd>{plan.time}</dd></div>
                </dl>
                <p className="hr-note">
                  <span>{rc ? d.real : d.sample}</span>
                  <a href={rc ? "/rjesenja/rent-a-car" : "#usluge"} className="hm-link">{rc ? d.rc : d.more}</a>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
