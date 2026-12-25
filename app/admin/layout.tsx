import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import Shell from "@/components/leads/Shell";
import AdminLogin from "@/components/leads/AdminLogin";
import { isAdminSession } from "@/lib/adminSession";
import { listLeads, storeReady } from "@/lib/leads/store";
import { isDemo } from "@/lib/leads/google";
import { applyView, callQueue } from "@/lib/leads/views";
import { dbReady, listBookings } from "@/lib/db";
import { cookies } from "next/headers";
import { I18nProvider } from "@/components/leads/I18n";
import { LANG_COOKIE, type Lang } from "@/lib/leads/i18n";
import { totpEnabled } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Admin | mehiccdev" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const lang: Lang = cookies().get(LANG_COOKIE)?.value === "en" ? "en" : "bs";
  if (!(await isAdminSession()))
    return (
      <I18nProvider lang={lang}>
        <AdminLogin totp={totpEnabled()} />
      </I18nProvider>
    );
  const leads = storeReady() ? await listLeads().catch(() => []) : [];
  const pending = dbReady() ? (await listBookings().catch(() => [])).filter((b) => b.status === "pending").length : 0;
  const counts = {
    all: leads.length,
    queue: callQueue(leads).length,
    izdvojeni: applyView(leads, "izdvojeni").length,
    vruce: applyView(leads, "vruce").length,
    "bez-sajta": applyView(leads, "bez-sajta").length,
    danas: applyView(leads, "danas").length,
    sajt: applyView(leads, "sajt").length,
    pending,
  };
  const lite = leads.map((l) => ({ id: l.id, name: l.name, city: l.city, stage: l.stage, score: l.score }));
  return (
    <I18nProvider lang={lang}>
      <Shell leads={lite} counts={counts} demo={isDemo()}>
        {children}
      </Shell>
    </I18nProvider>
  );
}
