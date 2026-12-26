"use client";

import { useLanguage } from "@/components/ui/LanguageProvider";
import { Btn } from "@/components/home/Btn";

const T = {
  bs: { h: "Ove stranice nema.", p: "Adresa je možda pogrešno upisana ili je stranica premještena. Odavde možete dalje:", home: "Početna stranica", l: [["Radovi", "/portfolio"], ["Cjenovnik", "/cjenovnik"], ["Rent a car sistem", "/rjesenja/rent-a-car"], ["Kontakt", "/kontakt"]] },
  en: { h: "This page doesn't exist.", p: "The address may be mistyped or the page has moved. You can go on from here:", home: "Home page", l: [["Our work", "/portfolio"], ["Pricing", "/cjenovnik"], ["Car rental system", "/rjesenja/rent-a-car"], ["Contact", "/kontakt"]] },
};

export function NotFoundPage() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  return (
    <main className="nf">
      <section className="ph">
        <div className="wrap">
          <h1>{d.h}</h1>
          <p className="lead">{d.p}</p>
          <div className="ph-act"><Btn href="/">{d.home}</Btn></div>
          <p className="qa-a">{d.l.map(([t, h]) => <a key={h} href={h} className="hm-link">{t}</a>)}</p>
        </div>
      </section>
    </main>
  );
}
