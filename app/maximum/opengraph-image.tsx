import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "Maximum Rent a Car, projekat studija mehiccdev";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ h: "Maximum Rent a Car", sub: "Stari sajt se na telefonu otvarao 21,6 sekundi, novi se otvara za 3,2.", phone: "phone-maximum.jpg" });
}
