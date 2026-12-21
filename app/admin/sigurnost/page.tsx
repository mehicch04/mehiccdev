import Sigurnost from "@/components/leads/Sigurnost";
import { SESSION_DAYS } from "@/lib/adminAuth";

export default function Page() {
  return <Sigurnost days={SESSION_DAYS} />;
}
