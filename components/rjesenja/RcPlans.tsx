"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { PROMO_END, PlanCard, UI, plansFor, type Lang } from "@/components/sections/PlanCards";

export function RcPlans() {
  const { lang } = useLanguage();
  const l: Lang = lang === "en" ? "en" : "bs";
  const d = UI[l];
  const [promo, setPromo] = useState(true);
  useEffect(() => { setPromo(Date.now() < PROMO_END); }, []);

  return (
    <>
      {promo && <p className="promo">{d.promo}</p>}
      <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
        {plansFor("rc", l).map((p, i) => <PlanCard key={p.name} p={p} i={i} lang={l} promo={promo} href="#upit" />)}
      </div>
      <ul className="inc">{d.always.map((a) => <li key={a}>{a}</li>)}</ul>
    </>
  );
}
