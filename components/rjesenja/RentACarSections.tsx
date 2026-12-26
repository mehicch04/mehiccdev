"use client";

import Image from "next/image";
import { Check, X, Send } from "lucide-react";
import { waLink } from "@/lib/contact";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { COPY, type RcCopy } from "@/components/rjesenja/rentACarCopy";
import { RcForm } from "@/components/rjesenja/RcForm";
import { RcCompare } from "@/components/rjesenja/RcCompare";
import { SystemDemo } from "@/components/sections/SystemDemo";
import { Booking } from "@/components/sections/Booking";
import { BrowserFrame, Head } from "@/components/ui/kit";
import { QA } from "@/components/ui/QA";
import { Btn } from "@/components/home/Btn";
import { RcPlans } from "@/components/rjesenja/RcPlans";

function HeroPhone({ p }: { p: RcCopy["hero"]["phone"] }) {
  return (
    <div className="w-[236px] rounded-[40px] bg-[#05080F] p-[9px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-[#3A4760]">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[31px] bg-[#16233F]">
        <div className="absolute left-1/2 top-2.5 h-[22px] w-[74px] -translate-x-1/2 rounded-full bg-black" />
        <p className="!mt-11 text-center text-[12px] font-medium text-[#C6D0DF]">{p.date}</p>
        <p className="!mt-0.5 text-center text-[60px] font-semibold !leading-none tracking-[-0.045em] text-white">23:51</p>
        <div className="mx-2 mt-6 rounded-[18px] bg-white p-3 text-[#0F172A]">
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#64748B]">
            <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#229ED9] text-white"><Send size={9} strokeWidth={2.5} /></span>
            {p.app}
            <span className="ml-auto">{p.now}</span>
          </div>
          <p className="!mt-2 text-[13px] font-semibold !leading-snug">{p.title}</p>
          <p className="!mt-1 text-[12px] !leading-[1.45] text-[#334155]">{p.l1}<br />{p.l2}<br />{p.l3}</p>
        </div>
        <div className="absolute inset-x-0 bottom-3 flex justify-center"><span className="h-1 w-24 rounded-full bg-white/60" /></div>
      </div>
    </div>
  );
}

function Hero({ c }: { c: RcCopy }) {
  const { lang } = useLanguage();
  const h = c.hero;
  return (
    <section data-hero data-dark className="ph dk overflow-hidden">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="relative z-10">
            <h1 className="ph-2">{h.h1}</h1>
            <p className="lead">{h.sub}</p>
            <div className="ph-act">
              <Btn href={waLink(lang) ?? "#upit"}>{h.ctaPrimary}</Btn>
              <Btn href="#kako-radi" tone="line">{h.ctaSecondary}</Btn>
            </div>
            <p className="ph-note">{h.priceA} <a href="#paketi" className="hm-link">{h.priceB}</a> {h.priceC}</p>
          </div>

          <div className="relative h-[330px] sm:h-[470px] lg:h-[430px] xl:h-[500px]">
            <div className="absolute right-[-30%] top-0 w-[118%] overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] sm:right-[-10%] sm:w-[100%] lg:right-[-22%] lg:w-[108%] xl:right-[-26%] xl:w-[112%]">
              <div className="flex h-7 items-center gap-1.5 bg-[#EEF1F5] px-3 sm:h-8">
                <span className="h-2 w-2 rounded-full bg-[#C4CCD8]" /><span className="h-2 w-2 rounded-full bg-[#C4CCD8]" /><span className="h-2 w-2 rounded-full bg-[#C4CCD8]" />
                <span className="ml-2 truncate text-[12px] text-[#526077]">ff-rentacar.com/admin</span>
              </div>
              <Image src="/portfolio/ff-kalendar-svijetla.webp" alt={h.calAlt} width={2880} height={1800} sizes="(min-width:1024px) 720px, 100vw" className="block h-auto w-full" priority />
            </div>
            <div className="absolute bottom-[-20px] left-0 origin-bottom-left scale-[0.52] sm:bottom-[-40px] sm:left-[-3%] sm:scale-[0.7] lg:bottom-[-56px] lg:left-[3%] lg:scale-[0.68] xl:bottom-[-40px] xl:left-[2%] xl:scale-[0.76]">
              <HeroPhone p={h.phone} />
            </div>
          </div>
        </div>

        <ul className="ph-facts">
          {h.proof.map((x) => (
            <li key={x.t}>
              {x.href ? <a href={x.href} className="hm-link">{x.t}</a> : <b>{x.t}</b>}
              <span>{x.d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Difference({ c }: { c: RcCopy }) {
  const d = c.compare;
  return (
    <section id="razlika" className="scroll-mt-16">
      <div className="wrap">
        <Head h={d.heading} sub={d.sub} />
        <div className="mt-9 lg:mt-12"><RcCompare /></div>
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="h3">{d.stepsTitle}</h3>
            <ol className="stp">
              {d.steps.map((s) => <li key={s.t}><b>{s.t}</b><span>{s.d}</span></li>)}
            </ol>
          </div>
          <div>
            <table className="tbl">
              <thead><tr><td /><th scope="col">{d.colOld}</th><th scope="col">{d.colNew}</th></tr></thead>
              <tbody>{d.rows.map((r) => <tr key={r.l}><th scope="row">{r.l}</th><td>{r.a}</td><td>{r.b}</td></tr>)}</tbody>
            </table>
            <p className="fine">{d.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

type CaseData = { name: string; desc: string; stats: readonly { v: string; l: string }[]; note: string; cta: string; caseLink: string; ctaHref: string; imageAlt: string };

function CaseRow({ s, url, img, href, rev }: { s: CaseData; url: string; img: string; href: string; rev?: boolean }) {
  return (
    <article className="cs-row" data-rev={rev || undefined}>
      <a href={href} tabIndex={-1} aria-hidden="true" className="cs-img">
        <BrowserFrame url={url}>
          <span className="relative block aspect-[16/10]">
            <Image src={img} alt="" fill sizes="(max-width: 1024px) 100vw, 700px" quality={85} className="object-cover object-top" />
          </span>
        </BrowserFrame>
      </a>
      <div>
        <h3 className="h3">{s.name}</h3>
        <p className="txt">{s.desc}</p>
        <ul className="nums">
          {s.stats.map((x) => <li key={x.l}><b>{x.v}</b><span>{x.l}</span></li>)}
        </ul>
        {s.note && <p className="fine">{s.note}</p>}
        <div className="cs-act">
          <Btn href={href} tone="navy">{s.caseLink}</Btn>
          <a href={s.ctaHref} target="_blank" rel="noopener noreferrer" className="hm-link">{s.cta}</a>
        </div>
      </div>
    </article>
  );
}

function Cases({ c }: { c: RcCopy }) {
  return (
    <section id="projekti" className="scroll-mt-16">
      <div className="wrap">
        <Head h={c.cases.heading} sub={c.cases.sub} />
        <CaseRow s={c.ffCase} url="ff-rentacar.com" img="/portfolio/ff-hero.webp" href="/fast-furious" />
        <CaseRow s={c.caseStudy} url="maximum-rent.vercel.app" img="/portfolio/maximum-poslije.webp" href="/maximum" rev />
      </div>
    </section>
  );
}

function Packages({ c }: { c: RcCopy }) {
  const p = c.packages;
  const sp = p.support;
  const after = [
    { l: sp.freeLabel, price: sp.freePrice, per: sp.freePer, d: sp.freeDesc },
    { l: sp.subLabel, price: sp.subPrice, per: sp.subPer, d: sp.subDesc },
    { l: sp.hourLabel, price: sp.hourPrice, per: sp.hourPer, d: sp.hourDesc },
  ];
  return (
    <section id="paketi" className="scroll-mt-16">
      <div className="wrap">
        <Head h={p.heading} sub={p.sub} />
        <div className="mt-9 lg:mt-12"><RcPlans /></div>

        <div className="mt-16 lg:mt-24">
          <h3 className="h3">{p.afterTitle}</h3>
          <p className="txt">{p.afterSub}</p>
          <ul className="svc">
            {after.map(({ l, price, per, d }) => (
              <li key={l}>
                <h4>{l}</h4>
                <p className="svc-c"><b>{price}</b> {per}</p>
                <p>{d}</p>
              </li>
            ))}
          </ul>
          <p className="fine">{sp.hostingNote}</p>
        </div>
      </div>
    </section>
  );
}

function Ownership({ c }: { c: RcCopy }) {
  const o = c.comparison;
  return (
    <section id="poredjenje" className="scroll-mt-16">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        <Head h={o.heading} sub={o.body} />
        <table className="own">
          <thead><tr><th scope="col">{o.colA}</th><th scope="col">{o.colB}</th></tr></thead>
          <tbody>
            {o.rows.map((r) => (
              <tr key={r.a}>
                <td><X size={17} strokeWidth={2.4} aria-hidden /><span>{r.a}</span></td>
                <td><Check size={17} strokeWidth={2.6} aria-hidden /><span>{r.b}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function RentACarSections() {
  const { lang } = useLanguage();
  const c = COPY[lang === "en" ? "en" : "bs"];
  return (
    <main>
      <Hero c={c} />
      <Difference c={c} />
      <SystemDemo />
      <Cases c={c} />
      <Packages c={c} />
      <Ownership c={c} />
      <RcForm c={c} />
      <section id="pitanja" className="scroll-mt-16"><div className="wrap"><QA h={c.faq.heading} items={c.faq.items} /></div></section>
      <Booking />
    </main>
  );
}
