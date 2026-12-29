"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { useKampanja } from "@/components/kampanja/Provider";
import { Sale } from "@/components/kampanja/Sale";
import { plansFor, type Lang } from "@/components/sections/PlanCards";
import { Btn } from "./Btn";
import { money } from "./money";
import { Night } from "./Night";
import { Pic } from "./Pic";
import { ROOMS } from "./rooms";
import { screen } from "./screens";
import { TRADES } from "./trades";
import w1a from "./img/most-n-1920.avif";
import w2a from "./img/most-n-2880.avif";
import w3a from "./img/most-n-3840.avif";
import w1 from "./img/most-n-1920.webp";
import w2 from "./img/most-n-2880.webp";
import w3 from "./img/most-n-3840.webp";
import s1a from "./img/most-u-900.avif";
import s2a from "./img/most-u-1400.avif";
import s3a from "./img/most-u-2000.avif";
import s1 from "./img/most-u-900.webp";
import s2 from "./img/most-u-1400.webp";
import s3 from "./img/most-u-2000.webp";

const T = {
  bs: {
    h: ["Gradimo most", "do vaših kupaca."],
    p: "Sajtovi, web aplikacije i marketing za firme koje žele više upita i manje ručnog posla.",
    a: "Zakažite besplatan poziv", b: "Pogledajte radove",
    most: "Stari most u Mostaru", down: "Pogledajte dalje",
    pick: "Kako bi to izgledalo kod vas?",
    from: "od", once: "plaćate jednom", time: "Rok izrade", price: "Cijena", get: "Dobijate",
    sample: "Primjer dizajna", real: "Stvarni sistem: Fast & Furious, Banja Luka",
    more: "Paketi i cijene", rc: "Sve o rent a car sistemu",
  },
  en: {
    h: ["A bridge to", "your customers."],
    p: "Websites, web apps and marketing for businesses that want more inquiries and less manual work.",
    a: "Book a free call", b: "See our work",
    most: "The Old Bridge in Mostar", down: "See more",
    pick: "What would it look like for you?",
    from: "from", once: "you pay once", time: "Delivery", price: "Price", get: "You get",
    sample: "Design example", real: "Real system: Fast & Furious, Banja Luka",
    more: "Packages and prices", rc: "All about the car rental system",
  },
};

const EVERY = 5200;
const WIDE_SIZE = "(max-aspect-ratio: 1/1) 141vh, 100vw";
const SMALL_SIZE = "78vh";
const LAP_SIZE = "(max-width: 699px) 88vw, (max-width: 1240px) 56vw, 700px";
const PH_SIZE = "(max-width: 699px) 31vw, (max-width: 1240px) 15vw, 180px";
const ROOM_SIZE = "(max-width: 1240px) 94vw, 1200px";

