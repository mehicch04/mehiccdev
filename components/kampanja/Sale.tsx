"use client";

import { money } from "@/components/home/money";
import { plansFor, saving } from "@/components/sections/PlanCards";
import { KINDS, dayLabel, leftLabel, type Active, type Kind, type Lang } from "@/lib/kampanja";

const NAMES: Record<Lang, Record<Kind, string>> = {
  bs: { web: "Sajt", app: "Business aplikacija", rc: "Rent a car Pro" },
  en: { web: "Website", app: "Business app", rc: "Car rental Pro" },
};

export function Sale({ k, l }: { k: Active; l: Lang }) {
  const list = KINDS.filter((x) => k.prices[x]);
  const most = list.map((x) => plansFor(x, l, k)[1]).sort((a, b) => (b.old ?? 0) - b.price - ((a.old ?? 0) - a.price))[0];
  const upTo = most && saving(most, l).replace(/^(Ušteda|Save) /, list.length > 1 ? "$1 do " : "$1 ").replace("Save do", "Save up to");
  return (
    <aside className="sale" aria-label={k.title[l]}>
      <div className="wrap" data-n={list.length} data-row={k.title[l].length <= 20 ? "" : undefined}>
        <p className="sale-h">
          <b>{k.title[l]}</b>
          <em>{upTo}</em>
          <span>{l === "bs" ? "do" : "until"} {dayLabel(k.to, l)}<i>, {leftLabel(k.days, l)}</i></span>
        </p>
        <ul>
          {list.map((x) => {
            const p = plansFor(x, l, k)[1];
            return (
              <li key={x}>
                <a href="#cjenovnik" onClick={() => window.dispatchEvent(new CustomEvent("mdv:ponuda", { detail: x }))}>
                  <span className="n">{NAMES[l][x]}</span>
                  <em>{saving(p, l)}</em>
                  <b>{money(p.price, l)}</b>
                  <s>{money(p.old ?? p.price, l)}</s>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
