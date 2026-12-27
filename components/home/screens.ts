import type { TradeId } from "./trades";

const WIDTHS = [[700, 1050, 1400], [180, 270, 360]] as const;

export function screen(id: TradeId, k: 0 | 1, l: "bs" | "en") {
  const base = `/primjeri/${id}-${"dm"[k]}-${id === "rac" && k === 1 ? "bs" : l}`;
  return { src: `${base}.webp`, set: WIDTHS[k].map((w) => `${base}-${w}.avif ${w}w`).join(", ") };
}
