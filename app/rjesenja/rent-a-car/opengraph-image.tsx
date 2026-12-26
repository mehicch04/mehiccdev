import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "Rezervacijski sistem za rent a car firme, mehiccdev";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ h: "Rezervacije stižu i dok spavate.", sub: "Sajt i panel za rent a car firme. Paketi od 1.290 KM, plaćate jednom.", phone: "phone-rent.jpg" });
}
