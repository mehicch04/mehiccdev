"use client";

import { Building2 } from "lucide-react";
import { Topbar } from "./Shell";
import { useT } from "./I18n";

export default function FirmaTop({ name }: { name: string }) {
  const { t, lang, when, ago, p } = useT();
  return <Topbar crumbs={[{ label: "Firme", href: "/admin/firme", icon: <Building2 className="h-4 w-4" /> }, { label: name }]} />;
}
