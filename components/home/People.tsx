"use client";

import Image from "next/image";
import { useLanguage } from "@/components/ui/LanguageProvider";

const T = {
  bs: {
    h: "Nas dvojica radimo sve sami.",
    p: "Jedan gradi, drugi dovodi kupce. Razgovarate direktno s ljudima koji rade posao, bez posrednika.",
    x: "Prije mehiccdev-a Bakir je dvije godine radio za američku agenciju Conspire, a zatim testirao za Mozmene iz Yokohame. Taj način rada sada koristimo kod kuće, po domaćim cijenama.",
    more: "Više o nama",
    who: [
      { n: "Bakir Mehić", r: "Razvoj, dizajn i testiranje", src: "/team/bakir.jpg" },
      { n: "Nedim Kupusija", r: "Marketing, mreže i oglasi", src: "/team/nedim.jpg" },
    ],
  },
  en: {
    h: "The two of us do all the work.",
    p: "One builds, the other brings in customers. You talk directly to the people doing the work, with no middlemen.",
    x: "Before mehiccdev, Bakir worked for the US agency Conspire for two years, then did testing for Mozmene from Yokohama. We now use that way of working at home, at local prices.",
    more: "More about us",
    who: [
      { n: "Bakir Mehić", r: "Development, design and testing", src: "/team/bakir.jpg" },
      { n: "Nedim Kupusija", r: "Marketing, social media and ads", src: "/team/nedim.jpg" },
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
            <figure key={m.n}>
              <span><Image src={m.src} alt={m.n} fill sizes="(max-width: 700px) 45vw, 330px" quality={85} /></span>
              <figcaption><b>{m.n}</b>{m.r}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
