import type { Lead, ScoredPlace } from "./types";
import { OFFER, nicheByKey } from "./config";

export type Pitch = {
  opener: string;
  hook: string;
  questions: string[];
  close: string;
  objections: { q: string; a: string }[];
  followUp: string;
};

const reviewsBit = (p: ScoredPlace) =>
  p.reviews >= 20 ? `Vidim da imate ${p.reviews} recenzija na Googleu${p.rating ? ` i ocjenu ${p.rating.toFixed(1)}` : ""}, ` : "Našao sam vas na Google mapi, ";

export function buildPitch(p: ScoredPlace | Lead): Pitch {
  const niche = nicheByKey(p.niche);
  const rac = niche.key === "rent-a-car";
  const top = p.reasons[0]?.key;
  const what = rac ? "sajtove i sisteme za rezervacije za rent a carove" : "sajtove i web aplikacije za firme";
  const proof = rac ? " Zadnji smo radili za Fast & Furious na aerodromu Banja Luka." : "";

  if ((p as Lead).source === "sajt") {
    const l = p as Lead;
    return {
      opener: `Dobar dan, ovdje ${OFFER.fullName} iz studija ${OFFER.studio}. Javljam se jer ste nam poslali upit preko sajta. Imate li par minuta?`,
      hook: `Pogledao sam vaš upit${l.fleetSize ? ` za flotu od oko ${l.fleetSize} vozila` : ""}. Htio bih čuti kako sada radite, pa da vam predložim rješenje koje odgovara baš vama.`,
      questions: rac
        ? ["Kako vam sad stižu rezervacije?", "Koliko vozila i lokacija imate?", "Do kada biste htjeli da sistem radi?", "Imate li već domen i sajt?"]
        : ["Šta vam je najvažnije da novi sajt radi?", "Do kada vam treba?", "Imate li već domen, logo i tekstove?"],
      close: "Mogu vam za 15 minuta pokazati primjer uživo i reći tačnu cijenu. Kad vam odgovara?",
      objections: [],
      followUp: `Pozdrav, ${OFFER.name} iz studija ${OFFER.studio}. Hvala na upitu preko sajta. Kad vam odgovara da se čujemo 15 minuta? ${OFFER.phone}`,
    };
  }

  const opener = `Dobar dan, ovdje ${OFFER.fullName} iz studija ${OFFER.studio} iz Mostara. Pravimo ${what}.${proof} Imate li dvije minute?`;

  const hooks: Record<string, string> = {
    "no-site": `${reviewsBit(p)}ali nemate sajt. Ljudi koji vas nađu na mapi ne mogu vidjeti ${rac ? "vozila ni cijene, ni poslati upit" : "ponudu ni poslati upit"}, pa zovu konkurenciju koja to ima.`,
    "social-only": `${reviewsBit(p)}a kao sajt imate samo Facebook ili Instagram. Gost odatle teško vidi ${rac ? "koja su vozila slobodna" : "ponudu"} i ne može poslati upit u par klikova.`,
    broken: `Pokušao sam otvoriti vaš sajt i ne otvara se. Svaki gost koji klikne na njega s Google mape sad vidi grešku.`,
    "no-booking": `Pogledao sam vaš sajt. Lijepo je predstavljeno, ali gost ne može sam izabrati datume i poslati rezervaciju, nego mora zvati ili pisati.`,
    "not-mobile": `Pogledao sam vaš sajt na mobitelu i nije prilagođen. Većina gostiju vas traži upravo s telefona.`,
    slow: `Izmjerio sam brzinu vašeg sajta na mobitelu i dosta je spor. Google takve sajtove gura niže, a gosti odustanu prije nego se otvori.`,
    "slow-load": `Vaš sajt se dugo otvara, a gosti na mobitelu obično ne čekaju duže od par sekundi.`,
    "no-en": `Pogledao sam vaš sajt i nema verziju na engleskom, a dobar dio ${rac ? "gostiju koji iznajmljuju auto" : "vaših gostiju"} su stranci i dijaspora.`,
  };
  const hook = hooks[top ?? ""] ?? `${reviewsBit(p)}i htio sam vam pokazati kako bi upiti mogli stizati sami, bez prepisivanja iz poruka.`;

  const questions = rac
    ? [
        "Kako vam sad stižu rezervacije? Telefonom, WhatsAppom ili preko platformi?",
        "Koliko vozila imate u floti?",
        "Ko vodi kalendar, i desi li se da isto vozilo date dvojici?",
        "Radite li preko Rentalcarsa ili Bookinga, i koliku proviziju dajete?",
      ]
    : [
        "Kako vam sad stižu upiti i narudžbe?",
        "Šta vam oduzima najviše vremena u svakodnevnom radu?",
        "Imate li nekoga ko vam vodi sajt i društvene mreže?",
      ];

  const close = rac
    ? "Mogu vam za 15 minuta pokazati sistem uživo, na primjeru vaše flote. Odgovara li vam sutra ili prekosutra?"
    : "Mogu vam za 15 minuta pokazati šta smo radili za slične firme. Kad vam odgovara, sutra ili prekosutra?";

  const objections = [
    {
      q: "Nemam sad vremena",
      a: "Razumijem. Kad da vas nazovem, sutra prije podne ili poslijepodne? Zapisujem.",
    },
    {
      q: "Koliko to košta?",
      a: rac
        ? `Rent a car sistem je od ${OFFER.rentACarFrom}, jednokratno. Nema naše mjesečne pretplate, hosting je ${OFFER.hosting}. Tačnu cijenu kažem kad vidim koliko vozila imate.`
        : `Sajt je od ${OFFER.siteFrom}, web aplikacija od ${OFFER.appFrom}, jednokratno. Hosting je ${OFFER.hosting}.`,
    },
    {
      q: "Već imamo sajt",
      a: "Super, onda vam ne treba novi sajt, nego da vam upiti stižu sami. Pokažem vam za 15 minuta razliku pa vi odlučite.",
    },
    ...(rac
      ? [
          {
            q: "Radimo preko Bookinga i Rentalcarsa",
            a: "To je odlično za vidljivost, ali na svaku rezervaciju dajete proviziju. Gost koji vas nađe na Googleu može rezervisati direktno kod vas, a sve stiže u isti kalendar.",
          },
        ]
      : []),
    {
      q: "Pošaljite na mail",
      a: "Može, na koji mail? Poslaću vam kratko s primjerom, pa vas nazovem u četvrtak da čujem šta mislite.",
    },
    {
      q: "Nije mi to sad potrebno",
      a: "U redu, hvala vam na vremenu. Mogu li vam se javiti pred sezonu?",
    },
  ];

  const followUp = rac
    ? `Pozdrav, ${OFFER.name} iz studija ${OFFER.studio}, razgovarali smo telefonom. Evo primjera sistema koji smo radili za Fast & Furious Rent a Car: ff-rentacar.com. Gost sam bira vozilo i datume, a vama upit stiže na telefon i potvrđujete jednim klikom. Ako želite, pokažem vam uživo za 15 minuta. ${OFFER.phone}`
    : `Pozdrav, ${OFFER.name} iz studija ${OFFER.studio}, razgovarali smo telefonom. Naše radove možete vidjeti na mehiccdev.com. Ako želite, pokažem vam uživo za 15 minuta šta bismo mogli napraviti za vas. ${OFFER.phone}`;

  return { opener, hook, questions, close, objections, followUp };
}
