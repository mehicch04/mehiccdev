"use client";

import { useLanguage } from "@/components/ui/LanguageProvider";
import { waLink } from "@/lib/contact";
import { Mark } from "./Mark";
import p1 from "./img/olovka-480.avif";
import p2 from "./img/olovka-760.avif";
import p3 from "./img/olovka-1140.avif";
import p4 from "./img/olovka-1670.avif";
import pw from "./img/olovka.webp";

const T = {
  bs: {
    h: "Pitanja prije poziva.",
    more: "Imate drugo pitanje?", wa: ["Pišite nam", "na WhatsApp"], when: "Javimo se u roku od 24 sata.",
    items: [
      { q: "Koliko traje izrada?", a: "7 dana do 8 sedmica.", p: "Zavisi od obima posla. Tačan rok dobijete u ponudi, nakon razgovora." },
      { q: "Kako se plaća?", a: "Pola sad, pola na kraju.", p: "50% na početku i 50% po predaji. Cijenu znate prije nego što krenemo." },
      { q: "Da li plaćam mjesečnu pretplatu?", a: "Ne.", p: "Plaćate jednom i sve je vaše. Održavanje je po želji, a hosting plaćate direktno Vercelu, oko\u00a040\u00a0KM mjesečno." },
      { q: "Mogu li sam mijenjati tekst, slike i cijene?", a: "Da.", p: "Dobijete jednostavan panel i uputstvo, pa za uobičajene izmjene ne trebate programera." },
      { q: "Radite li samo za firme iz Mostara?", a: "Ne.", p: "Radimo za klijente iz cijele BiH i regiona. Sve se može dogovoriti online." },
    ],
  },
  en: {
    h: "Questions before the call.",
    more: "Have another question?", wa: ["Message us", "on WhatsApp"], when: "We reply within 24 hours.",
    items: [
      { q: "How long does it take?", a: "7 days to 8 weeks.", p: "It depends on the scope. You get the exact deadline in the offer, after the call." },
      { q: "How do I pay?", a: "Half now, half at the end.", p: "50% upfront and 50% on delivery. You know the price before we start." },
      { q: "Do I pay a monthly subscription?", a: "No.", p: "You pay once and everything is yours. Maintenance is optional, and hosting is paid directly to Vercel, about €20 a month." },
      { q: "Can I change text, photos and prices myself?", a: "Yes.", p: "You get a simple panel and a guide, so everyday changes don't need a developer." },
      { q: "Do you only work with companies from Mostar?", a: "No.", p: "We work with clients from all over Bosnia and Herzegovina and the region. Everything can be arranged online." },
    ],
  },
};

const SET = [p1, p2, p3, p4].map((x) => `${x.src} ${x.width}w`).join(", ");

export function Questions() {
  const { lang } = useLanguage();
  const l = lang === "en" ? "en" : "bs";
  const d = T[l];
  return (
    <section id="cesta-pitanja" className="strip pt" aria-labelledby="pt-h">
      <div className="wrap">
        <h2 id="pt-h" className="big">{d.h}</h2>
        <dl className="pt-list">
          {d.items.map((x, i) => (
            <div key={i}>
              <dt>{x.q}</dt>{" "}
              <dd className="pt-a" data-k={i < 2 ? "line" : "ring"}>{x.a}<Mark key={l} kind={i < 2 ? "line" : "ring"} seed={i + 1} /></dd>
              <dd className="pt-p">{x.p}</dd>
            </div>
          ))}
        </dl>
        <div className="pt-more">
          <p className="pt-q">{d.more}</p>
          <div className="pt-l">
            <a href={waLink(l) ?? "#zakazi"} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" /><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.21-8.24 8.21z" /></svg>
              <span>{d.wa[0]}</span>{" "}
              <span>{d.wa[1]}</span>
            </a>
            <Mark key={l} kind="line" seed={7} />
            <picture>
              <source type="image/avif" srcSet={SET} sizes="(max-width: 599px) 400px, (max-width: 1399px) 46vw, 635px" />
              <img src={pw.src} width={1670} height={907} alt="" loading="lazy" decoding="async" draggable={false} />
            </picture>
          </div>
          <p className="pt-w">{d.when}</p>
        </div>
      </div>
    </section>
  );
}
