"use client";

import { useEffect, useId, useRef, useState } from "react";

type P = [number, number, number];
const f = (n: number) => n.toFixed(1);

function rough(seed: number) {
  let s = seed * 7919 + 11;
  return () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5;
}

function points(kind: "line" | "ring", w: number, h: number, seed: number, k: number): P[] {
  const out: P[] = [];
  if (kind === "line") {
    const n = Math.max(40, Math.round(w / 6));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      out.push([t * w, h - Math.sin(t * 3) * 4.4 * k + 1.3 * k * Math.sin(t * 9 + seed) - t * 3 * k, k * (5.4 + 0.6 * Math.sin(t * 19 + seed)) * (t < 0.03 ? 0.5 + t * 16 : 1) * (1 - 0.3 * t)]);
    }
    return out;
  }
  const n = 150;
  const from = -2.3 + (seed % 3) * 0.12;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = from + t * 6.95;
    const g = 1 + 0.045 * Math.sin(a * 1.3 + seed) + t * 0.05;
    out.push([w / 2 + 3 * k + Math.cos(a) * (w / 2 + 20 * k) * g, h / 2 + 3 * k + Math.sin(a) * (h / 2 + 6 * k) * g * (1 + 0.045 * Math.sin(a * 2 + seed)), k * (4.8 * (t > 0.9 ? 1 - (t - 0.9) * 6 : 1) * (t < 0.03 ? 0.5 + t * 16 : 1) + 0.6 * Math.sin(t * 17 + seed))]);
  }
  return out;
}

function shape(p: P[], seed: number) {
  const r = rough(seed);
  const l: string[] = [];
  const b: string[] = [];
  p.forEach((q, i) => {
    const a = p[Math.max(0, i - 1)];
    const c = p[Math.min(p.length - 1, i + 1)];
    const dx = c[0] - a[0];
    const dy = c[1] - a[1];
    const m = Math.hypot(dx, dy) || 1;
    const s = q[2] / 2 + r() * 0.22;
    l.push(`${f(q[0] - (dy / m) * s)} ${f(q[1] + (dx / m) * s)}`);
    b.unshift(`${f(q[0] + (dy / m) * s)} ${f(q[1] - (dx / m) * s)}`);
  });
  return { fill: `M${l.concat(b).join("L")}Z`, path: `M${p.map((q) => `${f(q[0])} ${f(q[1])}`).join("L")}` };
}

export function Mark({ kind, seed }: { kind: "line" | "ring"; seed: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId().replace(/:/g, "");
  const [d, setD] = useState<{ fill: string; path: string } | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    let last = 0;
    const draw = () => {
      const w = host.offsetWidth;
      const h = host.offsetHeight;
      if (!w || Math.abs(w - last) < 0.5) return;
      last = w;
      setD(shape(points(kind, w, h, seed, parseFloat(getComputedStyle(host).fontSize) / 46), seed));
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setOn(true); } }, { rootMargin: "0px 0px -16% 0px", threshold: 0.9 });
    io.observe(host);
    return () => { ro.disconnect(); io.disconnect(); };
  }, [kind, seed]);

  return (
    <svg ref={ref} className="pt-m" data-on={on || undefined} data-k={kind} aria-hidden="true" focusable="false">
      {d && (
        <>
          <mask id={id} maskUnits="userSpaceOnUse" x="-60" y="-60" width="2000" height="400"><path d={d.path} pathLength={1} /></mask>
          <path d={d.fill} mask={`url(#${id})`} />
        </>
      )}
    </svg>
  );
}
