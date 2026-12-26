"use client";

import { useId } from "react";

type Base = { label: string; hint?: string; err?: string; value: string; onValue: (v: string) => void; placeholder?: string; autoComplete?: string; maxLength?: number };
type Props = Base & { type?: string; area?: boolean; rows?: number; inputMode?: "url" | "email" | "tel" };

export function Field({ label, hint, err, value, onValue, type = "text", area, rows, ...rest }: Props) {
  const id = useId();
  const p = {
    id, value, className: "fld", "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}e` : undefined, "data-bad": err ? "" : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onValue(e.target.value), ...rest,
  };
  return (
    <div className="fl">
      <label htmlFor={id}>{label}{hint && <span>{hint}</span>}</label>
      {area ? <textarea rows={rows} {...p} /> : <input type={type} {...p} />}
      {err && <p id={`${id}e`} className="fl-e">{err}</p>}
    </div>
  );
}

export function Pick({ label, values, labels, value, onPick, err }: { label: string; values: readonly string[]; labels?: Record<string, string>; value: string; onPick: (v: string) => void; err?: string }) {
  const id = useId();
  return (
    <fieldset className="fl" aria-describedby={err ? `${id}e` : undefined}>
      <legend>{label}</legend>
      <div className="pk">
        {values.map((x, i) => (
          <label key={x}>
            <input type="radio" name={id} checked={value === x} onChange={() => onPick(x)} data-bad={err && i === 0 ? "" : undefined} />
            <span>{labels?.[x] ?? x}</span>
          </label>
        ))}
      </div>
      {err && <p id={`${id}e`} className="fl-e">{err}</p>}
    </fieldset>
  );
}
