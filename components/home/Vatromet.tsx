"use client";

import { useEffect, useRef } from "react";
import mask from "./img/nebo-maska.webp";
import v1 from "./img/sjaj-1.webp";
import v2 from "./img/sjaj-2.webp";
import v3 from "./img/sjaj-3.webp";

const W = 1914;
const H = 1053;
const LIGHTS = [v1, v2, v3];

type Kind = { head: string; tail: string; n: number; trail: number; life: number; drag: number; drop: number };
const KINDS: Kind[] = [
  { head: "255,226,170", tail: "242,166,78", n: 132, trail: 0.68, life: 3.1, drag: 1.75, drop: 34 },
  { head: "255,150,128", tail: "226,48,44", n: 104, trail: 0.3, life: 2.4, drag: 2.1, drop: 26 },
  { head: "255,250,238", tail: "186,202,240", n: 92, trail: 0.24, life: 2.2, drag: 2.2, drop: 24 },
];
type Spot = [x: number, y: number, r: number, kind: number];
const WIDE: Spot[] = [[156, 496, 156, 0], [1716, 452, 158, 1], [1558, 668, 72, 2]];
const TALL: Spot[] = [[676, 300, 116, 0], [1246, 560, 112, 1], [957, 150, 52, 2]];

type Star = { x: number; y: number; k: number; g: number };
type Burst = { x: number; y: number; r: number; kind: number; at: number; stars: Star[]; seed: number };

function rnd(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function make(spot: Spot, at: number, seed: number): Burst {
  const q = rnd(seed);
  const K = KINDS[spot[3]];
  const turn = q() * 6.283;
  const stars = Array.from({ length: K.n }, (_, i) => {
    const z = 1 - (2 * (i + 0.5)) / K.n;
    const a = i * 2.39996 + turn + (q() - 0.5) * 0.22;
    const s = Math.sqrt(1 - z * z);
    const v = 0.93 + q() * 0.12;
    return { x: s * Math.cos(a) * v, y: z * v, k: 0.84 + q() * 0.32, g: i % 3 };
  });
  return { x: spot[0] + (q() - 0.5) * 56, y: spot[1] + (q() - 0.5) * 36, r: spot[2] * (0.93 + q() * 0.14), kind: spot[3], at, stars, seed };
}

const RISE = 1.05;
const TAIL = 7;

function draw(c: CanvasRenderingContext2D, b: Burst, t: number, power: number) {
  const K = KINDS[b.kind];
  if (t < RISE) {
    const p = t / RISE;
    const y = (u: number) => b.y + (H - 40 - b.y) * Math.pow(1 - Math.max(0, u), 1.9);
    for (let i = 0; i < 9; i++) {
      const u = p - i * 0.02;
      if (u <= 0.02) break;
      c.strokeStyle = `rgba(255,214,150,${0.5 * power * (1 - i / 9) * (1 - p * 0.35)})`;
      c.lineWidth = 1.7 - i * 0.13;
      c.beginPath();
      c.moveTo(b.x + Math.sin(u * 9 + b.seed) * 1.6, y(u));
      c.lineTo(b.x + Math.sin((u - 0.02) * 9 + b.seed) * 1.6, y(u - 0.02));
      c.stroke();
    }
    return 0;
  }
  const s = t - RISE;
  if (s > K.life * 1.2) return -1;
  const at = (u: number, v: number) => {
    const w = Math.max(0, u);
    const e = 1 - Math.exp(-K.drag * w);
    return [v * b.r * e, K.drop * w * w * 0.55] as const;
  };
  if (s < 0.3) {
    const f = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 0.55);
    const o = power * 0.6 * Math.pow(1 - s / 0.3, 2);
    f.addColorStop(0, `rgba(${K.head},${o})`);
    f.addColorStop(1, `rgba(${K.tail},0)`);
    c.fillStyle = f;
    c.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
  }
  const haze = power * 0.1 * Math.min(1, s / 0.12) * Math.max(0, 1 - s / K.life);
  const m = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 1.5);
  m.addColorStop(0, `rgba(${K.tail},${haze})`);
  m.addColorStop(1, `rgba(${K.tail},0)`);
  c.fillStyle = m;
  c.fillRect(b.x - b.r * 1.5, b.y - b.r * 1.5, b.r * 3, b.r * 3);
  const step = Math.min(K.trail, s) / TAIL;
  for (let g = 0; g < 3; g++) {
    const life = K.life * (0.82 + g * 0.17);
    const left = Math.max(0, 1 - s / life);
    if (!left) continue;
    const glow = power * Math.min(1, left * 2.1) * (left < 0.42 ? 0.72 + 0.28 * Math.sin(s * 41 + g * 2.1) : 1);
    for (let j = 0; j < TAIL; j++) {
      const fade = Math.pow(1 - j / TAIL, 1.35);
      c.strokeStyle = `rgba(${j < 2 ? K.head : K.tail},${glow * fade * 0.92})`;
      c.lineWidth = 2.8 * (1 - (j / TAIL) * 0.62);
      c.beginPath();
      for (const q of b.stars) {
        if (q.g !== g) continue;
        const [d0, y0] = at((s - j * step) * q.k, 1);
        const [d1, y1] = at((s - (j + 1) * step) * q.k, 1);
        c.moveTo(b.x + q.x * d0, b.y + q.y * d0 + y0);
        c.lineTo(b.x + q.x * d1, b.y + q.y * d1 + y1);
      }
      c.stroke();
    }
  }
  return Math.min(1, s / 0.07) * Math.pow(Math.max(0, 1 - s / (K.life * 0.95)), 1.5);
}

