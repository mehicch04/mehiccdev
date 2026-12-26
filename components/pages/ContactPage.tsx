"use client";

import { useLanguage } from "@/components/ui/LanguageProvider";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { PHONE_DIAL, PHONE_DISPLAY, waLink } from "@/lib/contact";

const T = {
  bs: {
    h: "Pišite nam ili nazovite.",
    sub: "Odgovaramo u roku od 24 sata, najčešće istog dana.",
    wa: "WhatsApp", waD: "Za brza pitanja i slike",
    call: "Telefon", callD: "Ako vam je lakše razgovarati",
    mail: "Email", mailD: "Za ponude i dokumente",
    book: "Zakažite poziv", bookV: "30 minuta, besplatno", bookD: "Pon, sri, pet i sub, od 11 do 15 h",
  },
  en: {
    h: "Write to us or call.",
    sub: "We reply within 24 hours, usually the same day.",
    wa: "WhatsApp", waD: "For quick questions and photos",
    call: "Phone", callD: "If you would rather talk",
    mail: "Email", mailD: "For offers and documents",
    book: "Book a call", bookV: "30 minutes, free", bookD: "Mon, Wed, Fri and Sat, 11 am to 3 pm",
  },
};

export function ContactPage() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  const ways = [
    { t: d.wa, v: PHONE_DISPLAY, d: d.waD, href: waLink(lang) ?? "#kontakt", ext: true },
    { t: d.call, v: PHONE_DISPLAY, d: d.callD, href: `tel:${PHONE_DIAL}` },
    { t: d.mail, v: "bakir.mehic@mehiccdev.com", d: d.mailD, href: "mailto:bakir.mehic@mehiccdev.com" },
    { t: d.book, v: d.bookV, d: d.bookD, href: "/zakazi" },
  ];
  return (
    <main>
      <section className="ph">
        <div className="wrap">
          <h1>{d.h}</h1>
          <p className="lead">{d.sub}</p>
          <ul className="ways">
            {ways.map((w) => (
              <li key={w.t}>
                <a href={w.href} {...(w.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <b>{w.t}</b><span>{w.v}</span><small>{w.d}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Contact />
      <Faq />
    </main>
  );
}
