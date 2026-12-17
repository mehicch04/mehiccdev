"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Car, Globe, LayoutDashboard } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Fade, Head } from "@/components/ui/kit";
import { ALWAYS_ICONS, KIND_LABEL, KIND_SHORT, PROMO_END, PlanCard, UI, plansFor, type Kind, type Lang } from "@/components/sections/PlanCards";

const EASE = [0.22, 1, 0.36, 1] as const;
const KINDS: Kind[] = ["web", "app", "rc"];
const ICON = { web: Globe, app: LayoutDashboard, rc: Car };
const HREF: Record<Kind, string> = { web: "#zakazi", app: "#zakazi", rc: "/rjesenja/rent-a-car#upit" };

const T = {
  bs: {
    label: "Cjenovnik", h: "Jasne cijene,", accent: "bez iznenađenja",
    sub: "Plaćate jednom. Nema provizije ni obavezne mjesečne pretplate.",
    pick: "Šta vam treba?",
    hint: { web: "Za firme kojima treba ozbiljan sajt i upiti.", app: "Za sve što se zakazuje, iznajmljuje ili evidentira.", rc: "Sistem za rezervacije po veličini vaše flote." },
    more: "Detaljno o rent a car sistemu",
    foot: "Niste sigurni šta vam treba? Zakažite besplatan poziv od 30 minuta i dobićete tačnu cijenu.",
  },
  en: {
    label: "Pricing", h: "Clear prices,", accent: "no surprises",
    sub: "You pay once. No commission and no required monthly subscription.",
    pick: "What do you need?",
    hint: { web: "For businesses that need a proper website and inquiries.", app: "For anything booked, rented or tracked.", rc: "A booking system priced by your fleet size." },
    more: "More about the car rental system",
    foot: "Not sure what you need? Book a free 30 minute call and get an exact price.",
  },
};

export function HomePlans() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = T[l];
  const u = UI[l];
  const reduce = useReducedMotion() ?? false;
  const [kind, setKind] = useState<Kind>("app");
  const [rcPromo, setRcPromo] = useState(true);
  useEffect(() => { setRcPromo(Date.now() < PROMO_END); }, []);
  const plans = plansFor(kind, l);
  const promo = kind === "rc" ? rcPromo : true;

  return (
    <section id="cjenovnik" className="strip relative scroll-mt-24 bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Head label={d.label} h={d.h} accent={d.accent} sub={d.sub} />

        <div className="sticky top-16 z-20 -mx-5 mt-10 bg-[#F8FAFC]/90 px-5 py-3 backdrop-blur sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-0">
          <div role="tablist" aria-label={d.pick} className="mx-auto grid max-w-xl grid-cols-3 rounded-2xl border border-[#E5E7EB] bg-white p-1.5" style={{ boxShadow: "0 1px 2px rgba(15,23,42,0.04)" }}>
            {KINDS.map((k) => {
              const I = ICON[k];
              const on = kind === k;
              return (
                <button key={k} type="button" role="tab" aria-selected={on} onClick={() => setKind(k)}
                        className={`relative flex items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-[13px] font-semibold transition-colors duration-300 sm:text-[14px] ${on ? "text-white" : "text-[#475569] hover:text-[#0F172A]"}`}>
                  {on && <motion.span layoutId="plan-kind" className="absolute inset-0 rounded-xl bg-[#0F172A]" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }} />}
                  <I size={15} className="relative hidden shrink-0 sm:block" />
                  <span className="relative sm:hidden">{KIND_SHORT[l][k]}</span><span className="relative hidden sm:inline">{KIND_LABEL[l][k]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={kind} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.28, ease: EASE }}>
            <p className="mt-5 text-center text-[14.5px] text-[#475569]">
              {d.hint[kind]}
              {kind === "rc" && rcPromo && <span className="ml-2 inline-flex items-center gap-1.5 font-medium text-[#0F172A]"><span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />{u.promo}</span>}
            </p>
            <div className="mx-auto mt-8 grid max-w-lg items-stretch gap-4 lg:max-w-5xl lg:grid-cols-3 lg:gap-5">
              {plans.map((p, i) => <PlanCard key={`${kind}-${p.name}`} p={p} i={i} lang={l} promo={promo} href={HREF[kind]} />)}
            </div>
            {kind === "rc" && (
              <p className="mt-6 text-center">
                <a href="/rjesenja/rent-a-car" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0F3554] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:decoration-[#0F3554]">
                  {d.more} <ArrowRight size={14} />
                </a>
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        <Fade className="mx-auto mt-12 max-w-4xl">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3">
            {u.always.map((a, i) => {
              const I = ALWAYS_ICONS[i];
              return <li key={a} className="flex items-center gap-2 whitespace-nowrap text-[13px] text-[#475569]"><I size={14} className="shrink-0 text-[#0F3554]" /> {a}</li>;
            })}
          </ul>
          <p className="mt-6 text-center text-[14px] leading-relaxed text-[#64748B]">{d.foot}</p>
        </Fade>
      </div>
    </section>
  );
}
