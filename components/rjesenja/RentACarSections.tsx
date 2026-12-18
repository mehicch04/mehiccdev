"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, X, Plus, CalendarClock, Wrench, ShieldCheck, Send, MessageCircle, Play } from "lucide-react";
import { waLink } from "@/lib/contact";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { COPY, type RcCopy } from "@/components/rjesenja/rentACarCopy";
import { RcForm } from "@/components/rjesenja/RcForm";
import { RcCompare } from "@/components/rjesenja/RcCompare";
import { SystemDemo } from "@/components/sections/SystemDemo";
import { Booking } from "@/components/sections/Booking";
import { Backdrop, Head, Fade, BrowserFrame, SOFT } from "@/components/ui/kit";
import { RcPlans } from "@/components/rjesenja/RcPlans";

function HeroPhone({ p }: { p: RcCopy["hero"]["phone"] }) {
  return (
    <div className="w-[236px] rounded-[38px] border-[8px] border-[#020617] bg-[#020617] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.85)] ring-1 ring-white/10 sm:w-[236px] lg:w-[236px] xl:w-[236px]">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[32px]" style={{ background: "linear-gradient(180deg,#1E2A4A 0%,#121B34 55%,#2B2546 100%)" }}>
        <div className="absolute left-1/2 top-2.5 h-[22px] w-[74px] -translate-x-1/2 rounded-full bg-black" />
        <p className="mt-11 text-center text-[11.5px] font-medium text-white/75">{p.date}</p>
        <p className="mt-0.5 text-center text-[52px] font-semibold leading-none tracking-[-0.045em] text-white tabular-nums sm:text-[60px]">23:51</p>
        <div className="mx-2 mt-6 rounded-[18px] bg-white/[0.92] p-3 text-[#0F172A] shadow-lg">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
            <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#229ED9] text-white"><Send size={9} strokeWidth={2.5} /></span>
            {p.app}
            <span className="ml-auto font-normal normal-case tracking-normal">{p.now}</span>
          </div>
          <p className="mt-2 text-[12.5px] font-semibold leading-snug">{p.title}</p>
          <p className="mt-1 text-[11.5px] leading-[1.45] text-[#334155]">{p.l1}<br />{p.l2}<br />{p.l3}</p>
        </div>
        <div className="absolute inset-x-0 bottom-3 flex justify-center"><span className="h-1 w-24 rounded-full bg-white/60" /></div>
      </div>
    </div>
  );
}

const STARS = Array.from({ length: 70 }, (_, i) => {
  const x = ((i * 37.3) % 100).toFixed(1), y = ((i * 53.7) % 62).toFixed(1), o = (0.15 + ((i * 13) % 10) / 22).toFixed(2);
  return `radial-gradient(1.2px 1.2px at ${x}% ${y}%, rgba(255,255,255,${o}), transparent)`;
}).join(",");

function Hero({ c }: { c: RcCopy }) {
  const { lang } = useLanguage();
  const h = c.hero;
  const wa = waLink(lang) ?? "#upit";
  return (
    <section data-hero data-dark className="hero-light relative overflow-hidden bg-[#0B1324] text-white" style={{ background: "linear-gradient(180deg,#0A1122 0%,#0F1A33 55%,#1A1C38 100%)" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: STARS }} />
      <div className="relative mx-auto max-w-6xl px-6 pb-12 pt-28 sm:pt-32 lg:px-8 lg:pb-16 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#94A3B8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" /> {h.eyebrow}
            </span>
            <h1 className="mt-5 text-[37px] font-semibold leading-[1.04] tracking-[-0.042em] sm:text-[58px] lg:text-[62px]" style={{ textWrap: "balance" }}>
              {h.h1a} <span className="block text-[#94A3B8]">{h.h1b}<span className="text-[#DC2626]">.</span></span>
            </h1>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-[#CBD5E1] sm:text-[18px]">{h.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={wa} target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#DC2626] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#B91C1C]">
                <MessageCircle size={17} /> {h.ctaPrimary}
              </a>
              <a href="#kako-radi"
                 className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/15 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.04]">
                <Play size={14} fill="currentColor" /> {h.ctaSecondary}
              </a>
            </div>
            <p className="mt-5 text-[14px] text-[#94A3B8]">
              {h.priceA} <a href="#paketi" className="font-semibold text-white underline decoration-white/25 underline-offset-4 hover:decoration-white">{h.priceB}</a> {h.priceC}
            </p>
          </div>

          <div className="relative h-[330px] sm:h-[470px] lg:h-[430px] xl:h-[470px]">
            <div className="absolute right-[-30%] top-0 w-[118%] overflow-hidden rounded-xl bg-white ring-1 ring-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] sm:right-[-10%] sm:w-[100%] lg:right-[-22%] lg:w-[108%] xl:right-[-26%] xl:w-[112%]">
              <div className="flex h-7 items-center gap-1.5 bg-[#F3F4F6] px-3 sm:h-8">
                <span className="h-2 w-2 rounded-full bg-[#D1D5DB]" /><span className="h-2 w-2 rounded-full bg-[#D1D5DB]" /><span className="h-2 w-2 rounded-full bg-[#D1D5DB]" />
                <span className="ml-2 truncate text-[10.5px] text-[#94A3B8] sm:text-[11.5px]">ff-rentacar.com/admin</span>
              </div>
              <Image src="/portfolio/ff-kalendar-svijetla.webp" alt={h.calAlt} width={2880} height={1800} sizes="(min-width:1024px) 720px, 100vw" className="block h-auto w-full" priority />
            </div>
            <div className="absolute bottom-[-20px] left-0 origin-bottom-left scale-[0.52] sm:bottom-[-40px] sm:left-[-3%] sm:scale-[0.7] lg:bottom-[-56px] lg:left-[3%] lg:scale-[0.68] xl:left-[2%] xl:scale-[0.7]">
              <HeroPhone p={h.phone} />
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-8 lg:mt-20 lg:grid-cols-4">
          {h.proof.map((x) => {
            const body = (<><dt className="text-[14.5px] font-semibold text-white">{x.t}</dt><dd className="mt-1 text-[13px] leading-snug text-[#94A3B8]">{x.d}</dd></>);
            return x.href
              ? <a key={x.t} href={x.href} className="group block transition-opacity hover:opacity-80">{body}</a>
              : <div key={x.t}>{body}</div>;
          })}
        </dl>
      </div>
    </section>
  );
}

function CompareStrip({ c }: { c: RcCopy }) {
  return (
    <section className="strip relative bg-white">
      <Backdrop>
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <Fade><RcCompare /></Fade>
          <ul className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {c.hero.points.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[14px] text-[#334155]"><Check size={15} strokeWidth={2.5} className="text-[#16A34A]" /> {p}</li>
            ))}
          </ul>
        </div>
      </Backdrop>
    </section>
  );
}

