"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { activate, type Active, type Kampanja } from "@/lib/kampanja";

const Ctx = createContext<Active | null>(null);
export const useKampanja = () => useContext(Ctx);

export function KampanjaProvider({ value, initial, always = false, children }: { value: Kampanja; initial: Active | null; always?: boolean; children: React.ReactNode }) {
  const [a, setA] = useState(initial);
  useEffect(() => {
    const tick = () => {
      if (!always) return setA(activate(value, Date.now()));
      setA(activate({ ...value, on: true, from: "2000-01-01" }, Math.min(Date.now(), Date.parse(`${value.to}T10:00:00Z`))));
    };
    tick();
    const t = window.setInterval(tick, 600000);
    return () => window.clearInterval(t);
  }, [value, always]);
  return <Ctx.Provider value={a}>{children}</Ctx.Provider>;
}
