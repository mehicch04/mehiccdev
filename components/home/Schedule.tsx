"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { PLAN, LEAF } from "./plan";

const T = {
  bs: {
    h: "Svake sedmice znate šta se\u00a0radi.",
    p: "Nakon besplatnog razgovora dobijete cijenu, rok i ovakav plan. Krećemo tek kad se složite.",
    n: ["Ovo je primjer za paket Sajt Plus. Rok za svaki paket piše u ", "cjenovniku", "."],
    alt: "Plan rada za sajt. Prva sedmica: razgovor, ponuda i plan. Druga sedmica: skica i dizajn. Treća sedmica: izrada sajta. Četvrta sedmica: izrada, testiranje i sajt live.",
  },
  en: {
    h: "Every week you know what is being done.",
    p: "After a free call you get a price, a deadline and a plan like this. We start only once you agree.",
    n: ["This is an example for the Website Plus package. The timeline for every package is in the ", "price list", "."],
    alt: "Work plan for a website. Week one: call, offer and plan. Week two: sketch and design. Week three: website build. Week four: build, testing and the site goes live.",
  },
};

const set = (a: { src: string; width: number }[]) => a.map((x) => `${x.src} ${x.width}w`).join(", ");
const SIZES = "(max-width: 699px) 100vw, (max-width: 999px) 298vw, max(100vw, min(193.4vw, 2536px))";

export function Schedule() {
  const { lang } = useLanguage();
  const l = lang === "en" ? "en" : "bs";
  const d = T[l];
  const i = PLAN[l];
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "120px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="proces" className="strip wp" aria-labelledby="wp-h" ref={root} data-live={live || undefined}>
      <div className="wrap wp-t">
        <h2 id="wp-h" className="big">{d.h}</h2>
        <p>{d.p}</p>
        <p className="wp-n">{d.n[0]}<Link href="/cjenovnik">{d.n[1]}</Link>{d.n[2]}</p>
      </div>
      <div className="wp-pic">
        <picture>
          <source media="(max-width: 699px)" type="image/avif" srcSet={set(i.m)} sizes="100vw" width={390} height={574} />
          <source media="(max-width: 699px)" srcSet={i.mw.src} width={390} height={574} />
          <source type="image/avif" srcSet={set(i.d)} sizes={SIZES} />
          <img src={i.dw.src} width={2536} height={800} alt={d.alt} loading="lazy" decoding="async" draggable={false} />
        </picture>
        <picture className="wp-leaf" aria-hidden="true">
          <source media="(max-width: 699px)" srcSet={LEAF.m.src} width={640} height={942} />
          <img src={LEAF.d.src} width={1500} height={473} alt="" loading="lazy" decoding="async" draggable={false} />
        </picture>
      </div>
    </section>
  );
}