export function Vatromet() {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current;
    const canvas = cv.current;
    const c = canvas?.getContext("2d");
    if (!el || !canvas || !c) return;
    const lights = Array.from(el.querySelectorAll("img"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tall = () => window.matchMedia("(max-aspect-ratio: 3/4)").matches;
    let raf = 0;
    let live: Burst[] = [];
    let next = 0;
    let turn = 0;
    let clock = 0;
    let last = 0;
    let seen = true;
    let power = 1;

    const fit = () => {
      const w = Math.min(1700, Math.round(el.clientWidth * Math.min(window.devicePixelRatio || 1, 1.6)));
      canvas.width = w;
      canvas.height = Math.round((w * H) / W);
      c.setTransform(w / W, 0, 0, w / W, 0, 0);
      c.globalCompositeOperation = "lighter";
      c.lineCap = "round";
      power = tall() ? 0.72 : 1;
    };
    const paint = (now: number) => {
      c.clearRect(0, 0, W, H);
      const sum = [0, 0, 0];
      live = live.filter((b) => {
        const l = draw(c, b, now - b.at, power);
        if (l > 0) sum[b.kind] = Math.max(sum[b.kind], l);
        return l >= 0;
      });
      lights.forEach((x, i) => { x.style.opacity = (sum[i] * 0.42).toFixed(3); });
    };
    const frame = (ms: number) => {
      const dt = Math.min(0.05, (ms - last) / 1000);
      last = ms;
      clock += dt;
      if (clock >= next) {
        const spots = tall() ? TALL : WIDE;
        live.push(make(spots[turn % 3], clock, 97 + turn * 7919));
        next = clock + (turn % 3 === 0 ? 1.15 : clock > 60 ? 5.2 : 3.1);
        turn += 1;
      }
      paint(clock);
      raf = requestAnimationFrame(frame);
    };
    const go = () => {
      cancelAnimationFrame(raf);
      if (still || !seen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const freeze = () => {
      const spots = tall() ? TALL : WIDE;
      live = [make(spots[0], -RISE - 1.02, 97), make(spots[1], -RISE - 0.66, 8017), make(spots[2], -RISE - 0.5, 15937)];
      paint(0);
    };

    fit();
    if (still) freeze();
    else next = 0.1;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }, { threshold: 0.05 });
    io.observe(el);
    const ro = new ResizeObserver(() => { fit(); if (still) freeze(); });
    ro.observe(el);
    document.addEventListener("visibilitychange", go);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", go);
    };
  }, []);

  return (
    <div className="hr-w" ref={box} aria-hidden="true">
      {LIGHTS.map((x, i) => <img key={i} src={x.src} alt="" decoding="async" draggable={false} />)}
      <canvas ref={cv} style={{ maskImage: `url(${mask.src})`, WebkitMaskImage: `url(${mask.src})` }} />
    </div>
  );
}
