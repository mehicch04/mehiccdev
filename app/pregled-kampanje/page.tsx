import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pregled } from "@/components/kampanja/Pregled";
import { getKampanjaFresh } from "@/lib/kampanjaDb";
import { DEFAULT } from "@/lib/kampanja";
import { isAdminSession } from "@/lib/adminSession";
import "../home.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: { absolute: "Pregled kampanje | mehiccdev" }, robots: { index: false, follow: false } };

export default async function Page() {
  if (!(await isAdminSession())) notFound();
  return <Pregled start={await getKampanjaFresh().catch(() => DEFAULT)} />;
}
