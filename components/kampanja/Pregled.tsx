"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/home/Hero";
import { Offer } from "@/components/home/Offer";
import { LanguageProvider } from "@/components/ui/LanguageProvider";
import { clean, type Kampanja } from "@/lib/kampanja";
import { KampanjaProvider } from "./Provider";

export function Pregled({ start }: { start: Kampanja }) {
  const [k, setK] = useState(start);
  const [lang, setLang] = useState<"bs" | "en">("bs");
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.data?.type !== "mdv:kampanja") return;
      const c = clean(e.data.value);
      if ("value" in c) setK(c.value);
      setLang(e.data.lang === "en" ? "en" : "bs");
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, []);
  useEffect(() => { window.parent?.postMessage("mdv:pregled", window.location.origin); }, []);
  return (
    <LanguageProvider force={lang}>
    <KampanjaProvider value={k} initial={null} always>
      <main className="hm pregled min-h-screen">
        <Navbar />
        <Hero />
        <Offer />
      </main>
    </KampanjaProvider>
    </LanguageProvider>
  );
}
