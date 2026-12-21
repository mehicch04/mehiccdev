import { listActivities, listLeads } from "@/lib/leads/store";
import { isDue } from "@/lib/leads/format";
import { buildPitch } from "@/lib/leads/pitch";
import { callQueue } from "@/lib/leads/views";
import CallMode from "@/components/leads/CallMode";

export default async function CallsPage() {
  const [leads, activities] = await Promise.all([listLeads(), listActivities(undefined, 1000)]);
  const queue = callQueue(leads).map((l) => ({
    lead: l,
    pitch: buildPitch(l),
    history: activities.filter((a) => a.leadId === l.id).slice(0, 4),
    due: isDue(l.nextFollowUp),
  }));
  return <CallMode queue={queue} />;
}
