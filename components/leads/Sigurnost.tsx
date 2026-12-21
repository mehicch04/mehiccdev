"use client";

import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { Check, Copy, KeyRound, Laptop, Shield, Smartphone, X } from "lucide-react";
import { Topbar } from "./Shell";
import { useT } from "./I18n";
import { useToast } from "./ui";

type Status = { password: boolean; passwordStrong: boolean; ownSecret: boolean; totp: boolean; kv: boolean; mail: boolean; google: boolean };
type Ev = { at: number; ok: boolean; ip: string; ua: string; reason?: string };

const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function newKey() {
  const bytes = new Uint8Array(20);
  crypto.getRandomValues(bytes);
  let bits = "";
  bytes.forEach((b) => (bits += b.toString(2).padStart(8, "0")));
  let out = "";
  for (let i = 0; i + 5 <= bits.length; i += 5) out += B32[parseInt(bits.slice(i, i + 5), 2)];
  return out;
}

const device = (ua: string) => (/iphone|android|mobile/i.test(ua) ? "mobile" : "desktop");
const browser = (ua: string) =>
  /edg\//i.test(ua) ? "Edge" : /chrome|crios/i.test(ua) ? "Chrome" : /firefox|fxios/i.test(ua) ? "Firefox" : /safari/i.test(ua) ? "Safari" : ua.split(" ")[0] || "?";
const os = (ua: string) => (/windows/i.test(ua) ? "Windows" : /iphone|ipad/i.test(ua) ? "iOS" : /android/i.test(ua) ? "Android" : /mac os/i.test(ua) ? "macOS" : /linux/i.test(ua) ? "Linux" : "");

