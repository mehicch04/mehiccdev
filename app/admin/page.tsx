import { redirect } from "next/navigation";
import { listActivities, listLeads, storeReady } from "@/lib/leads/store";
import { dbReady, listBookings } from "@/lib/db";
import { isDue, isLate } from "@/lib/leads/format";
import Danas from "@/components/leads/Danas";
import { callQueue } from "@/lib/leads/views";

const CALL_TYPES = ["nije_se_javio", "zainteresovan", "nije_zainteresovan", "zakazan_call", "poslana_ponuda"];

export default async function TodayPage({ searchParams }: { searchParams: { b?: string } }) {
  if (searchParams.b) redirect(`/admin/termini?b=${encodeURIComponent(searchParams.b)}`);
  if (!storeReady())
    return <p className="m-8 rounded-lg border border-line px-4 py-3 text-sm text-fg-2">Baza nije podešena. Na Vercelu poveži Upstash Redis (Storage), pa osvježi stranicu.</p>;
  const [leads, activities, bookings] = await Promise.all([listLeads(), listActivities(undefined, 400), dbReady() ? listBookings().catch(() => []) : Promise.resolve([])]);
  const todayKey = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Sarajevo" }).format(new Date());
  const upcoming = bookings.filter((b) => b.status === "approved" && b.date >= todayKey);
  const termini = { pending: bookings.filter((b) => b.status === "pending").length, next: upcoming[0] ? { id: upcoming[0].id, name: upcoming[0].name, date: upcoming[0].date, time: upcoming[0].time } : null };
  const open = leads.filter((l) => l.stage !== "dobijen" && l.stage !== "odbio");
  const due = open.filter((l) => isDue(l.nextFollowUp)).sort((a, b) => (a.nextFollowUp ?? "").localeCompare(b.nextFollowUp ?? ""));
  const late = due.filter((l) => isLate(l.nextFollowUp));
  const today = due.filter((l) => !isLate(l.nextFollowUp));
  const fresh = callQueue(leads).filter((l) => l.stage === "novi" && !l.nextFollowUp);
  const weekAgo = Date.now() - 7 * 86400000;
  const callsWeek = activities.filter((a) => CALL_TYPES.includes(a.type) && new Date(a.createdAt).getTime() > weekAgo).length;
  const names = Object.fromEntries(leads.map((l) => [l.id, l.name]));
  return (
    <Danas
      late={late}
      today={today}
      fresh={fresh.slice(0, 8)}
      freshTotal={fresh.length}
      leads={leads}
      activities={activities.slice(0, 8)}
      names={names}
      callsWeek={callsWeek}
      termini={termini}
    />
  );
}