function Difference({ c }: { c: RcCopy }) {
  const d = c.compare;
  const sides = [
    { tag: d.tabOld, title: d.stepsTitleOld, data: d.old, neu: false },
    { tag: d.tabNew, title: d.stepsTitleNew, data: d.neu, neu: true },
  ];
  return (
    <section id="razlika" className="relative bg-white scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Head label={d.label} h={d.heading1} accent={d.headingAccent} sub={d.sub} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {sides.map((s) => (
            <Fade key={s.tag} className={`rounded-[20px] p-6 sm:p-8 ${s.neu ? "border-[1.5px] border-[#0F172A] bg-white" : "border border-[#E5E7EB] bg-[#F8FAFC]"}`}>
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${s.neu ? "bg-[#DCFCE7] text-[#15803D]" : "bg-[#E2E8F0] text-[#475569]"}`}>{s.tag}</span>
              <p className="mt-4 text-[18px] font-semibold text-[#0F172A]">{s.title}</p>
              <ol className="mt-5 space-y-4">
                {s.data.steps.map((st, i) => (
                  <li key={st.t} className="flex gap-3.5">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-semibold ${s.neu ? "bg-[#0F172A] text-white" : "bg-white text-[#64748B] border border-[#E5E7EB]"}`}>{i + 1}</span>
                    <span>
                      <span className="block text-[14.5px] font-semibold text-[#0F172A]">{st.t}</span>
                      <span className="block text-[13.5px] leading-relaxed text-[#64748B]">{st.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[#E5E7EB] pt-6">
                {s.data.stats.map((x) => (
                  <div key={x.l}>
                    <dd className={`text-[20px] font-semibold tracking-tight ${s.neu ? "text-[#0F172A]" : "text-[#94A3B8]"}`}>{x.v}</dd>
                    <dt className="text-[12.5px] leading-snug text-[#64748B]">{x.l}</dt>
                  </div>
                ))}
              </dl>
            </Fade>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-[12.5px] leading-relaxed text-[#94A3B8]">{d.note}</p>
      </div>
    </section>
  );
}

type CaseData = { label: string; heading1: string; headingAccent: string; desc: string; stats: readonly { v: string; l: string }[]; note: string; cta: string; caseLink: string; ctaHref: string; imageAlt: string };

function CaseRow({ s, url, img, href, rev }: { s: CaseData; url: string; img: string; href: string; rev?: boolean }) {
  return (
    <Fade className="grid items-center gap-8 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-12">
      <div className={rev ? "lg:order-2" : ""}>
        <BrowserFrame url={url}>
          <span className="relative block aspect-[16/10]">
            <Image src={img} alt={s.imageAlt} fill sizes="(max-width: 1024px) 100vw, 620px" quality={85} className="object-cover object-top" />
          </span>
        </BrowserFrame>
      </div>
      <div>
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">{s.label}</p>
        <h3 className="mt-3 text-[26px] leading-[1.15] font-semibold tracking-tight text-[#0F172A] sm:text-[28px]">{s.heading1} <span className="block text-[#0F3554]">{s.headingAccent}</span></h3>
        <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">{s.desc}</p>
        <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-[#F1F5F9] py-5">
          {s.stats.map((x) => (
            <div key={x.l}>
              <dd className="text-[22px] font-semibold tracking-tight text-[#0F172A] tabular-nums">{x.v}</dd>
              <dt className="mt-0.5 text-[12px] leading-snug text-[#64748B]">{x.l}</dt>
            </div>
          ))}
        </dl>
        {s.note && <p className="mt-3 text-[12.5px] text-[#94A3B8]">{s.note}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={href} className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#1E293B]">{s.caseLink} <ArrowRight size={15} /></a>
          <a href={s.ctaHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] px-5 py-3 text-[14px] font-semibold text-[#0F172A] hover:bg-[#F9FAFB]">{s.cta} <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </Fade>
  );
}

function CaseStudy({ c }: { c: RcCopy }) {
  const h = c.cases;
  return (
    <section id="case-study" className="relative bg-white scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Head label={h.label} h={h.heading} sub={h.sub} />
        <div className="mt-6 divide-y divide-[#EEF0F3]">
          <CaseRow s={c.ffCase} url="ff-rentacar.com" img="/portfolio/ff-hero.webp" href="/fast-furious" />
          <CaseRow s={c.caseStudy} url="maximum-rent.vercel.app" img="/portfolio/maximum-poslije.webp" href="/maximum" rev />
        </div>
      </div>
    </section>
  );
}

function Packages({ c }: { c: RcCopy }) {
  const p = c.packages;
  const sp = p.support;
  const after = [
    { I: ShieldCheck, l: sp.freeLabel, price: sp.freePrice, per: sp.freePer, d: sp.freeDesc, x: "", free: true },
    { I: CalendarClock, l: sp.subLabel, price: sp.subPrice, per: sp.subPer, d: sp.subDesc, x: sp.subAnchor, free: false },
    { I: Wrench, l: sp.hourLabel, price: sp.hourPrice, per: sp.hourPer, d: sp.hourDesc, x: "", free: false },
  ];
  return (
    <section id="paketi" className="relative bg-white scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Head label={p.label} h={p.heading1} accent={p.headingAccent} />
        <div className="mt-10">
          <RcPlans />
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <p className="text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">{p.afterHeading}</p>
          <h3 className="mt-3 text-center text-[26px] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[32px]">
            {p.afterTitle} <span className="text-[#16A34A]">{p.afterAccent}</span>
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-center text-[14.5px] leading-relaxed text-[#475569]">{p.afterSub}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {after.map(({ I, l, price, per, d, x, free }) => (
              <div key={l} className={`relative flex flex-col rounded-[20px] border p-6 ${free ? "border-[#86EFAC] bg-[#F0FDF4]" : "border-[#E5E7EB] bg-white"}`} style={{ boxShadow: SOFT }}>
                {free && <span className="absolute right-4 top-4 rounded-full bg-[#16A34A] px-2.5 py-0.5 text-[11px] font-semibold text-white">{p.defaultTag}</span>}
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${free ? "bg-[#16A34A] text-white" : "bg-[#EEF3F8] text-[#0F3554]"}`}><I size={18} /></span>
                <p className="mt-4 text-[14px] font-semibold text-[#0F172A]">{l}</p>
                <p className="mt-1 flex items-baseline gap-1"><span className={`text-[28px] font-semibold tracking-tight ${free ? "text-[#16A34A]" : "text-[#0F172A]"}`}>{price}</span><span className="text-[13px] text-[#64748B]">{per}</span></p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#64748B]">{d}</p>
                {x && <p className="mt-1.5 text-[12.5px] text-[#94A3B8]">{x}</p>}
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[12.5px] leading-relaxed text-[#64748B]">{sp.hostingNote}</p>
        </div>
      </div>
    </section>
  );
}

function Ownership({ c }: { c: RcCopy }) {
  const o = c.comparison;
  return (
    <section id="poredjenje" className="relative bg-white scroll-mt-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Head label={o.label} h={o.heading1} accent={o.headingAccent} sub={o.body} />
        <Fade className="mt-12 overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white" >
          <div className="grid grid-cols-2 border-b border-[#E5E7EB] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-[0.12em]">
            <p className="px-5 py-3.5 text-[#94A3B8] sm:px-6">{o.colA}</p>
            <p className="border-l border-[#E5E7EB] px-5 py-3.5 text-[#0F172A] sm:px-6">{o.colB}</p>
          </div>
          {o.rows.map((r) => (
            <div key={r.a} className="grid grid-cols-2 border-b border-[#F1F5F9] last:border-b-0">
              <p className="flex items-start gap-2.5 px-5 py-4 text-[14px] text-[#475569] sm:px-6"><X size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#94A3B8]" />{r.a}</p>
              <p className="flex items-start gap-2.5 border-l border-[#F1F5F9] px-5 py-4 text-[14px] font-medium text-[#0F172A] sm:px-6"><Check size={15} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#16A34A]" />{r.b}</p>
            </div>
          ))}
        </Fade>
      </div>
    </section>
  );
}

function Faq({ c }: { c: RcCopy }) {
  const f = c.faq;
  return (
    <section id="pitanja" className="relative bg-white scroll-mt-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Head label={f.label} h={f.heading1} accent={f.headingAccent} />
        <div className="mt-12 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {f.items.map((it) => (
            <details key={it.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-semibold text-[#0F172A] [&::-webkit-details-marker]:hidden">
                {it.q}
                <Plus size={18} className="shrink-0 text-[#64748B] transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="pb-5 pr-10 text-[15px] leading-relaxed text-[#475569]">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RentACarSections() {
  const { lang } = useLanguage();
  const c = COPY[lang === "en" ? "en" : "bs"];
  return (
    <main className="relative bg-white">
      <Hero c={c} />
      <CompareStrip c={c} />
      <Difference c={c} />
      <SystemDemo onPage />
      <CaseStudy c={c} />
      <Packages c={c} />
      <Ownership c={c} />
      <RcForm c={c} />
      <Faq c={c} />
      <Booking />
    </main>
  );
}
