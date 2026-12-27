import type { Lang } from "@/components/sections/PlanCards";

export const euro = (n: number) => Math.round(n / 1.95583 / 5) * 5;

export const money = (n: number, l: Lang) =>
  l === "bs" ? `${n.toLocaleString("de-DE")} KM` : `€${euro(n).toLocaleString("en-US")}`;

export const halves = (n: number, l: Lang): [string, string] => {
  if (l === "bs") return [`${money(n / 2, l)} na početku,`, `${money(n / 2, l)} po predaji`];
  const all = euro(n);
  const first = Math.ceil(all / 10) * 5;
  return [`€${first.toLocaleString("en-US")} upfront,`, `€${(all - first).toLocaleString("en-US")} on delivery`];
};
