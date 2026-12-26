"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { W_CITIES } from "@/components/ui/geo";
import { HL_FLAT, LAND_FLAT } from "@/components/ui/worldFlat";
import { FlagIcon } from "@/components/ui/Flags";
import { Head } from "@/components/ui/kit";
import { Btn } from "@/components/home/Btn";
import { Booking } from "@/components/sections/Booking";

const EASE = [0.22, 1, 0.36, 1] as const;

const T = {
  bs: {
    h: "Nas dvojica, bez posrednika.",
    lead: "Bakir pravi sajtove i aplikacije, a Nedim dovodi kupce. Razgovarate direktno s ljudima koji rade na vašem projektu.",
    cta: "Zakažite poziv", work: "Pogledajte radove", li: "LinkedIn profil",
    who: [
      { n: "Bakir Mehić", r: "Razvoj i dizajn", src: "/team/bakir.jpg", to: "https://www.linkedin.com/in/bakir-mehic-qa-engineer/",
        p: "Vodim projekat od prve skice do objave. Pravim sajtove i web aplikacije, a prije predaje ih testiram, da greške nađem ja, a ne vaši kupci.",
        l: ["Sajtovi i web aplikacije", "Rent a car sistemi", "Testiranje prije predaje"] },
      { n: "Nedim Kupusija", r: "Marketing i mreže", src: "/team/nedim.jpg", to: "https://www.linkedin.com/in/nedim-kupusija-4632a533b/",
        p: "Vodim društvene mreže i oglase tako da znate gdje je otišao svaki euro: šta je objavljeno, ko je to vidio i koliko je upita stiglo.",
        l: ["Instagram i Facebook", "Meta i Google oglasi", "Izvještaj svakog mjeseca"] },
    ],
    map: "Gdje je Bakir radio prije",
    mapP: "Testirao je i razvijao web prodavnice za agenciju Conspire iz Los Angelesa i njene partnere, a zatim je radio za firmu Mozmene iz Yokohame. Odatle i navika da se sve provjeri prije predaje.",
    care: "Šta dobijate uz svaki sistem",
    items: [
      { t: "Do 3 mjeseca besplatne podrške", d: "Poslije predaje smo tu za izmjene i pitanja. Koliko dugo, zavisi od paketa." },
      { t: "12 mjeseci garancije", d: "Ako nešto ne radi kako treba, javite se i popravljamo besplatno." },
      { t: "Zaštita podataka", d: "Sistem štitimo od upada i krađe podataka, a pristup imaju samo ljudi kojima ga vi date." },
      { t: "Podrška poslije toga, po želji", d: "100 KM mjesečno za 3 sata rada, a vaši zahtjevi idu prvi na red. Nije obavezna." },
    ],
  },
  en: {
    h: "Just the two of us, no middlemen.",
    lead: "Bakir builds websites and apps, and Nedim brings in customers. You talk directly to the people working on your project.",
    cta: "Book a call", work: "See our work", li: "LinkedIn profile",
    who: [
      { n: "Bakir Mehić", r: "Development and design", src: "/team/bakir.jpg", to: "https://www.linkedin.com/in/bakir-mehic-qa-engineer/",
        p: "I take a project from the first sketch to launch. I build websites and web apps and test them before handover, so that I find the bugs, not your customers.",
        l: ["Websites and web apps", "Car rental systems", "Testing before handover"] },
      { n: "Nedim Kupusija", r: "Marketing and social media", src: "/team/nedim.jpg", to: "https://www.linkedin.com/in/nedim-kupusija-4632a533b/",
        p: "I run social media and ads so that you know where every euro went: what was posted, who saw it and how many inquiries came in.",
        l: ["Instagram and Facebook", "Meta and Google ads", "A report every month"] },
    ],
    map: "Where Bakir worked before",
    mapP: "He tested and developed web shops for Conspire, an agency from Los Angeles, and its partners, and then worked for Mozmene from Yokohama. That is where the habit of checking everything before handover comes from.",
    care: "What comes with every system",
    items: [
      { t: "Up to 3 months of free support", d: "After handover we are there for changes and questions. How long depends on the package." },
      { t: "12 month warranty", d: "If something does not work as it should, tell us and we fix it for free." },
      { t: "Data protection", d: "We protect the system against break ins and data theft, and only the people you choose have access." },
      { t: "Support after that, if you want it", d: "€50 a month for 3 hours of work, and your requests go first. It is not required." },
    ],
  },
};

