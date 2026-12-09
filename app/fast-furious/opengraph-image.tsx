import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "Fast & Furious Rent a Car · case study · mehiccdev";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Case study · Rent a car",
    h1: "Fast & Furious",
    h2: "sistem za lidera",
    sub: "Rent a car kod aerodroma Banja Luka: 35 automobila i ocjena 5,0 na 325 Google recenzija.",
    chips: ["Kalendar flote", "Admin panel", "BS, EN i DE"],
    phone: "phone-ff.jpg",
  });
}
