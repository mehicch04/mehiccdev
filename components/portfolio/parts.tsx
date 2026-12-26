"use client";

import Image from "next/image";
import { Moon, Sun } from "lucide-react";
import { Btn } from "@/components/home/Btn";
import { BrowserFrame, PhoneMockup, preloadImage, type ZoomState } from "@/components/ui/kit";

export type Zoom = (z: ZoomState) => void;
export type Theme = "light" | "dark";

export function Shot({ src, alt, url, onZoom, priority = false }: { src: string; alt: string; url?: string; onZoom: Zoom; priority?: boolean }) {
  return (
    <button type="button" onPointerEnter={() => preloadImage(src)} onClick={() => onZoom({ src, alt })} className="block w-full cursor-zoom-in text-left">
      <BrowserFrame url={url}>
        <span className="relative block aspect-[16/10]">
          <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 1024px) 100vw, 1100px" quality={85} className="object-cover object-top" />
        </span>
      </BrowserFrame>
    </button>
  );
}

export function PhoneShot({ src, alt, bar, onZoom, className = "w-full" }: { src: string; alt: string; bar?: Theme; onZoom: Zoom; className?: string }) {
  return (
    <button type="button" onPointerEnter={() => preloadImage(src)} onClick={() => onZoom({ src, alt, phone: true })} className={`block cursor-zoom-in ${className}`}>
      <PhoneMockup src={src} alt={alt} bar={bar} sizes="(max-width: 640px) 45vw, 260px" />
    </button>
  );
}

export function Layer({ on, children }: { on: boolean; children: React.ReactNode }) {
  return <div className="lyr" data-on={on || undefined} {...(on ? {} : ({ inert: "" } as Record<string, string>))}>{children}</div>;
}

export function ThemeTabs({ theme, set, light, dark, warm }: { theme: Theme; set: (t: Theme) => void; light: string; dark: string; warm: (t: Theme) => void }) {
  return (
    <div className="tabs" role="group">
      {([["light", light, Sun], ["dark", dark, Moon]] as const).map(([v, l, I]) => (
        <button key={v} type="button" aria-pressed={theme === v} onPointerEnter={() => warm(v)} onClick={() => set(v)}><I size={17} aria-hidden />{l}</button>
      ))}
    </div>
  );
}

export function Next({ h, p, a, b }: { h: string; p: string; a: { l: string; href: string }; b: { l: string; href: string } }) {
  return (
    <section className="dk nx">
      <div className="wrap">
        <div><h2 className="h2">{h}</h2><p>{p}</p></div>
        <div className="nx-a"><Btn href={a.href}>{a.l}</Btn><Btn href={b.href} tone="line">{b.l}</Btn></div>
      </div>
    </section>
  );
}
