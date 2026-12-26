import type { StaticImageData } from "next/image";
import sto1 from "./img/r-sto-1000.avif"; import sto2 from "./img/r-sto-1640.avif"; import sto3 from "./img/r-sto.webp";
import sto4 from "./img/r-sto-m.avif"; import sto5 from "./img/r-sto-m.webp";
import ox1 from "./img/r-ox-640.avif"; import ox2 from "./img/r-ox-1000.avif"; import ox3 from "./img/r-ox.webp";
import rb1 from "./img/r-rb-640.avif"; import rb2 from "./img/r-rb-1000.avif"; import rb3 from "./img/r-rb.webp";
import rw1 from "./img/r-rbw-900.avif"; import rw2 from "./img/r-rbw-1700.avif"; import rw3 from "./img/r-rbw.webp";
import ow1 from "./img/r-oxw-700.avif"; import ow2 from "./img/r-oxw-1240.avif"; import ow3 from "./img/r-oxw.webp";
import ne1 from "./img/r-ne-1200.avif"; import ne2 from "./img/r-ne-2000.avif"; import ne3 from "./img/r-ne.webp";
import ne4 from "./img/r-ne-m.avif"; import ne5 from "./img/r-ne-m.webp";
import go1 from "./img/r-go-900.avif"; import go2 from "./img/r-go-1520.avif"; import go3 from "./img/r-go.webp";
import go4 from "./img/r-go-m.avif"; import go5 from "./img/r-go-m.webp";
import ff1 from "./img/r-ff-900.avif"; import ff2 from "./img/r-ff-1520.avif"; import ff3 from "./img/r-ff.webp";
import ff4 from "./img/r-ff-m.avif"; import ff5 from "./img/r-ff-m.webp";
import mx1 from "./img/r-mx-900.avif"; import mx2 from "./img/r-mx-1500.avif"; import mx3 from "./img/r-mx.webp";
import mx4 from "./img/r-mx-m.avif"; import mx5 from "./img/r-mx-m.webp";

export type Room = { w: [StaticImageData, StaticImageData, StaticImageData]; m?: [StaticImageData, StaticImageData] };

export const ROOMS = {
  sto: { w: [sto1, sto2, sto3], m: [sto4, sto5] },
  ox: { w: [ox1, ox2, ox3] },
  rb: { w: [rb1, rb2, rb3] },
  rbw: { w: [rw1, rw2, rw3], m: [rb2, rb3] },
  oxw: { w: [ow1, ow2, ow3] },
  ne: { w: [ne1, ne2, ne3], m: [ne4, ne5] },
  nem: { w: [ne4, ne4, ne5] },
  go: { w: [go1, go2, go3], m: [go4, go5] },
  ff: { w: [ff1, ff2, ff3], m: [ff4, ff5] },
  mx: { w: [mx1, mx2, mx3], m: [mx4, mx5] },
} satisfies Record<string, Room>;
