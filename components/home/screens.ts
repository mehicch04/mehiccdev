import type { TradeId } from "./trades";

const WIDTHS = [[557, 1114], [154, 308, 462], [1420]] as const;

export function screen(id: TradeId, k: 0 | 1 | 2, l: "bs" | "en") {
  const base = `/primjeri/${id}-${"dmn"[k]}-${id === "rac" && k === 1 ? "bs" : l}`;
  return { src: `${base}.webp`, set: WIDTHS[k].map((w) => `${base}-${w}.avif ${w}w`).join(", ") };
}
