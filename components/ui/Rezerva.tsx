"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const HOST = "https://mehiccdev.vercel.app";
const OWN = "mehiccdev.com";
const PAGES = ["/", "/portfolio", "/cjenovnik", "/rjesenja/rent-a-car", "/o-nama", "/zakazi", "/kontakt"];
const PATIENCE = 3500;

const swap = (s: string) => s.replace(/(^|,\s*|\s)(?:https:\/\/mehiccdev\.com)?(\/(?:_next|team|brand|portfolio|primjeri)\/)/g, `$1${HOST}$2`);

function reroute(img: HTMLImageElement) {
  const tries = Number(img.dataset.put ?? 0);
  if (tries > 1) return;
  img.dataset.put = String(tries + 1);
  const all = [...Array.from(img.closest("picture")?.querySelectorAll("source") ?? []), img];
  if (window.location.hostname === OWN && !tries) {
    all.forEach((el) => {
      const set = el.getAttribute("srcset");
      if (set) el.setAttribute("srcset", swap(set));
    });
    img.src = swap(img.getAttribute("src") ?? "");
    return;
  }
  window.setTimeout(() => {
    const src = img.getAttribute("src") ?? "";
    img.removeAttribute("src");
    img.src = src;
  }, 1200);
}

export function Rezerva() {
  const path = usePathname();
  const off = path.startsWith("/admin") || path.startsWith("/pregled-kampanje");

  useEffect(() => {
    if (off) return;
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const since = new WeakMap<HTMLImageElement, number>();
    let stage = 0;
    let slow = 0;
    let done = performance.now();
    const seen = typeof PerformanceObserver === "function" ? new PerformanceObserver(() => { done = performance.now(); }) : null;
    try { seen?.observe({ type: "resource" }); } catch {}

    const onError = (e: Event) => { if (e.target instanceof HTMLImageElement) reroute(e.target); };
    const check = () => {
      if (document.hidden) return;
      const now = performance.now();
      for (const img of Array.from(document.images)) {
        if (img.complete) { since.delete(img); continue; }
        const r = img.getBoundingClientRect();
        const near = r.width > 0 && r.bottom > -window.innerHeight * 0.5 && r.top < window.innerHeight * 1.5;
        if (!near && img.loading === "lazy") continue;
        const t = since.get(img);
        if (t === undefined) since.set(img, now);
        else if (now - t > PATIENCE && now - done > PATIENCE) { since.set(img, now); reroute(img); }
      }
    };
    const early = () => {
      const lazy = Array.from(document.images).filter((i) => i.loading === "lazy").slice(0, 4);
      lazy.forEach((i) => { i.loading = "eager"; });
      if (lazy.length) stage = window.setTimeout(early, 160);
    };
    const begin = () => {
      if (net?.saveData || /2g|3g/.test(net?.effectiveType ?? "")) return;
      stage = window.setTimeout(() => {
        early();
        if (!HTMLScriptElement.supports?.("speculationrules") || document.getElementById("stranice")) return;
        const s = document.createElement("script");
        s.type = "speculationrules";
        s.id = "stranice";
        s.textContent = JSON.stringify({ prefetch: [{ source: "list", urls: PAGES.filter((p) => p !== path), eagerness: "immediate" }] });
        document.head.append(s);
      }, 900);
    };

    document.addEventListener("error", onError, true);
    document.querySelectorAll("img").forEach((i) => { if (i.complete && !i.naturalWidth && i.getAttribute("src")) reroute(i); });
    slow = window.setInterval(check, 500);
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    return () => {
      window.clearTimeout(stage);
      window.clearInterval(slow);
      seen?.disconnect();
      document.removeEventListener("error", onError, true);
      window.removeEventListener("load", begin);
    };
  }, [off, path]);

  return null;
}
