import type { StaticImageData } from "next/image";
import type { TradeId } from "./trades";
import ordD from "./img/ord-d-bs.webp"; import ordS from "./img/ord-d-bs-s.webp"; import ordM from "./img/ord-m-bs.webp";
import ordDe from "./img/ord-d-en.webp"; import ordSe from "./img/ord-d-en-s.webp"; import ordMe from "./img/ord-m-en.webp";
import salD from "./img/sal-d-bs.webp"; import salS from "./img/sal-d-bs-s.webp"; import salM from "./img/sal-m-bs.webp";
import salDe from "./img/sal-d-en.webp"; import salSe from "./img/sal-d-en-s.webp"; import salMe from "./img/sal-m-en.webp";
import resD from "./img/res-d-bs.webp"; import resS from "./img/res-d-bs-s.webp"; import resM from "./img/res-m-bs.webp";
import resDe from "./img/res-d-en.webp"; import resSe from "./img/res-d-en-s.webp"; import resMe from "./img/res-m-en.webp";
import apaD from "./img/apa-d-bs.webp"; import apaS from "./img/apa-d-bs-s.webp"; import apaM from "./img/apa-m-bs.webp";
import apaDe from "./img/apa-d-en.webp"; import apaSe from "./img/apa-d-en-s.webp"; import apaMe from "./img/apa-m-en.webp";
import shoD from "./img/sho-d-bs.webp"; import shoS from "./img/sho-d-bs-s.webp"; import shoM from "./img/sho-m-bs.webp";
import shoDe from "./img/sho-d-en.webp"; import shoSe from "./img/sho-d-en-s.webp"; import shoMe from "./img/sho-m-en.webp";
import obrD from "./img/obr-d-bs.webp"; import obrS from "./img/obr-d-bs-s.webp"; import obrM from "./img/obr-m-bs.webp";
import obrDe from "./img/obr-d-en.webp"; import obrSe from "./img/obr-d-en-s.webp"; import obrMe from "./img/obr-m-en.webp";
import racD from "./img/rac-d.webp"; import racS from "./img/rac-d-s.webp"; import racM from "./img/rac-m.webp";
import racDe from "./img/rac-d-en.webp"; import racSe from "./img/rac-d-en-s.webp";

type Set3 = [desk: StaticImageData, phone: StaticImageData, small: StaticImageData];
export const SCREENS: Record<"bs" | "en", Record<TradeId, Set3>> = {
  bs: { ord: [ordD, ordM, ordS], sal: [salD, salM, salS], res: [resD, resM, resS], apa: [apaD, apaM, apaS], sho: [shoD, shoM, shoS], obr: [obrD, obrM, obrS], rac: [racD, racM, racS] },
  en: { ord: [ordDe, ordMe, ordSe], sal: [salDe, salMe, salSe], res: [resDe, resMe, resSe], apa: [apaDe, apaMe, apaSe], sho: [shoDe, shoMe, shoSe], obr: [obrDe, obrMe, obrSe], rac: [racDe, racM, racSe] },
};
