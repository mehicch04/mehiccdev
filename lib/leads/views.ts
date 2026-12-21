import type { Lead } from "./types";
import { isDue, openStatus } from "./format";

export type ViewKey = "izdvojeni" | "vruce" | "bez-sajta" | "danas" | "sajt";

export const VIEW_TITLE: Record<ViewKey, string> = {
  izdvojeni: "Izdvojeni",
  vruce: "Vruće prilike",
  "bez-sajta": "Bez sajta",
  danas: "Follow up danas",
  sajt: "Sa sajta",
};

const open = (l: Lead) => l.stage !== "dobijen" && l.stage !== "odbio";

export function applyView(leads: Lead[], f: string | undefined | null) {
  if (f === "izdvojeni") return leads.filter((l) => l.stage === "izdvojen");
  if (f === "vruce") return leads.filter((l) => open(l) && l.score >= 55);
  if (f === "bez-sajta") return leads.filter((l) => open(l) && (!l.signals.hasWebsite || l.signals.socialOnly));
  if (f === "sajt") return leads.filter((l) => open(l) && l.source === "sajt");
  if (f === "danas") return leads.filter((l) => open(l) && isDue(l.nextFollowUp));
  return leads;
}

export function callQueue(leads: Lead[]) {
  const o = leads.filter((l) => open(l) && l.phone);
  const inbound = (l: Lead) => (l.source === "sajt" && l.stage === "novi" ? 0 : 1);
  const due = o.filter((l) => isDue(l.nextFollowUp)).sort((a, b) => inbound(a) - inbound(b) || (a.nextFollowUp ?? "").localeCompare(b.nextFollowUp ?? ""));
  const now = Date.now();
  const openRank = (l: Lead) => (openStatus(l.hours, now)?.open === false ? 1 : 0);
  const picked = o.filter((l) => l.stage === "izdvojen" && !isDue(l.nextFollowUp)).sort((a, b) => openRank(a) - openRank(b) || b.score - a.score);
  const fresh = o.filter((l) => l.stage === "novi" && !l.nextFollowUp).sort((a, b) => openRank(a) - openRank(b) || b.score - a.score);
  return [...due, ...picked, ...fresh];
}
