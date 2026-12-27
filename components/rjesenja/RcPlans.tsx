"use client";

import { useLanguage } from "@/components/ui/LanguageProvider";
import { useKampanja } from "@/components/kampanja/Provider";
import { PlanCard, SaleNote, UI, plansFor, type Lang } from "@/components/sections/PlanCards";

export function RcPlans() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = UI[l];
  const k = useKampanja();

  return (
    <>
      {k?.prices.rc && <SaleNote k={k} lang={l} />}
      <div className="pls">
        {plansFor("rc", l, k).map((p, i) => <PlanCard key={p.name} p={p} i={i} lang={l} href="#upit" />)}
      </div>
      <ul className="inc">{d.always.map((a) => <li key={a}>{a}</li>)}</ul>
    </>
  );
}
