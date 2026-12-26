import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "Fast & Furious Rent a Car, projekat studija mehiccdev";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ h: "Fast & Furious Rent a Car", sub: "Sajt na tri jezika i kalendar cijele flote za 35 automobila.", phone: "phone-ff.jpg" });
}
