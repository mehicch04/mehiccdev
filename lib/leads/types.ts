import type { Period } from "./format";

export type Stage = "novi" | "izdvojen" | "kontaktiran" | "call" | "ponuda" | "dobijen" | "odbio";

export type Signals = {
  hasWebsite: boolean;
  socialOnly: boolean;
  reachable: boolean;
  https: boolean;
  mobileReady: boolean;
  onlineBooking: boolean;
  languages: string[];
  copyrightYear: number | null;
  builder: string | null;
  loadMs: number | null;
  speedScore: number | null;
  email?: string | null;
  fleetGuess?: number | null;
  siteFound?: boolean;
};

export type Reason = {
  key: string;
  label: string;
  points: number;
  tone: "hot" | "warm" | "info";
};

export type Place = {
  placeId: string;
  name: string;
  address: string;
  city: string;
  phone: string | null;
  website: string | null;
  mapsUrl: string;
  rating: number | null;
  reviews: number;
  lastReview?: string | null;
  open: boolean;
  hours: Period[] | null;
};

export type ScoredPlace = Place & {
  niche: string;
  signals: Signals;
  score: number;
  reasons: Reason[];
};

export type Lead = ScoredPlace & {
  id: string;
  stage: Stage;
  contactName: string | null;
  email: string | null;
  fleetSize: number | null;
  dealValue: number | null;
  nextFollowUp: string | null;
  lastContactAt: string | null;
  attempts: number;
  source?: "google" | "sajt";
  origin?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ActivityType =
  | "nije_se_javio"
  | "zainteresovan"
  | "nije_zainteresovan"
  | "zakazan_call"
  | "poslana_ponuda"
  | "dobijen"
  | "biljeska"
  | "faza";

export type Activity = {
  id: string;
  leadId: string;
  type: ActivityType;
  note: string | null;
  createdAt: string;
};
