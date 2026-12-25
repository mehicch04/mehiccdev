"use client";

import Image from "next/image";
import { useLanguage } from "@/components/ui/LanguageProvider";

const T = {
  bs: {
    h: "Radite direktno s nama.",
    p: "Bakir pravi vaš sajt ili aplikaciju, a Nedim se brine da vas kupci pronađu. Od prvog poziva do podrške razgovarate samo s nama dvojicom.",
    x: "Bakir je dvije godine testirao i razvijao web prodavnice za američku agenciju Conspire, a radio je i za Mozmene iz\u00a0Japana. Zato i vaš projekat detaljno testiramo prije nego što ga predamo.",
    more: "Više o nama", li: "LinkedIn profil",
    who: [
      { n: "Bakir Mehić", r: "Dizajn, razvoj i testiranje", src: "/team/bakir.jpg", to: "https://www.linkedin.com/in/bakir-mehic-qa-engineer/" },
      { n: "Nedim Kupusija", r: "Marketing, mreže i oglasi", src: "/team/nedim.jpg", to: "https://www.linkedin.com/in/nedim-kupusija-4632a533b/" },
    ],
  },
  en: {
    h: "You work directly with us.",
    p: "Bakir builds your website or app, and Nedim makes sure customers find you. From the first call to support, you only talk to the two of us.",
    x: "Bakir spent two years testing and developing web shops for the US agency Conspire, and he has also worked for Mozmene from Japan. That is why we test your project thoroughly before we hand it over.",
    more: "More about us", li: "LinkedIn profile",
    who: [
      { n: "Bakir Mehić", r: "Design, development and testing", src: "/team/bakir.jpg", to: "https://www.linkedin.com/in/bakir-mehic-qa-engineer/" },
      { n: "Nedim Kupusija", r: "Marketing, social media and ads", src: "/team/nedim.jpg", to: "https://www.linkedin.com/in/nedim-kupusija-4632a533b/" },
    ],
  },
};

export function People() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  return (
    <section id="tim" className="strip pp" aria-labelledby="pp-h">
      <div className="wrap pp-in">
        <div className="pp-txt">
          <h2 id="pp-h" className="big">{d.h}</h2>
          <p className="pp-lead">{d.p}</p>
          <p>{d.x}</p>
          <a href="/o-nama" className="hm-link">{d.more}</a>
        </div>
        <div className="pp-pics">
          {d.who.map((m) => (
            <a key={m.n} href={m.to} target="_blank" rel="noopener noreferrer" aria-label={`${m.n}, ${m.r}. ${d.li}`}>
              <span className="pp-ph">
                <Image src={m.src} alt="" fill sizes="(max-width: 700px) 45vw, 330px" quality={85} />
                <span className="pp-li" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M5.2 8.9H2V22h3.2V8.9ZM3.6 2.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22 14.5c0-3.7-2-5.9-4.9-5.9-1.9 0-3.1.9-3.8 2V8.9h-3.1V22h3.2v-7c0-1.9.9-3.3 2.7-3.3 1.7 0 2.7 1.2 2.7 3.3v7H22v-7.5Z" /></svg>
                  <span><span>{d.li}</span></span>
                </span>
              </span>
              <span className="pp-cap"><b>{m.n}</b>{m.r}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
