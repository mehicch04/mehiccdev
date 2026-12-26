"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

export const SOFT  = "0 1px 2px rgba(15,23,42,0.04)";
export const LIFT  = "0 1px 2px rgba(15,23,42,0.06), 0 28px 56px -28px rgba(15,23,42,0.45)";
export const FLOAT = "0 1px 2px rgba(15,23,42,0.06), 0 18px 36px -18px rgba(15,23,42,0.28)";

export function Backdrop({ children }: { children: React.ReactNode }) {
  return <div className="relative overflow-hidden bg-[#E8EEF6]">{children}</div>;
}

export function Head({ h, sub }: { h: string; sub?: string }) {
  return (
    <div className="hd">
      <h2>{h}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function Fade({ children, className = "", delay = 0 }: {
  children: React.ReactNode; className?: string; delay?: number;
}) {
  const reduce = useReducedMotion() ?? false;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function BrowserFrame({ url, children }: { url?: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white" style={{ boxShadow: FLOAT }}>
      <div className="flex items-center gap-1.5 border-b border-[#F1F5F9] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#E2E8F0]" /><span className="h-2 w-2 rounded-full bg-[#E2E8F0]" /><span className="h-2 w-2 rounded-full bg-[#E2E8F0]" />
        {url && <span className="ml-2 min-w-0 truncate text-[12px] text-[#64748B]">{url}</span>}
      </div>
      {children}
    </div>
  );
}

export type ZoomState = { src: string; alt: string; phone?: boolean } | null;

export function preloadImage(src: string) {
  if (typeof window === "undefined") return;
  const img = new window.Image();
  img.decoding = "async";
  img.src = src;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Lightbox({ zoom, onClose, closeLabel }: { zoom: ZoomState; onClose: () => void; closeLabel: string }) {
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    setReady(false);
    if (!zoom) return;
    const html = document.documentElement;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    html.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); html.style.overflow = ""; };
  }, [zoom, onClose]);

  const show = (img: HTMLImageElement | null) => {
    if (!img) return;
    (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(() => setReady(true));
  };

  const setImg = (img: HTMLImageElement | null) => {
    imgRef.current = img;
    if (img && img.complete && img.naturalWidth) show(img);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {zoom && (
        <motion.div key="lightbox"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    onClick={onClose}
                    className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0F172A]/90 p-4 sm:p-8 cursor-zoom-out"
                    style={{ willChange: "opacity" }}>
          <button type="button" onClick={onClose} aria-label={closeLabel}
                  className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-xl border border-white/20 text-white/80 hover:text-white">
            <X size={18} />
          </button>
          {!ready && <span aria-hidden className="absolute h-7 w-7 animate-spin rounded-full border-2 border-white/25 border-t-white/80" />}
          <motion.img
            key={zoom.src}
            ref={setImg}
            src={zoom.src}
            alt={zoom.alt}
            decoding="async"
            draggable={false}
            onLoad={(e) => show(e.currentTarget)}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            className={`relative block h-auto w-auto cursor-default select-none bg-white object-contain ${zoom.phone ? "max-h-[88vh] max-w-full rounded-[2rem]" : "max-h-[88vh] max-w-[min(1200px,100%)] rounded-xl"}`}
            style={{ willChange: "transform, opacity", boxShadow: "0 30px 80px -20px rgba(0,0,0,0.55)" }}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

const PHONE_SHADOW =
  "0 1px 2px rgba(15,23,42,0.08), 0 24px 50px -18px rgba(15,23,42,0.30)";

export function PhoneMockup({ src, alt, bar = "light", barColor, priority = false, sizes = "(max-width: 640px) 45vw, 320px" }: {
  src: string; alt: string; bar?: "light" | "dark"; barColor?: string; priority?: boolean; sizes?: string;
}) {
  const ink = bar === "dark" ? "#FFFFFF" : "#0F172A";

  return (
    <div style={{ containerType: "inline-size" }}>
      <div
        style={{
          borderRadius: "15.5cqw",
          padding: "1.1cqw",
          background: "linear-gradient(145deg, #F4F5F7 0%, #D9DCE1 45%, #EEF0F3 100%)",
          boxShadow: PHONE_SHADOW,
        }}
      >
        <div className="bg-black" style={{ borderRadius: "14.4cqw", padding: "1.9cqw" }}>
          <div className="relative overflow-hidden" style={{ borderRadius: "12.5cqw" }}>
            <div
              className={`relative flex items-center justify-between ${bar === "dark" ? "bg-[#0A0A0A]" : "bg-white"}`}
              style={{ height: "12.5cqw", paddingInline: "8cqw", ...(barColor ? { background: barColor } : {}) }}
            >
              <span className="font-semibold tracking-tight" style={{ color: ink, fontSize: "4.4cqw" }}>9:41</span>
              <span aria-hidden className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black"
                    style={{ top: "2.6cqw", width: "32%", height: "8.6cqw" }} />
              <span className="flex items-center" style={{ gap: "1.2cqw" }} aria-hidden>
                <svg viewBox="0 0 17 12" style={{ width: "5.2cqw" }}><g fill={ink}><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="9" y="3" width="3" height="9" rx=".8"/><rect x="13.5" y="0" width="3" height="12" rx=".8"/></g></svg>
                <svg viewBox="0 0 26 12" style={{ width: "7.4cqw" }}><rect x=".75" y=".75" width="21.5" height="10.5" rx="3" fill="none" stroke={ink} strokeOpacity=".45" strokeWidth="1.5"/><rect x="2.5" y="2.5" width="15" height="7" rx="1.6" fill={ink}/><rect x="23.5" y="4" width="1.8" height="4" rx=".9" fill={ink} fillOpacity=".45"/></svg>
              </span>
            </div>
            <div className="relative aspect-[1179/2556] bg-white">
              <Image src={src} alt={alt} fill sizes={sizes} quality={85} priority={priority}
                     className="object-cover object-top" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
