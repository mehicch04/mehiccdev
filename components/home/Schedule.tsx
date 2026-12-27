"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { plansFor, type Lang } from "@/components/sections/PlanCards";
import { useKampanja } from "@/components/kampanja/Provider";
import { money } from "./money";
import bare from "./img/res-prazno.webp";
import siteBs from "./img/res-d-bs.webp";
import siteEn from "./img/res-d-en.webp";
import telBs from "./img/res-m-bs.webp";
import telEn from "./img/res-m-en.webp";
import panBs from "./img/res-panel-bs.webp";
import panEn from "./img/res-panel-en.webp";
import rowBs from "./img/res-red-bs.webp";
import rowEn from "./img/res-red-en.webp";
import costBs from "./img/res-cijena-bs.webp";
import costEn from "./img/res-cijena-en.webp";

type Kind = "web" | "app";
const WEEKS: Record<Kind, number> = { web: 4, app: 5 };
const PLAN: Record<Kind, number> = { web: 2, app: 1 };
const PLAY: Record<Kind, number[]> = { web: [3.4, 3.4, 7.5, 4, 5], app: [3.4, 3.4, 9.5, 4, 5] };
const PICS = { bs: { site: siteBs, tel: telBs, pan: panBs, row: rowBs, cost: costBs }, en: { site: siteEn, tel: telEn, pan: panEn, row: rowEn, cost: costEn } };

const T = {
  bs: {
    h: "Svake sedmice znate šta se radi.",
    p: "Pustite ili povucite traku i pogledajte kako od prvog razgovora nastane gotov sajt.",
    pApp: "Pustite ili povucite traku i pogledajte kako od prvog razgovora nastane gotova aplikacija.",
    kind: "Vrsta projekta", kinds: { web: "Sajt", app: "Web aplikacija" },
    ex: { web: "Primjer za paket Sajt Plus, izrada 3\u00a0do\u00a04\u00a0sedmice.", app: "Primjer za paket Business, izrada 3\u00a0do\u00a05\u00a0sedmica." },
    week: "Sedmica", after: "Poslije", play: "Pusti", pause: "Pauza", drag: "Sedmice projekta",
    steps: [
      { n: "Razgovor", p: "Javimo se u roku od 24 sata. Poziv traje 30 minuta i besplatan je." },
      { n: "Ponuda i plan", p: "Dobijete cijenu, rok i plan rada. Krećemo tek kad se složite." },
      { n: "Izrada", p: "Prvo skica, pa dizajn i razvoj. Napredak pratite cijelo vrijeme." },
      { n: "Testiranje i predaja", p: "Sve testiramo i predajemo s uputstvom za korištenje." },
      { n: "Podrška", p: "Dva mjeseca izmjene i pitanja rješavamo bez naplate, uz 12 mjeseci garancije." },
    ],
    call: { h: "Razgovor s Bakirom", t: "30 minuta", web: ["Meni koji sami mijenjamo", "Rezervacija stola s telefona", "Bosanski, engleski i njemački"], app: ["Meni koji sami mijenjamo", "Rezervacija stola s telefona", "Pregled svih rezervacija i stolova"] },
    offer: { h: "Ponuda", s: { web: "Sajt za restoran", app: "Web aplikacija za restoran" }, r: ["Cijena", "Rok", "Plaćanje", "Garancija"], pay: "50% na početku, 50% po predaji", war: "12 mjeseci", ok: "Dogovoreno" },
    test: { h: "Provjera prije predaje", r: ["Radi na telefonu i laptopu", "Rezervacija stiže na email", "Stranica se brzo otvara", "Google je može pronaći"], g: "Uputstvo za korištenje" },
    live: "Live", ask: "Japrak je od danas 15 KM.", ans: "Promijenjeno.", mail: "Nova rezervacija", mailp: "petak u 20:00, 4 osobe",
  },
  en: {
    h: "Every week you know what is being done.",
    p: "Press play or drag the bar to see how a first call turns into a finished website.",
    pApp: "Press play or drag the bar to see how a first call turns into a finished app.",
    kind: "Type of project", kinds: { web: "Website", app: "Web app" },
    ex: { web: "Example for the Website Plus package, built in 3\u00a0to\u00a04\u00a0weeks.", app: "Example for the Business package, built in 3\u00a0to\u00a05\u00a0weeks." },
    week: "Week", after: "After", play: "Play", pause: "Pause", drag: "Project weeks",
    steps: [
      { n: "Call", p: "We get back to you within 24 hours. The call takes 30 minutes and it is free." },
      { n: "Offer and plan", p: "You get a price, a deadline and a work plan. We start only once you agree." },
      { n: "Build", p: "First a sketch, then design and development. You follow the progress the whole time." },
      { n: "Testing and handover", p: "We test everything and hand it over with a user guide." },
      { n: "Support", p: "For two months changes and questions are free, with a 12 month warranty." },
    ],
    call: { h: "Call with Bakir", t: "30 minutes", web: ["A menu we can edit ourselves", "Table booking from a phone", "Bosnian, English and German"], app: ["A menu we can edit ourselves", "Table booking from a phone", "All bookings and tables in one place"] },
    offer: { h: "Offer", s: { web: "Website for a restaurant", app: "Web app for a restaurant" }, r: ["Price", "Delivery", "Payment", "Warranty"], pay: "50% upfront, 50% on delivery", war: "12 months", ok: "Agreed" },
    test: { h: "Checks before handover", r: ["Works on phone and laptop", "Bookings arrive by email", "The page opens fast", "Google can find it"], g: "User guide" },
    live: "Live", ask: "Stuffed vine leaves are €8 from today.", ans: "Changed.", mail: "New booking", mailp: "Friday at 20:00, 4 people",
  },
};

