"use client";

import { ChevronDown } from "lucide-react";
import { COUNTRIES } from "@/lib/phone";

export function PhoneInput({ code, number, onCode, onNumber, placeholder, id, bad, describe, codeLabel = "Pozivni broj" }: {
  code: string; number: string; onCode: (v: string) => void; onNumber: (v: string) => void; placeholder: string; id?: string; bad?: boolean; describe?: string; codeLabel?: string;
}) {
  return (
    <div className="fld fld-tel" data-err={bad || undefined}>
      <span>
        <select value={code} onChange={(e) => onCode(e.target.value)} aria-label={codeLabel}>
          {COUNTRIES.map((x) => <option key={x.c} value={x.d}>{x.c} +{x.d}</option>)}
        </select>
        <ChevronDown size={15} aria-hidden />
      </span>
      <input id={id} value={number} onChange={(e) => onNumber(e.target.value.replace(/[^\d\s]/g, ""))} inputMode="tel" autoComplete="tel-national"
        placeholder={placeholder} aria-invalid={bad || undefined} aria-describedby={describe} data-bad={bad ? "" : undefined} />
    </div>
  );
}
