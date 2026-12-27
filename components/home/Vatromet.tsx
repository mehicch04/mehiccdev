"use client";

import { useEffect, useRef } from "react";
import { H, RISE, W, show, type Burst, type View } from "./iskre";
import mask from "./img/nebo-maska.webp";
import v1 from "./img/sjaj-1.webp";
import v2 from "./img/sjaj-2.webp";
import v3 from "./img/sjaj-3.webp";

const GLOWS = [v1.src, v2.src, v3.src];

type Spot = [x: number, y: number, r: number, kind: number];
const WIDE: Spot[] = [[172, 470, 172, 0], [1712, 442, 164, 1], [1540, 640, 84, 2]];
const TALL: Spot[] = [[578, 236, 92, 0], [1306, 470, 100, 1], [950, 128, 44, 2]];
const STILL = [1.75, 0.95, 0.85];

function make(spot: Spot, at: number, seed: number): Burst {
  const q = (n: number) => { const v = Math.sin(seed * n) * 43758.5453; return v - Math.floor(v); };
  return { x: spot[0] + (q(1.7) - 0.5) * 62, y: spot[1] + (q(2.9) - 0.5) * 46, r: spot[2] * (0.9 + q(4.3) * 0.2), kind: spot[3], at, seed };
}

export function Vatromet() {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current;
    const canvas = cv.current;
    const frameBox = el?.closest(".hr-top");
    if (!el || !canvas || !frameBox) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const upright = window.matchMedia("(max-aspect-ratio: 3/4)");
    let gl: WebGLRenderingContext | null = null;
    let fire: Awaited<ReturnType<typeof show>> = null;
    let dead = false;
    let raf = 0;
    let idle = 0;
    let live: Burst[] = [];
    let next = 0.1;
    let turn = 0;
    let clock = 0;
    let last = 0;
    let seen = true;
    let px = 1;
    let power = 1;
    let scale = 1;
    let quality = 1;
    let slow = 0;
    let warm = 0;
    let view: View = { x: 0, y: 0, w: W, h: H };

    const fit = () => {
      if (!gl) return;
      const a = el.getBoundingClientRect();
      const b = frameBox.getBoundingClientRect();
      if (!a.width || !b.width) return;
      const k = W / a.width;
      const x0 = Math.max(a.left, b.left);
      const x1 = Math.min(a.right, b.right);
      const y0 = Math.max(a.top, b.top);
      const y1 = Math.min(a.bottom, b.bottom);
      const cw = Math.max(2, x1 - x0);
      const ch = Math.max(2, y1 - y0);
      view = { x: (x0 - a.left) * k, y: (y0 - a.top) * k, w: cw * k, h: ch * k };
      const dpr = Math.min(window.devicePixelRatio || 1, 2) * scale;
      const ratio = Math.min(dpr, Math.sqrt(3200000 / (cw * ch)));
      const w = Math.round(cw * ratio);
      const h = Math.round(ch * ratio);
      canvas.style.left = `${x0 - a.left}px`;
      canvas.style.top = `${y0 - a.top}px`;
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      px = w / view.w;
      power = upright.matches ? 0.5 : 1;
    };
    const paint = (now: number) => {
      const f = fire;
      if (!f) return;
      if (live.some((b) => f.over(b, now))) live = live.filter((b) => !f.over(b, now));
      f.draw(live, now, px, power, quality, view);
    };
    const frame = (ms: number) => {
      raf = requestAnimationFrame(frame);
      const gap = ms - last;
      if (gap < 6) return;
      last = ms;
      clock += Math.min(0.05, gap / 1000);
      warm += 1;
      if (warm > 30) slow = gap > 40 ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow > 30 && quality > 0.45) { slow = 0; warm = 0; quality -= 0.25; scale *= 0.82; fit(); }
      if (clock >= next) {
        const spots = upright.matches ? TALL : WIDE;
        live.push(make(spots[turn % 3], clock, 97 + turn * 131));
        next = clock + (turn % 3 === 0 ? 1.7 : clock > 60 ? 5.4 : 3.2);
        turn += 1;
      }
      paint(clock);
    };
    const go = () => {
      cancelAnimationFrame(raf);
      if (still || !fire || !seen || document.hidden) return;
      last = performance.now();
      warm = 0;
      raf = requestAnimationFrame(frame);
    };
    const freeze = () => {
      const spots = upright.matches ? TALL : WIDE;
      live = STILL.map((t, i) => make(spots[i], -RISE - t, 97 + i * 131));
      paint(0);
    };
    const begin = async () => {
      if (!gl) return;
      const f = await show(gl, mask.src, GLOWS).catch(() => null);
      if (dead || !f) return;
      fire = f;
      fit();
      if (still) freeze();
      else go();
    };
    const lost = (e: Event) => { e.preventDefault(); fire = null; cancelAnimationFrame(raf); };
    const start = () => {
      if (dead) return;
      gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: still });
      if (gl) void begin();
    };
    const soon = () => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(start, { timeout: 1500 });
      else idle = window.setTimeout(start, 300);
    };

    if (document.readyState === "complete") soon();
    else window.addEventListener("load", soon, { once: true });
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }, { threshold: 0.05 });
    io.observe(el);
    const ro = new ResizeObserver(() => { fit(); if (still) freeze(); else paint(clock); });
    ro.observe(el);
    ro.observe(frameBox);
    document.addEventListener("visibilitychange", go);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", begin);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      window.removeEventListener("load", soon);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", go);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", begin);
    };
  }, []);

  return (
    <div className="hr-w" ref={box} aria-hidden="true">
      <canvas ref={cv} />
    </div>
  );
}
