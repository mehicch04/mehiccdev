import Firme from "@/components/leads/Firme";
import { listLeads } from "@/lib/leads/store";
import { VIEW_TITLE, applyView, type ViewKey } from "@/lib/leads/views";

export default async function FirmePage({ searchParams }: { searchParams: { f?: string; view?: string } }) {
  const leads = await listLeads();
  const f = searchParams.f && searchParams.f in VIEW_TITLE ? (searchParams.f as ViewKey) : null;
  return <Firme initial={applyView(leads, f)} title={f ? VIEW_TITLE[f] : null} view={searchParams.view === "tabla" ? "tabla" : "lista"} filterKey={f} />;
}
