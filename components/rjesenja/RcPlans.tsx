"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Fade } from "@/components/ui/kit";
import { ALWAYS_ICONS, PROMO_END, PlanCard, UI, plansFor, type Lang } from "@/components/sections/PlanCards";

const CUSTOM: Record<Lang, string> = {
  bs: "Cijene su jednokratne, a održavanje nije obavezno. Radnike, lokacije i jezike prilagođavamo u razgovoru.",
  en: "Prices are one time and maintenance is optional. Staff, locations and languages are tailored on a call.",
};

export function RcPlans() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = UI[l];
  const [promo, setPromo] = useState(true);
  useEffect(() => { setPromo(Date.now() < PROMO_END); }, []);
  const plans = plansFor("rc", l);

  return (
    <div>
      {promo && (
        <Fade className="flex justify-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-[13px] font-medium text-[#0F172A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" /> {d.promo}
          </p>
        </Fade>
      )}
      <div className="mx-auto mt-8 grid max-w-lg items-stretch gap-4 lg:max-w-5xl lg:grid-cols-3 lg:gap-5">
        {plans.map((p, i) => <PlanCard key={p.name} p={p} i={i} lang={l} promo={promo} href="#upit" />)}
      </div>
      <Fade className="mx-auto mt-12 max-w-4xl">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3">
          {d.always.map((a, i) => {
            const I = ALWAYS_ICONS[i];
            return <li key={a} className="flex items-center gap-2 whitespace-nowrap text-[13px] text-[#475569]"><I size={14} className="shrink-0 text-[#0F3554]" /> {a}</li>;
          })}
        </ul>
        <p className="mt-6 text-center text-[14px] leading-relaxed text-[#64748B]">{CUSTOM[l]}</p>
      </Fade>
    </div>
  );
}
