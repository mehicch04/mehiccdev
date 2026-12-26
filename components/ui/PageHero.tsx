"use client";

import { Btn } from "@/components/home/Btn";

type Link = { label: string; href: string };

export function PageHero({ h1, sub, primary, secondary, aside, dark = false, children }: {
  h1: string; sub: string; primary?: Link; secondary?: Link; aside?: React.ReactNode; dark?: boolean; children?: React.ReactNode;
}) {
  return (
    <section className={dark ? "ph dk" : "ph"} {...(dark ? { "data-hero": true, "data-dark": true } : {})}>
      <div className="wrap">
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16" : ""}>
          <div>
            <h1>{h1}</h1>
            <p className="lead">{sub}</p>
            {primary && (
              <div className="ph-act">
                <Btn href={primary.href}>{primary.label}</Btn>
                {secondary && <Btn href={secondary.href} tone="line">{secondary.label}</Btn>}
              </div>
            )}
          </div>
          {aside}
        </div>
        {children}
      </div>
    </section>
  );
}
