"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Head } from "@/components/ui/kit";

const SRC = "/demo/rent-a-car.html";

const T = {
  bs: {
    h: "Pogledajte kako sistem radi",
    sub: "Gost rezerviše na sajtu, vi potvrdite u panelu, a kalendar se sam ažurira. Demo traje oko dvije minute.",
    title: "Demo rezervacijskog sistema za rent a car",
    pause: "Pauza", play: "Pokreni", replay: "Ispočetka", cta: "Pogledajte pakete",
  },
  en: {
    h: "See how the system works",
    sub: "The guest books on the site, you confirm in the panel and the calendar updates itself. The demo takes about two minutes.",
    title: "Demo of the car rental booking system",
    pause: "Pause", play: "Play", replay: "Start over", cta: "See the packages",
  },
} as const;

export function SystemDemo() {
  const { lang } = useLanguage();
  const l = (lang === "en" ? "en" : "bs") as "bs" | "en";
  const d = T[l];

  const wrapRef  = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  const [load,   setLoad]   = useState(false);
  const visibleRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const frameReady = useRef(false);
  const pendingReplay = useRef(false);

  const send = (msg: object) =>
    frameRef.current?.contentWindow?.postMessage(msg, window.location.origin);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setLoad(true); io.disconnect(); } },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    let idle = 0;
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => {
        if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setLoad(true), { timeout: 4000 });
        else setLoad(true);
      }, 1200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      io.disconnect();
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
      if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
    };
  }, []);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el || !load) return;
    const io = new IntersectionObserver(
      ([e]) => {
        const r = e.intersectionRatio;
        const fitsScreen = e.boundingClientRect.height <= window.innerHeight;
        const fullyIn = fitsScreen
          ? r >= 0.95
          : e.intersectionRect.height >= window.innerHeight * 0.9;

        if (fullyIn && !visibleRef.current) {
          visibleRef.current = true;
          send({ type: "visible" });
        } else if (r < 0.3 && visibleRef.current) {
          visibleRef.current = false;
          send({ type: "hidden" });
        }
      },
      { threshold: [0, 0.1, 0.3, 0.5, 0.7, 0.9, 0.95, 1] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load]);

  useEffect(() => {
    const unlock = () => send({ type: "unlock-audio" });
    const evs = ["pointerdown", "keydown", "touchend"] as const;
    evs.forEach((ev) => window.addEventListener(ev, unlock, { passive: true }));
    return () => evs.forEach((ev) => window.removeEventListener(ev, unlock));
  }, []);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === "demo-state") setPlaying(!!e.data.playing);
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  useEffect(() => {
    const onWatch = () => {
      setLoad(true);
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      sceneRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
      if (frameReady.current) {
        window.setTimeout(() => send({ type: "replay" }), smooth ? 650 : 0);
      } else {
        pendingReplay.current = true;
      }
    };
    window.addEventListener("demo:watch", onWatch);
    return () => window.removeEventListener("demo:watch", onWatch);
  }, []);

  useEffect(() => {
    if (window.location.hash !== "#kako-radi") return;
    const t = window.setTimeout(() => window.dispatchEvent(new CustomEvent("demo:watch")), 500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => { send({ type: "lang", lang: l }); }, [l]);

  return (
    <section id="kako-radi" className="sky scroll-mt-16">
      <div className="wrap">
        <Head h={d.h} sub={d.sub} />
        <div ref={wrapRef} className="demo">
          <div ref={sceneRef} className="relative aspect-video bg-[#0F3554]">
            {load && (
              <iframe
                ref={frameRef}
                src={`${SRC}?embed&lang=${l}`}
                title={d.title}
                scrolling="no"
                onLoad={() => {
                  frameReady.current = true;
                  send({ type: "lang", lang: l });
                  if (pendingReplay.current) { pendingReplay.current = false; send({ type: "replay" }); }
                  else if (visibleRef.current) send({ type: "visible" });
                }}
                className="absolute inset-0 h-full w-full border-0"
              />
            )}
          </div>
          <div className="demo-b">
            <button type="button" onClick={() => send({ type: "toggle" })}>
              {playing ? <Pause size={17} fill="currentColor" aria-hidden /> : <Play size={17} fill="currentColor" aria-hidden />}{playing ? d.pause : d.play}
            </button>
            <button type="button" onClick={() => send({ type: "replay" })}><RotateCcw size={17} aria-hidden />{d.replay}</button>
            <a href="#paketi" className="hm-link">{d.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
