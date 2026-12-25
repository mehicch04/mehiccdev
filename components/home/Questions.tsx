"use client";

import { useLanguage } from "@/components/ui/LanguageProvider";
import { waLink } from "@/lib/contact";

const T = {
  bs: {
    h: "Pitanja prije poziva.",
    wa: "Pitajte nas na WhatsAppu",
    items: [
      { q: "Da li plaćam mjesečnu pretplatu?", a: "Ne. Aplikaciju plaćate jednom i ona je vaša. Održavanje je po želji: 100 KM mjesečno za 3 sata rada i prioritetnu podršku, ili 50 KM po satu, samo kad vam zatreba. Hosting plaćate direktno Vercelu, oko 40 KM mjesečno." },
      { q: "Mogu li sam mijenjati tekst, slike i cijene?", a: "Da. Dobijete jednostavan panel i uputstvo, pa za uobičajene izmjene ne trebate programera." },
      { q: "Koliko traje izrada?", a: "Zavisi od obima posla, od sedam dana za jednostavnu stranicu do osam sedmica za veću aplikaciju. Rok dobijete u ponudi nakon konsultacije." },
      { q: "Radite li i marketing?", a: "Da. Nedim vodi društvene mreže i reklame, a paketi kreću od 60 KM mjesečno, bez ugovorne obaveze. Uz svaku aplikaciju prvi mjesec marketinga je besplatan." },
      { q: "Radite li samo za firme iz Mostara?", a: "Ne. Radimo za klijente iz cijele BiH i regiona, a sve se može dogovoriti online." },
    ],
  },
  en: {
    h: "Questions before the call.",
    wa: "Ask us on WhatsApp",
    items: [
      { q: "Do I pay a monthly subscription?", a: "No. You pay for the app once and it's yours. Maintenance is optional: €50 a month for 3 hours of work and priority support, or €25 an hour, only when you need it. Hosting is paid directly to Vercel, about €20 a month." },
      { q: "Can I change text, photos and prices myself?", a: "Yes. You get a simple panel and a guide, so everyday changes don't need a developer." },
      { q: "How long does it take?", a: "It depends on the scope, from seven days for a simple page to eight weeks for a larger app. You get the deadline in the offer after the consultation." },
      { q: "Do you do marketing too?", a: "Yes. Nedim runs social media and ads, and packages start at €30 a month with no contract commitment. With every app, the first month of marketing is free." },
      { q: "Do you only work with companies from Mostar?", a: "No. We work with clients from all over Bosnia and Herzegovina and the region, and everything can be arranged online." },
    ],
  },
};

export function Questions() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  const wa = waLink(lang);
  return (
    <section id="cesta-pitanja" className="strip qs" aria-labelledby="qs-h">
      <div className="wrap qs-in">
        <div>
          <h2 id="qs-h" className="big">{d.h}</h2>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="hm-link">{d.wa}</a>}
        </div>
        <div>
          {d.items.map((x) => (
            <details key={x.q} name="pitanja">
              <summary>{x.q}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10H18" /><path d="M10 2V18" /></svg></summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
