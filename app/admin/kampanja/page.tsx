import KampanjaPanel from "@/components/leads/Kampanja";
import { DEFAULT } from "@/lib/kampanja";
import { getKampanjaFresh } from "@/lib/kampanjaDb";

export default async function Page() {
  return <KampanjaPanel start={await getKampanjaFresh().catch(() => DEFAULT)} />;
}