type Spot = "ny" | "la" | "sd" | "yo" | "mo";
type Flag = "us" | "jp" | "ba";
const SPOTS: Spot[] = ["ny", "la", "sd", "yo", "mo"];
const VB = { x: 60, y: 30, w: 880, h: 440 };
const PT: Record<Spot, readonly [number, number]> = { ny: W_CITIES.ny, la: [W_CITIES.la[0] - 9, W_CITIES.la[1] - 13], sd: [W_CITIES.sd[0] + 9, W_CITIES.sd[1] + 15], yo: W_CITIES.yo, mo: W_CITIES.mo };
const LBL: Record<Spot, string> = {
  ny: "translate(14px, -50%)",
  la: "translate(-50%, calc(-100% - 16px))",
  sd: "translate(12px, 8px)",
  yo: "translate(-74%, calc(-100% - 16px))",
  mo: "translate(-50%, calc(-100% - 16px))",
};
const FLAG: Record<Spot, Flag> = { ny: "us", la: "us", sd: "us", yo: "jp", mo: "ba" };
const TONE: Record<Flag, { pin: string; text: string }> = { us: { pin: "#DC2626", text: "#F87171" }, jp: { pin: "#F59E0B", text: "#FBBF24" }, ba: { pin: "#16A34A", text: "#4ADE80" } };
const SPOT_TXT: Record<"bs" | "en", Record<Spot, { c: string; n: string; t: string; d: string; y: string }>> = {
  bs: {
    ny: { c: "New York", n: "SAD", t: "Partneri agencije Conspire", d: "Testiranje web prodavnica klijenata", y: "2023 do 2025" },
    la: { c: "Los Angeles", n: "SAD", t: "Conspire Agency", d: "Testiranje i razvoj Shopify Plus prodavnica", y: "2023 do 2025" },
    sd: { c: "San Diego", n: "SAD", t: "Partneri agencije Conspire", d: "Testiranje web prodavnica", y: "2023 do 2025" },
    yo: { c: "Yokohama", n: "Japan", t: "Mozmene", d: "Testiranje, honorarno", y: "2025 do 2026" },
    mo: { c: "Mostar", n: "BiH", t: "mehiccdev", d: "Sajtovi, aplikacije i marketing", y: "od 2025" },
  },
  en: {
    ny: { c: "New York", n: "USA", t: "Conspire partners", d: "QA for client web shops", y: "2023 to 2025" },
    la: { c: "Los Angeles", n: "USA", t: "Conspire Agency", d: "QA and development of Shopify Plus stores", y: "2023 to 2025" },
    sd: { c: "San Diego", n: "USA", t: "Conspire partners", d: "Testing e-commerce platforms", y: "2023 to 2025" },
    yo: { c: "Yokohama", n: "Japan", t: "Mozmene", d: "Freelance QA", y: "2025 to 2026" },
    mo: { c: "Mostar", n: "Bosnia", t: "mehiccdev", d: "Websites, apps and marketing", y: "since 2025" },
  },
};

