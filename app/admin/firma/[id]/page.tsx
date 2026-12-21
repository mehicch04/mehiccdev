import { notFound } from "next/navigation";
import { getLead, listActivities } from "@/lib/leads/store";
import { buildPitch } from "@/lib/leads/pitch";
import LeadPanel from "@/components/leads/LeadPanel";
import FirmaTop from "@/components/leads/FirmaTop";

export default async function LeadPage({ params }: { params: { id: string } }) {
  const lead = await getLead(params.id);
  if (!lead) notFound();
  const activities = await listActivities(lead.id);
  return (
    <>
      <FirmaTop name={lead.name} />
      <LeadPanel lead={lead} activities={activities} followUp={buildPitch(lead).followUp} />
    </>
  );
}
