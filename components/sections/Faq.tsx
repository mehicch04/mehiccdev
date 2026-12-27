"use client";

import { useLanguage } from "@/components/ui/LanguageProvider";
import { QA } from "@/components/ui/QA";
import { waLink } from "@/lib/contact";

const T = {
  bs: {
    h: "Česta pitanja",
    sub: "Ako ovdje ne nađete odgovor, pišite nam. Javimo se u roku od 24 sata.",
    wa: "Pišite na WhatsApp", mail: "Pošaljite poruku",
    items: [
      { q: "Koliko košta sajt ili aplikacija?", a: "Sajtovi kreću od 490 KM, a web aplikacije od 990 KM (oko 505 €). Plaćate jednom: pola na početku, pola po predaji. Tačnu cijenu dobijete poslije besplatnog poziva, kad znamo šta vam treba." },
      { q: "Da li plaćam mjesečnu pretplatu?", a: "Ne. Aplikaciju platite jednom i vaša je. Održavanje uzimate samo ako želite: 100 KM mjesečno za 3 sata rada i prednost kad nešto zapne, ili 50 KM po satu kad vam zatreba. Hosting plaćate direktno Vercelu, oko 40 KM mjesečno." },
      { q: "Koliko traje izrada?", a: "Zavisi od obima posla. Rok piše u ponudi, a dok radimo u svakom trenutku možete vidjeti dokle smo stigli." },
      { q: "Mogu li sam mijenjati tekst, slike i cijene?", a: "Možete. Dobijete jednostavan panel i uputstvo, pa vam za uobičajene izmjene ne treba programer." },
      { q: "Radite li i marketing?", a: "Radimo. Nedim vodi društvene mreže i oglase. Paketi kreću od 60 KM mjesečno i nema ugovorne obaveze. Uz svaku aplikaciju prvi mjesec marketinga je besplatan." },
      { q: "Radite li samo za firme iz Mostara?", a: "Ne. Radimo za firme iz cijele BiH i regiona, a sve se može dogovoriti online." },
    ],
  },
  en: {
    h: "Common questions",
    sub: "If you don't find your answer here, write to us. We get back within 24 hours.",
    wa: "Message us on WhatsApp", mail: "Send a message",
    items: [
      { q: "How much does a website or app cost?", a: "Websites start at €250 and web apps at €505 (about 990 KM). You pay once: half upfront, half on delivery. You get the exact price after a free call, once we know what you need." },
      { q: "Do I pay a monthly subscription?", a: "No. You pay for the app once and it is yours. You take maintenance only if you want it: €50 a month for 3 hours of work and priority when something goes wrong, or €25 an hour when you need it. Hosting is paid directly to Vercel, about €20 a month." },
      { q: "How long does it take?", a: "It depends on the scope. The deadline is in the offer, and while we work you can see how far we are at any time." },
      { q: "Can I change text, photos and prices myself?", a: "Yes. You get a simple panel and a guide, so everyday changes don't need a developer." },
      { q: "Do you do marketing too?", a: "Yes. Nedim runs social media and ads. Packages start at €30 a month with no contract commitment. With every app, the first month of marketing is free." },
      { q: "Do you only work with companies from Mostar?", a: "No. We work with companies from all over Bosnia and Herzegovina and the region, and everything can be arranged online." },
    ],
  },
};

export function Faq() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  const wa = waLink(lang);
  return (
    <section id="cesta-pitanja" className="scroll-mt-16">
      <div className="wrap">
        <QA h={d.h} sub={d.sub} items={d.items}>
          <p className="qa-a">
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="hm-link">{d.wa}</a>}
            <a href="/kontakt#kontakt" className="hm-link">{d.mail}</a>
          </p>
        </QA>
      </div>
    </section>
  );
}
