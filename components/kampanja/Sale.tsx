"use client";

import type { CSSProperties } from "react";
import { money } from "@/components/home/money";
import { plansFor } from "@/components/sections/PlanCards";
import { KINDS, dayLabel, type Active, type Kind, type Lang } from "@/lib/kampanja";
import bulb from "./sijalica.webp";
import peg from "./stipaljka.webp";
import paper from "./papir.webp";

const NAMES: Record<Lang, Record<Kind, [string, string]>> = {
  bs: { web: ["Sajt", "Sajt"], app: ["Business aplikacija", "Aplikacija"], rc: ["Rent a car Pro", "Rent a car"] },
  en: { web: ["Website", "Website"], app: ["Business app", "App"], rc: ["Car rental Pro", "Car rental"] },
};
const TILT = [[0.5], [-0.8, 0.7], [-1, 0.4, 0.9]];
const HALF = [142, 208, 332];
const STEP = 124;
const rise = (x: number) => (34 * x * x) / 693889;

const Bulb = ({ x }: { x: number }) => (
  <img className="sale-b" src={bulb.src} width={14} height={31} alt="" draggable={false} style={{ left: `calc(50% + ${x}px)`, bottom: `calc(100% + ${rise(x).toFixed(1)}px)` }} />
);

export function Sale({ k, l }: { k: Active; l: Lang }) {
  const list = KINDS.filter((x) => k.prices[x]);
  const n = list.length - 1;
  const outer = Array.from({ length: 8 }, (_, i) => HALF[n] + i * STEP);
  return (
    <aside className="sale" aria-label={k.title[l]}>
      <div className="sale-r">
        <div className="sale-c" aria-hidden="true">
          <svg width="3000" height="112" viewBox="-1500 -111 3000 112"><path d="M-1500 -110.2Q0 110.2 1500 -110.2" /></svg>
          {outer.flatMap((x) => [<Bulb key={-x} x={-x} />, <Bulb key={x} x={x} />])}
        </div>
        <ul style={{ "--papir": `url(${paper.src})` } as CSSProperties}>
          {list.map((x, i) => {
            const p = plansFor(x, l, k)[1];
            return (
              <li key={x} style={{ "--t": `${TILT[n][i]}deg`, "--d": `${-1.7 * i}s` } as CSSProperties}>
                {i > 0 && <img className="sale-b" src={bulb.src} width={14} height={31} alt="" draggable={false} />}
                <a href="#cjenovnik" onClick={() => window.dispatchEvent(new CustomEvent("mdv:ponuda", { detail: x }))}>
                  <img src={peg.src} width={8} height={20} alt="" draggable={false} />
                  <img src={peg.src} width={8} height={20} alt="" draggable={false} />
                  <span><i>{NAMES[l][x][0]}</i><i>{NAMES[l][x][1]}</i></span>
                  <b>{money(p.price, l)}</b>
                  <s>{money(p.old ?? p.price, l).replace(/\s?KM$/, "")}</s>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="sale-t"><b>{k.title[l]}</b> <span>{l === "bs" ? "do" : "until"} {dayLabel(k.to, l)}</span></p>
    </aside>
  );
}
