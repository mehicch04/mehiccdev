import type { StaticImageData } from "next/image";
import type { TradeId } from "./trades";
import ordD from "./img/ord-d-bs.webp"; import ordM from "./img/ord-m-bs.webp"; import ordDe from "./img/ord-d-en.webp"; import ordMe from "./img/ord-m-en.webp";
import salD from "./img/sal-d-bs.webp"; import salM from "./img/sal-m-bs.webp"; import salDe from "./img/sal-d-en.webp"; import salMe from "./img/sal-m-en.webp";
import resD from "./img/res-d-bs.webp"; import resM from "./img/res-m-bs.webp"; import resDe from "./img/res-d-en.webp"; import resMe from "./img/res-m-en.webp";
import apaD from "./img/apa-d-bs.webp"; import apaM from "./img/apa-m-bs.webp"; import apaDe from "./img/apa-d-en.webp"; import apaMe from "./img/apa-m-en.webp";
import shoD from "./img/sho-d-bs.webp"; import shoM from "./img/sho-m-bs.webp"; import shoDe from "./img/sho-d-en.webp"; import shoMe from "./img/sho-m-en.webp";
import obrD from "./img/obr-d-bs.webp"; import obrM from "./img/obr-m-bs.webp"; import obrDe from "./img/obr-d-en.webp"; import obrMe from "./img/obr-m-en.webp";
import racD from "./img/rac-d.webp"; import racM from "./img/rac-m.webp";

type Pair = [desk: StaticImageData, phone: StaticImageData];
export const SCREENS: Record<"bs" | "en", Record<TradeId, Pair>> = {
  bs: { ord: [ordD, ordM], sal: [salD, salM], res: [resD, resM], apa: [apaD, apaM], sho: [shoD, shoM], obr: [obrD, obrM], rac: [racD, racM] },
  en: { ord: [ordDe, ordMe], sal: [salDe, salMe], res: [resDe, resMe], apa: [apaDe, apaMe], sho: [shoDe, shoMe], obr: [obrDe, obrMe], rac: [racD, racM] },
};
