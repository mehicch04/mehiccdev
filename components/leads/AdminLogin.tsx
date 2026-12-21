"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { setLang, useT } from "./I18n";

export default function AdminLogin({ totp }: { totp: boolean }) {
  const { t, lang } = useT();
  const [pw, setPw] = useState("");
  const [code, setCode] = useState("");
  const [needCode, setNeedCode] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (needCode) codeRef.current?.focus();
  }, [needCode]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pw) return setErr(t("Upiši lozinku."));
    setBusy(true);
    setErr("");
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw, code }),
    }).catch(() => null);
    const j = r ? ((await r.json().catch(() => ({}))) as { error?: string; retry?: number }) : {};
    setBusy(false);
    if (r?.ok) return window.location.reload();
    if (j.error === "code_required") {
      setNeedCode(true);
      return;
    }
    if (j.error === "locked") return setErr(t("Previše pogrešnih pokušaja. Pokušaj ponovo za {m} min.", { m: Math.max(1, Math.ceil((j.retry ?? 900) / 60)) }));
    if (r?.status === 503) return setErr(t("ADMIN_PASSWORD nije podešen na Vercelu."));
    if (r?.status === 401) {
      setCode("");
      return setErr(t("Pogrešna lozinka ili kod."));
    }
    setErr(t("Prijava nije uspjela."));
  }

  return (
    <div className="lx grid min-h-screen place-items-center bg-bg-subtle px-4">
      <button
        onClick={() => setLang(lang === "en" ? "bs" : "en")}
        className="btn-ghost fixed right-4 top-4 h-8 px-2 text-xs font-semibold tracking-wide"
        aria-label={t("Jezik")}
      >
        {lang === "en" ? "BS" : "EN"}
      </button>
      <form onSubmit={submit} className="w-full max-w-[340px] animate-up rounded-xl bg-bg-panel p-7 shadow-pop" noValidate>
        <img src="/brand/mehiccdev-pecat-mali.svg" alt="" className="h-10 w-10" />
        <h1 className="mt-5 text-base font-semibold text-fg">mehiccdev admin</h1>
        <p className="mt-0.5 text-sm text-fg-3">{t("Pristup samo za vlasnika.")}</p>

        <label htmlFor="pw" className="mt-6 block text-xs font-medium text-fg-2">
          {t("Lozinka")}
        </label>
        <input
          id="pw"
          type="password"
          autoComplete="current-password"
          autoFocus
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          className="field mt-1.5 h-9"
          aria-invalid={!!err}
        />

        {(needCode || totp) && (
          <div className="animate-in">
            <label htmlFor="code" className="mt-4 block text-xs font-medium text-fg-2">
              {t("Kod iz aplikacije")}
            </label>
            <input
              ref={codeRef}
              id="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]*"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="field mt-1.5 h-9 font-mono tracking-[.3em]"
              placeholder="000000"
            />
            <p className="mt-1.5 text-xs text-fg-3">{t("Upiši šestocifreni kod iz aplikacije za autentifikaciju.")}</p>
          </div>
        )}

        {err && (
          <p className="mt-3 text-sm text-alert" role="alert">
            {err}
          </p>
        )}
        <button disabled={busy} className="btn-solid mt-6 h-9 w-full">
          {busy && <Loader2 className="animate-spin" />}
          {t(busy ? "Prijava..." : "Prijavi se")}
        </button>
        <p className="mt-5 flex items-start gap-1.5 text-xs leading-relaxed text-fg-3">
          <Lock className="mt-0.5 h-3 w-3 shrink-0" />
          {t("Zaštićena veza. Nakon 5 pogrešnih pokušaja prijava se zaključava na 15 minuta.")}
        </p>
      </form>
    </div>
  );
}