const cl = (v: number) => Math.min(1, Math.max(0, v));
const spans = (n: number): [number, number][] => [[0, 0.44], [0.44, 0.56], [1, n - 1.65], [n - 0.65, 0.65], [n, 1]];
const stepAt = (s: [number, number][], t: number) => s.reduce((a, [f], i) => (t >= f - 1e-6 ? i : a), 0);

export function Schedule() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = T[l];
  const pics = PICS[l];
  const [kind, setKind] = useState<Kind>("web");
  const n = WEEKS[kind];
  const S = spans(n);
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLInputElement>(null);
  const t = useRef(5);
  const kindRef = useRef<Kind>("web");
  const stop = useRef<number | null>(null);
  const wait = useRef(false);
  const mine = useRef(false);
  const parts = useRef<HTMLElement[][] | null>(null);
  const was = useRef<string[]>([]);
  const knob = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [step, setStep] = useState(4);
  const [run, setRun] = useState(false);
  kindRef.current = kind;

  const paint = useCallback((v: number) => {
    t.current = v;
    const s = spans(WEEKS[kindRef.current]);
    const el = root.current;
    if (el) {
      parts.current ??= s.map((_, i) => Array.from(el.querySelectorAll<HTMLElement>(`[data-p~="${i + 1}"]`)));
      s.forEach(([f, w], i) => {
        const p = cl((v - f) / w).toFixed(4);
        if (was.current[i] === p) return;
        was.current[i] = p;
        parts.current?.[i].forEach((x) => x.style.setProperty(`--p${i + 1}`, p));
      });
      knob.current?.style.setProperty("--x", (v / (WEEKS[kindRef.current] + 1)).toFixed(5));
    }
    if (bar.current) bar.current.value = String(v);
    setStep(stepAt(s, v));
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setNear(true); } }, { rootMargin: "1100px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top > window.innerHeight * 0.6) { paint(0); wait.current = true; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (wait.current && !mine.current) { wait.current = false; stop.current = null; setRun(true); }
      } else setRun((r) => { if (r) wait.current = true; return false; });
    }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, [paint]);

  useEffect(() => {
    if (!run) return;
    let id = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const k = kindRef.current;
      const s = spans(WEEKS[k]);
      const i = stepAt(s, t.current);
      const end = stop.current ?? WEEKS[k] + 1;
      const v = Math.min(end, t.current + (dt * s[i][1]) / PLAY[k][i]);
      paint(v);
      if (v >= end) { stop.current = null; setRun(false); return; }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [run, paint]);

  const toggle = () => {
    mine.current = true;
    wait.current = false;
    if (run) { setRun(false); return; }
    if (t.current >= n + 1 - 0.001) paint(0);
    stop.current = null;
    setRun(true);
  };
  const jump = (i: number) => {
    mine.current = true;
    wait.current = false;
    const [f, w] = S[i];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { paint(f + w - 0.0001); return; }
    paint(f);
    stop.current = f + w - 0.0001;
    setRun(true);
  };
  const swap = (k: Kind) => {
    if (k === kind) return;
    const s0 = spans(WEEKS[kind]);
    const i = stepAt(s0, t.current);
    const part = cl((t.current - s0[i][0]) / s0[i][1]);
    kindRef.current = k;
    setKind(k);
    const [f, w] = spans(WEEKS[k])[i];
    stop.current = null;
    paint(f + w * part);
  };

  const sale = useKampanja();
  const plan = plansFor(kind, l, sale)[PLAN[kind]];
  const cols = [...Array.from({ length: n }, (_, i) => `${d.week} ${i + 1}`), d.after];
  const now = Math.min(n, Math.floor(t.current + 1e-6));
  const px = (i: { src: string; width: number; height: number }) => ({ src: near ? i.src : undefined, width: i.width, height: i.height, alt: "", decoding: "async" as const, draggable: false });

  return (
    <section id="proces" className="strip sc" aria-labelledby="sc-h">
      <div className="wrap">
        <div className="sc-head">
          <div>
            <h2 id="sc-h" className="big">{d.h}</h2>
            <p>{kind === "web" ? d.p : d.pApp}</p>
          </div>
          <div className="sc-pick" role="group" aria-label={d.kind}>
            {(["web", "app"] as Kind[]).map((k) => (
              <button key={k} type="button" aria-pressed={k === kind} onClick={() => swap(k)}>{d.kinds[k]}</button>
            ))}
          </div>
        </div>

        <div className="sc-in" ref={root} data-kind={kind} data-step={step + 1}
          style={{ "--p1": 1, "--p2": 1, "--p3": 1, "--p4": 1, "--p5": 1 } as React.CSSProperties}>
          <ol className="sc-steps">
            {d.steps.map((s, i) => (
              <li key={i} data-p={i + 1} data-on={i === step || undefined} style={{ "--p": `var(--p${i + 1})` } as React.CSSProperties}>
                <button type="button" onClick={() => jump(i)} aria-current={i === step ? "step" : undefined}>{s.n}</button>
                <div><p>{s.p}</p></div>
              </li>
            ))}
          </ol>

          <div className="sc-stage" aria-hidden="true">
            <div className="sg">
              <div className="sg-win sg-site" data-p="3 5">
                <div className="sg-bar"><i /><i /><i /><span>raseljka.ba<em>{d.live}</em></span></div>
                <div className="sg-page">
                  <div className="sg-wire">
                    <i style={{ left: "4.1%", top: "3.6%", width: "9%", height: "4.2%" }} />
                    <i style={{ left: "17.6%", top: "4.5%", width: "26%", height: "2.4%" }} />
                    <i style={{ left: "57.6%", top: "4.5%", width: "6.6%", height: "2.4%" }} />
                    <svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M4 7H64.4V42H4ZM4 7L64.4 42M64.4 7L4 42" /></svg>
                    <i className="b" style={{ left: "15.6%", top: "75.2%", width: "37.2%", height: "5.6%" }} />
                    <i className="b" style={{ left: "21.4%", top: "82.6%", width: "25.6%", height: "5.6%" }} />
                    <i className="o" style={{ left: "69.8%", top: "10.1%", width: "26.7%", height: "27.8%" }} />
                    <i style={{ left: "69.8%", top: "49.2%", width: "26.7%", height: "6.4%" }} />
                    <i style={{ left: "69.8%", top: "59.8%", width: "26.7%", height: "6.4%" }} />
                    <i style={{ left: "69.8%", top: "70.4%", width: "26.7%", height: "6.4%" }} />
                    <i className="o" style={{ left: "69.8%", top: "82.6%", width: "26.7%", height: "14.1%" }} />
                  </div>
                  <img className="sg-ph" {...px(bare)} />
                  {["a", "b", "c", "d"].map((k) => <img key={k} className={`sg-p ${k}`} {...px(pics.site)} />)}
                  <img className="sg-new" {...px(pics.cost)} />
                </div>
              </div>

              <div className="sg-win sg-pan" data-p="3 5">
                <div className="sg-bar"><i /><i /><i /><span>raseljka.ba/panel</span></div>
                <div className="sg-page">{["a", "b", "c", "d", "e", "f", "g"].map((k) => <img key={k} className={`sg-q ${k}`} {...px(pics.pan)} />)}</div>
              </div>

              <div className="sg-tel" data-p="3 5"><div><img {...px(pics.tel)} /><img className="sg-row" {...px(pics.row)} /></div></div>

              <div className="sg-card sg-call" data-p="1 2">
                <div className="sg-who"><Image src="/team/bakir.jpg" alt="" width={120} height={120} sizes="60px" /><b>{d.call.h}<small>{d.call.t}</small></b><svg viewBox="0 0 24 24"><path d="M6.6 3.5L9.4 4.1L10.6 8.1L8.6 9.9C9.6 12 11.4 14 13.9 15.2L15.8 13.3L19.8 14.6L20.4 17.4C20.2 19.2 18.9 20.4 17.2 20.4C10.2 19.9 4 13.8 3.6 6.8C3.6 5 4.8 3.7 6.6 3.5Z" /></svg></div>
                <ul>{d.call[kind].map((x, i) => <li key={x} style={{ "--i": i } as React.CSSProperties}>{x}</li>)}</ul>
              </div>

              <div className="sg-card sg-off" data-p="2 3">
                <b>{d.offer.h}</b><span>{d.offer.s[kind]}</span>
                <dl>{[money(plan.price, l), plan.time, d.offer.pay, d.offer.war].map((x, i) => <div key={i} style={{ "--i": i } as React.CSSProperties}><dt>{d.offer.r[i]}</dt><dd>{x}</dd></div>)}</dl>
                <div className="sg-ok"><svg viewBox="0 0 24 24"><path d="M5 12.6L10 17.4L19.5 7" /></svg>{d.offer.ok}</div>
              </div>

              <div className="sg-card sg-test" data-p="4 5">
                <b>{d.test.h}</b>
                <ul>{d.test.r.map((x, i) => <li key={x} style={{ "--i": i } as React.CSSProperties}>{x}</li>)}</ul>
                <span><svg viewBox="0 0 24 24"><path d="M6 3H14L19 8V21H6ZM14 3V8H19M9 13H16M9 17H14" /></svg>{d.test.g}</span>
              </div>

              <div className="sg-chat" data-p="5"><p>{d.ask}</p><p>{d.ans}</p></div>
              <div className="sg-mail" data-p="5"><svg viewBox="0 0 24 24"><path d="M3 6H21V18H3ZM3 6.5L12 13L21 6.5" /></svg><b>{d.mail}<small>{d.mailp}</small></b></div>
            </div>
          </div>

          <div className="sc-time" style={{ "--c": n + 1 } as React.CSSProperties}>
            <button type="button" className="sc-play" onClick={toggle} aria-label={run ? d.pause : d.play}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{run ? <path d="M7 5H10.5V19H7ZM13.5 5H17V19H13.5Z" /> : <path d="M8 4.8L19 12L8 19.2Z" />}</svg>
            </button>
            <div className="sc-rail">
              <div className="sc-seg" aria-hidden="true">{S.map(([, w], i) => <i key={i} data-p={i + 1} style={{ flexGrow: w, "--p": `var(--p${i + 1})` } as React.CSSProperties}><i /></i>)}</div>
              <i className="sc-knob" aria-hidden="true" ref={knob} />
              <input ref={bar} type="range" min={0} max={n + 1} step={0.01} defaultValue={n + 1} aria-label={d.drag} aria-valuetext={`${cols[Math.min(now, n)]}, ${d.steps[step].n}`}
                onPointerDown={() => { mine.current = true; wait.current = false; setRun(false); }}
                onChange={(e) => { mine.current = true; wait.current = false; setRun(false); paint(+e.target.value); }} />
              <div className="sc-weeks" aria-hidden="true">{cols.map((c, i) => <span key={c}><span>{i < n ? `${d.week} ` : ""}</span>{i < n ? i + 1 : c}</span>)}</div>
            </div>
          </div>
        </div>
        <p className="sc-ex">{d.ex[kind]}</p>
      </div>
    </section>
  );
}
