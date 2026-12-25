import type { Lang } from "@/components/sections/PlanCards";

export const money = (n: number, l: Lang) =>
  l === "bs" ? `${n.toLocaleString("de-DE")} KM` : `€${(Math.round(n / 1.95583 / 5) * 5).toLocaleString("en-US")}`;