export function Hero() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = T[l];
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const [auto, setAuto] = useState(false);
  const k = useKampanja();
  const night = !!k && k.look !== "dan";
  const dev = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  const show = (i: number) => {
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
    setOn(i);
  };
  const stop = () => { touched.current = true; setAuto(false); };

  useEffect(() => {
    const el = dev.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting && !touched.current), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let id = 0;
    const all = () => { id = window.setTimeout(() => setSeen(TRADES.map((_, i) => i)), 1600); };
    if (document.readyState === "complete") all();
    else window.addEventListener("load", all, { once: true });
    return () => { window.clearTimeout(id); window.removeEventListener("load", all); };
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

  return (
    <section className="hr strip" aria-labelledby="hr-h">
      <div className="hr-top" data-night={night || undefined} data-hero={night || undefined} data-sale={k ? "" : undefined}>
        {night ? <Night alt={d.most} wide={WIDE_SIZE} small={SMALL_SIZE} fire={k.look === "vatromet"} /> : <picture className="hr-pic">
          <source media="(min-aspect-ratio: 3/4)" type="image/avif" srcSet={`${w1a.src} 1920w, ${w2a.src} 2880w, ${w3a.src} 3840w`} sizes={WIDE_SIZE} />
          <source media="(min-aspect-ratio: 3/4)" type="image/webp" srcSet={`${w1.src} 1920w, ${w2.src} 2880w, ${w3.src} 3840w`} sizes={WIDE_SIZE} />
          <source type="image/avif" srcSet={`${s1a.src} 900w, ${s2a.src} 1400w, ${s3a.src} 2000w`} sizes={SMALL_SIZE} />
          <img src={s1.src} srcSet={`${s1.src} 900w, ${s2.src} 1400w, ${s3.src} 2000w`} sizes={SMALL_SIZE} alt={d.most} fetchPriority="high" decoding="async" draggable={false} />
        </picture>}

        <div className="hr-copy">
          <h1 id="hr-h"><span>{d.h[0]}</span> <span>{d.h[1]}</span></h1>
          <p>{d.p}</p>
          <div className="hr-act">
            <Btn href="#zakazi">{d.a}</Btn>
            <Btn href="#portfolio" tone="white">{d.b}</Btn>
          </div>
        </div>

        {k && <Sale k={k} l={l} />}

        <a className="hr-sc" href="#primjeri" aria-label={d.down}>
          <svg width="20" height="31" viewBox="0 0 20 31" aria-hidden="true"><rect x="1" y="1" width="18" height="29" rx="9" /><path className="tk" d="M10 7.5v4" /></svg>
          <svg className="st" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="m1 1 4 4 4-4" /></svg>
        </a>
      </div>

      <div className="wrap hr-pick" id="primjeri">
        <h2 className="big">{d.pick}</h2>
        <div className="hr-tabs" role="tablist" aria-label={d.pick} ref={tabs} onKeyDown={onKey} onPointerEnter={() => setSeen(TRADES.map((_, i) => i))}>
          {TRADES.map((x, i) => (
            <button key={x.id} type="button" role="tab" id={`t-${x.id}`} aria-selected={i === on} aria-controls={`p-${x.id}`} tabIndex={i === on ? 0 : -1}
              data-run={(i === on && auto) || undefined} onClick={() => { stop(); show(i); }}>
              {x[l].tab}
            </button>
          ))}
        </div>
        <div className="hr-see">
          <div className="hr-dev" ref={dev} onPointerDown={stop}>
            {([0, 1] as const).map((k) => (
              <div key={k} className={k ? "hr-scr hr-ph" : "hr-scr hr-lap"}>
                {TRADES.map((x, i) => seen.includes(i) && (
                  <picture key={`${x.id}${l}`} data-on={i === on || undefined}>
                    <source type="image/avif" srcSet={screen(x.id, k, l).set} sizes={k ? PH_SIZE : LAP_SIZE} />
                    <img src={screen(x.id, k, l).src} width={k ? 180 : 700} height={k ? 390 : 439} alt={i === on && !k ? x[l].alt : ""} loading="lazy" decoding="async" draggable={false} />
                  </picture>
                ))}
                {k === 1 && (
                  <div className="hr-msg" key={on} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M3 6H21V18H3ZM3 6.5L12 13L21 6.5" /></svg>
                    <b>{TRADES[on][l].msg[0]}<span>{TRADES[on][l].msg[1]}</span></b>
                  </div>
                )}
              </div>
            ))}
            <Pic room={ROOMS.st2} alt="" sizes={ROOM_SIZE} c="hr-room" />
          </div>
          <div className="hr-all">
            {TRADES.map((x, i) => {
              const t = x[l];
              const plan = plansFor(x.kind, l, k)[x.plan];
              const rc = x.id === "rac";
              return (
                <div key={x.id} className="hr-info" id={`p-${x.id}`} role="tabpanel" aria-labelledby={`t-${x.id}`} data-on={i === on || undefined}>
                  <div className="hr-say">
                    <h3>{t.h}</h3>
                    <p>{t.p}</p>
                  </div>
                  <ul aria-label={d.get}>{t.get.map((g) => <li key={g}>{g}</li>)}</ul>
                  <dl>
                    <div><dt>{d.price}</dt><dd>{d.from} {money(plan.price, l)}</dd><dd className="s">{plan.old && <><s>{money(plan.old, l)}</s>, </>}{d.once}</dd></div>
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
      </div>
    </section>
  );
}
