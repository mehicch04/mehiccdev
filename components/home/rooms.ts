import type { StaticImageData } from "next/image";
import sto1 from "./img/r-lap-1200.avif"; import sto2 from "./img/r-lap-2400.avif"; import sto3 from "./img/r-lap.webp";
import sto4 from "./img/r-lap-m.avif"; import sto5 from "./img/r-lap-m.webp";
import mx1 from "./img/r-mx-900.avif"; import mx2 from "./img/r-mx-1500.avif"; import mx3 from "./img/r-mx.webp";
import mx4 from "./img/r-mx-m.avif"; import mx5 from "./img/r-mx-m.webp";
import ox1 from "./img/r-ox-442.avif"; import ox2 from "./img/r-ox-664.avif"; import ox3 from "./img/r-ox-1000.avif"; import ox0 from "./img/r-ox.webp";
import rb1 from "./img/r-rb-442.avif"; import rb2 from "./img/r-rb-664.avif"; import rb3 from "./img/r-rb-1000.avif"; import rb0 from "./img/r-rb.webp";
import oq1 from "./img/r-oxq-688.avif"; import oq2 from "./img/r-oxq-1032.avif"; import oq3 from "./img/r-oxq-1400.avif"; import oq0 from "./img/r-oxq.webp";
import rq1 from "./img/r-rbq-1440.avif"; import rq2 from "./img/r-rbq-1660.avif"; import rq3 from "./img/r-rbq-1920.avif"; import rq4 from "./img/r-rbq-2560.avif"; import rq0 from "./img/r-rbq.webp";
import ne1 from "./img/r-nk-1440.avif"; import ne2 from "./img/r-nk-1660.avif"; import ne3 from "./img/r-nk-1920.avif"; import ne4 from "./img/r-nk-2560.avif"; import ne0 from "./img/r-nk.webp";
import go1 from "./img/r-go-744.avif"; import go2 from "./img/r-go-1116.avif"; import go3 from "./img/r-go-1488.avif"; import go0 from "./img/r-go.webp";
import gp1 from "./img/r-gop-1200.avif"; import gp2 from "./img/r-gop-1800.avif"; import gp3 from "./img/r-gop-2400.avif"; import gp0 from "./img/r-gop.webp";
import ff1 from "./img/r-ff-744.avif"; import ff2 from "./img/r-ff-1116.avif"; import ff3 from "./img/r-ff-1488.avif"; import ff0 from "./img/r-ff.webp";
import fp1 from "./img/r-ffp-1200.avif"; import fp2 from "./img/r-ffp-1800.avif"; import fp3 from "./img/r-ffp-2400.avif"; import fp0 from "./img/r-ffp.webp";
import mp1 from "./img/r-mxp-688.avif"; import mp2 from "./img/r-mxp-1032.avif"; import mp3 from "./img/r-mxp-1400.avif"; import mp0 from "./img/r-mxp.webp";
import nem from "./img/r-nk-m.avif"; import nen from "./img/r-nk-m.webp";
import gom from "./img/r-go-m.avif"; import gon from "./img/r-go-m.webp";
import ffm from "./img/r-ff-m.avif"; import ffn from "./img/r-ff-m.webp";
import mpm from "./img/r-mxp-m.avif"; import mpn from "./img/r-mxp-m.webp";

export type Room = { w: StaticImageData[]; m?: [StaticImageData, StaticImageData] };

export const ROOMS = {
  st2: { w: [sto1, sto2, sto3], m: [sto4, sto5] },
  ox: { w: [ox1, ox2, ox3, ox0] },
  rb: { w: [rb1, rb2, rb3, rb0] },
  go: { w: [go1, go2, go3, go0], m: [gom, gon] },
  ff: { w: [ff1, ff2, ff3, ff0], m: [ffm, ffn] },
  mx: { w: [mx1, mx2, mx3], m: [mx4, mx5] },
  oxp: { w: [oq1, oq2, oq3, oq0] },
  rbp: { w: [rq1, rq2, rq3, rq4, rq0], m: [rb3, rb0] },
  gop: { w: [gp1, gp2, gp3, gp0], m: [gom, gon] },
  ffp: { w: [fp1, fp2, fp3, fp0], m: [ffm, ffn] },
  mxp: { w: [mp1, mp2, mp3, mp0], m: [mpm, mpn] },
  ne: { w: [ne1, ne2, ne3, ne4, ne0], m: [nem, nen] },
  nem: { w: [nem, nen] },
} satisfies Record<string, Room>;