export default function Sigurnost({ days }: { days: number }) {
  const { t, lang, ago } = useT();
  const toast = useToast();
  const [status, setStatus] = useState<Status | null>(null);
  const [log, setLog] = useState<Ev[]>([]);
  const [key, setKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch("/api/admin/security", { cache: "no-store" }).catch(() => null);
    if (r?.status === 401) return window.location.reload();
    if (!r?.ok) return;
    const j = (await r.json()) as { status: Status; log: Ev[] };
    setStatus(j.status);
    setLog(j.log);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function revoke() {
    if (!window.confirm(t("Odjaviti sve ostale uređaje? Svako ko je prijavljen negdje drugo morat će se ponovo prijaviti."))) return;
    setBusy(true);
    const r = await fetch("/api/admin/security", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "revoke" }) }).catch(() => null);
    setBusy(false);
    toast(t(r?.ok ? "Sve ostale sesije su odjavljene. Ti ostaješ prijavljen." : "Akcija nije uspjela, pokušaj ponovo."));
  }

  const rows: [keyof Status, string][] = [
    ["password", "Lozinka je podešena"],
    ["passwordStrong", "Lozinka ima barem 14 znakova"],
    ["ownSecret", "Poseban ključ za sesije (ADMIN_SECRET)"],
    ["totp", "Dvofaktorska prijava"],
    ["kv", "Baza (Upstash)"],
    ["mail", "Slanje emailova (Resend)"],
    ["google", "Google ključ za pretragu"],
  ];
  const score = status ? rows.filter(([k]) => status[k]).length : 0;

  return (
    <>
      <Topbar crumbs={[{ label: t("Sigurnost"), icon: <Shield className="h-4 w-4" /> }]} />
      <div className="mx-auto max-w-[860px] space-y-8 px-4 py-8 lg:px-8">
        <section>
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="eyebrow">{t("Stanje zaštite")}</h2>
            {status && <span className="text-xs tabular-nums text-fg-3">{score} / {rows.length}</span>}
          </div>
          <ul className="overflow-hidden rounded-lg border border-line">
            {rows.map(([k, label]) => {
              const on = status?.[k];
              return (
                <li key={k} className="flex h-10 items-center gap-3 border-b border-line px-3.5 text-sm last:border-0">
                  <span className={clsx("grid h-4 w-4 place-items-center rounded-full", status === null ? "bg-bg-muted" : on ? "bg-s-dobijen/15 text-s-dobijen" : "bg-alert/10 text-alert")}>
                    {status !== null && (on ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : <X className="h-2.5 w-2.5" strokeWidth={3} />)}
                  </span>
                  <span className="text-fg">{t(label)}</span>
                  <span className="ml-auto text-xs text-fg-3">{status ? t(on ? "Uključeno" : "Isključeno") : ""}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-xs text-fg-3">{t("Sesija traje {d} dana, a zatim je potrebna nova prijava.", { d: days })}</p>
        </section>

        {status && !status.totp && (
          <section className="rounded-lg border border-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <KeyRound className="h-4 w-4 text-fg-3" />
                <h2 className="text-sm font-medium text-fg">{t("Uključi dvofaktorsku prijavu")}</h2>
              </div>
              <button onClick={() => setKey(newKey())} className="btn">
                {t("Napravi novi ključ")}
              </button>
            </div>
            {key && (
              <div className="mt-4 animate-in space-y-3">
                <div className="flex items-center gap-2 rounded-md border border-line bg-bg-subtle px-3 py-2.5">
                  <code className="flex-1 break-all font-mono text-sm tracking-wider text-fg">{key.match(/.{1,4}/g)?.join(" ")}</code>
                  <button
                    onClick={() => navigator.clipboard.writeText(key).then(() => toast(t("Ključ je kopiran.")))}
                    className="btn-ghost h-7 w-7 px-0"
                    aria-label={t("Kopiraj")}
                  >
                    <Copy />
                  </button>
                </div>
                <a href={`otpauth://totp/mehiccdev:admin?secret=${key}&issuer=mehiccdev`} className="text-xs text-fg-2 underline decoration-fg-4 underline-offset-2 sm:hidden">
                  otpauth://
                </a>
                <ol className="space-y-1 text-sm leading-relaxed text-fg-2">
                  <li>{t("1. U Google Authenticator ili 1Password dodaj račun ručno i upiši ovaj ključ.")}</li>
                  <li>{t("2. Na Vercelu dodaj varijablu ADMIN_TOTP_SECRET s istim ključem i ponovo objavi sajt.")}</li>
                  <li>{t("3. Od sljedeće prijave admin traži i šestocifreni kod.")}</li>
                </ol>
                <p className="text-xs text-fg-3">{t("Ključ se pravi u tvom pregledniku i nigdje se ne šalje.")}</p>
              </div>
            )}
          </section>
        )}

        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="eyebrow">{t("Zadnje prijave")}</h2>
            <button onClick={revoke} disabled={busy} className="btn h-7 px-2.5 text-xs">
              {t("Odjavi sve uređaje")}
            </button>
          </div>
          {log.length === 0 ? (
            <p className="rounded-lg border border-line px-3.5 py-6 text-center text-sm text-fg-3">{t("Nema zapisanih prijava.")}</p>
          ) : (
            <ul className="overflow-hidden rounded-lg border border-line">
              {log.map((e, i) => (
                <li key={i} className="flex h-11 items-center gap-3 border-b border-line px-3.5 text-sm last:border-0">
                  {device(e.ua) === "mobile" ? <Smartphone className="h-4 w-4 shrink-0 text-fg-3" /> : <Laptop className="h-4 w-4 shrink-0 text-fg-3" />}
                  <span className="min-w-0 truncate text-fg">
                    {browser(e.ua)}
                    {os(e.ua) ? `, ${os(e.ua)}` : ""}
                  </span>
                  <span className="hidden shrink-0 font-mono text-xs text-fg-3 sm:inline">{e.ip}</span>
                  <span className={clsx("ml-auto shrink-0 text-xs", e.ok ? "text-s-dobijen" : "text-alert")}>
                    {t(e.ok ? "Uspješna" : e.reason === "code" ? "Pogrešan kod" : "Pogrešna lozinka")}
                  </span>
                  <span className="w-28 shrink-0 text-right text-xs tabular-nums text-fg-3">{ago(new Date(e.at).toISOString())}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <span className="hidden">{lang}</span>
      </div>
    </>
  );
}