function WorldMap({ on, pick, go, live, fade = false }: { on: Spot; pick: (k: Spot) => void; go: boolean; live: boolean; fade?: boolean }) {
  const [mx, my] = PT.mo;
  const arc = (k: Exclude<Spot, "mo">) => {
    const [x, y] = PT[k];
    return `M${x} ${y} Q${(x + mx) / 2} ${Math.min(y, my) - 90} ${mx} ${my}`;
  };
  const lit = FLAG[on];
  const pos = (k: Spot) => ({ left: `${((PT[k][0] - VB.x) / VB.w) * 100}%`, top: `${((PT[k][1] - VB.y) / VB.h) * 100}%` });
  return (
    <div className="relative">
      <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className={`block w-full ${fade ? "[mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]" : ""}`} role="img"
           aria-label={SPOTS.map((k) => SPOT_TXT.bs[k].c).join(", ")}>
        <path d={LAND_FLAT} fill="#1A2741" stroke="#24344F" strokeWidth={0.6} strokeLinejoin="round" />
        {(Object.keys(HL_FLAT) as Flag[]).map((k) => (
          <path key={k} d={HL_FLAT[k]} fill={k === "us" ? "#33233A" : k === "jp" ? "#3D3322" : "#1C3D33"} stroke={TONE[k].pin} strokeOpacity={0.55} strokeWidth={0.7}
            style={{ opacity: lit === k ? 1 : 0, transition: "opacity 0.45s ease" }} />
        ))}
        {(["ny", "la", "sd", "yo"] as const).map((k, i) => (
          <g key={k}>
            <motion.path d={arc(k)} fill="none" stroke={on === k || on === "mo" ? "#9DBDDF" : "#33476A"} strokeWidth={on === k ? 1.8 : 1.1} strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }} animate={go ? { pathLength: 1, opacity: 0.95 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.6, delay: 0.4 + i * 0.2, ease: EASE }} style={{ transition: "stroke 0.4s, stroke-width 0.4s" }} />
            {live && (
              <circle r={2.4} fill="#FFFFFF">
                <animateMotion dur={`${3.2 + i * 0.6}s`} begin={`${2.2 + i * 0.5}s`} repeatCount="indefinite" path={arc(k)} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1" />
              </circle>
            )}
          </g>
        ))}
        {SPOTS.map((k) => {
          const [x, y] = PT[k];
          const act = on === k;
          const c = TONE[FLAG[k]].pin;
          return (
            <g key={k} className="cursor-pointer" onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(k); }} onClick={() => pick(k)}>
              <circle cx={x} cy={y} r={k === "la" || k === "sd" ? 12 : 16} fill="transparent" />
              <circle cx={x} cy={y} r={act ? 15 : 0} fill={c} fillOpacity={0.2} style={{ transition: "r 0.3s cubic-bezier(0.22,1,0.36,1)" }} />
              <circle cx={x} cy={y} r={act ? 8 : 6.5} fill={c} stroke="#FFFFFF" strokeWidth={2.5} style={{ transition: "r 0.3s cubic-bezier(0.22,1,0.36,1)" }} />
            </g>
          );
        })}
      </svg>
      {SPOTS.map((k) => {
        const act = on === k;
        const L = LBL[k];
        return (
          <button key={k} type="button" tabIndex={-1} aria-hidden data-on={act || undefined} onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(k); }} onClick={() => pick(k)}
            className={`absolute whitespace-nowrap ${fade && !act ? "hidden" : ""}`} style={pos(k)}>
            <span className="block" style={{ transform: L }}>
              <span className={`flex items-center gap-1.5 rounded-full border px-2 py-[3px] text-[12px] font-medium leading-none transition-colors duration-300 sm:text-[13px] ${act ? "border-white bg-white text-[#0F172A]" : "border-white/10 bg-[#0B1324]/85 text-[#CBD5E1] hover:border-white/25"}`}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: TONE[FLAG[k]].pin }} />{SPOT_TXT.bs[k].c}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Places({ on, pick, lang }: { on: Spot; pick: (k: Spot) => void; lang: "bs" | "en" }) {
  return (
    <ul className="plc">
      {SPOTS.map((k) => {
        const x = SPOT_TXT[lang][k];
        return (
          <li key={k}>
            <button type="button" onPointerEnter={(e) => { if (e.pointerType === "mouse") pick(k); }} onClick={() => pick(k)} aria-pressed={on === k}>
              <FlagIcon f={FLAG[k]} />
              <span><b>{x.c}</b>{x.t}<small>{x.d}</small></span>
              <em>{x.y}</em>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Before({ l }: { l: "bs" | "en" }) {
  const d = T[l];
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const go = useInView(ref, { once: true, amount: 0.25 });
  const seen = useInView(ref, { amount: 0.2 });
  const [on, setOn] = useState<Spot>("la");
  const [hold, setHold] = useState(false);
  const live = go && seen && !reduce;
  useEffect(() => {
    if (!live || hold) return;
    const id = window.setInterval(() => setOn((v) => SPOTS[(SPOTS.indexOf(v) + 1) % SPOTS.length]), 3200);
    return () => window.clearInterval(id);
  }, [live, hold]);
  const pick = useCallback((k: Spot) => { setOn(k); setHold(true); }, []);

  return (
    <section ref={ref} className="dk mp" onPointerLeave={(e) => { if (e.pointerType === "mouse") setHold(false); }}>
      <div className="wrap">
        <Head h={d.map} sub={d.mapP} />
        <div className="mp-g">
          <div className="mp-m"><WorldMap on={on} pick={pick} go={go} live={live} /></div>
          <Places on={on} pick={pick} lang={l} />
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  const { lang } = useLanguage();
  const l = lang === "en" ? "en" : "bs";
  const d = T[l];
  return (
    <main>
      <section className="ph">
        <div className="wrap ph-split">
          <div>
            <h1>{d.h}</h1>
            <p className="lead">{d.lead}</p>
            <div className="ph-act"><Btn href="#zakazi">{d.cta}</Btn><Btn href="/portfolio" tone="line">{d.work}</Btn></div>
          </div>
          <div className="abt-p">
            {d.who.map((m) => <span key={m.n}><Image src={m.src} alt={m.n} fill priority sizes="(max-width: 1023px) 46vw, 300px" quality={85} /></span>)}
          </div>
        </div>
      </section>
      <section id="tim">
        <div className="wrap abt">
          {d.who.map((m) => (
            <article key={m.n}>
              <h2 className="h2">{m.n}</h2>
              <p className="abt-r">{m.r}</p>
              <p className="txt">{m.p}</p>
              <ul className="chk">{m.l.map((x) => <li key={x}>{x}</li>)}</ul>
              <a href={m.to} target="_blank" rel="noopener noreferrer" className="hm-link">{d.li}</a>
            </article>
          ))}
        </div>
      </section>
      <Before l={l} />
      <section>
        <div className="wrap">
          <Head h={d.care} />
          <dl className="mods-l">{d.items.map((x) => <div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>)}</dl>
        </div>
      </section>
      <Booking />
    </main>
  );
}
