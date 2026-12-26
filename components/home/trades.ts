import type { Kind } from "@/components/sections/PlanCards";

export type TradeId = "ord" | "sal" | "res" | "apa" | "sho" | "obr" | "rac";
type Text = { tab: string; h: string; p: string; get: [string, string, string]; alt: string; msg: [string, string] };
export type Trade = { id: TradeId; kind: Kind; plan: number; bs: Text; en: Text };

export const TRADES: Trade[] = [
  {
    id: "rac", kind: "rc", plan: 0,
    bs: { tab: "Rent a car", h: "Cijela flota na jednom ekranu.", p: "Gost izabere auto i datume i odmah vidi ukupnu cijenu, a vi rezervacije, ugovore i kazne vodite iz jednog kalendara.", get: ["Upiti stižu i kad je sve zauzeto", "Vozila i cijene mijenjate sami", "Email vama i potvrda gostu odmah"], alt: "Rezervacija automobila na sajtu Fast & Furious i kalendar flote na telefonu, sa testnim unosima", msg: ["Novi upit", "Audi A6, 600 KM"] },
    en: { tab: "Car rental", h: "The whole fleet on one screen.", p: "Guests pick a car and dates and see the total right away, and you run bookings, contracts and fines from one calendar.", get: ["Requests arrive even when every car is booked", "You change cars and prices yourself", "Email to you and confirmation to the guest, instantly"], alt: "Booking a car on the Fast & Furious site and the fleet calendar on a phone, with test entries", msg: ["New request", "Audi A6, €300"] },
  },
  {
    id: "ord", kind: "app", plan: 1,
    bs: { tab: "Ordinacija", h: "Pacijenti zakazuju sami.", p: "Izaberu termin i označe zub koji ih boli, i dok je ordinacija zatvorena. Vi sve vidite na telefonu i potvrdite jednim klikom.", get: ["Nikad dupli termin", "Potvrda na email i WhatsApp", "Posebne uloge za doktora i osoblje"], alt: "Primjer sajta stomatološke ordinacije s izborom zuba i termina, i zahtjev pacijenta na telefonu", msg: ["Novi zahtjev", "Utorak, 9. marta u 10:30"] },
    en: { tab: "Clinic", h: "Patients book on their own.", p: "They pick a time and mark the tooth that hurts, even when the clinic is closed. You see it all on your phone and confirm in one click.", get: ["No double bookings", "Confirmation by email and WhatsApp", "Separate roles for doctor and staff"], alt: "Example of a dental clinic website with tooth and time selection, and the patient request on a phone", msg: ["New request", "Tuesday, 9 March at 10:30"] },
  },
  {
    id: "sal", kind: "app", plan: 1,
    bs: { tab: "Salon", h: "Raspored se puni dok radite.", p: "Klijentica izabere boju, frizerku i termin, i u ponoć, bez poziva usred posla. Vi na telefonu vidite dan cijelog tima.", get: ["Raspored cijelog tima na jednom ekranu", "Potvrda jednim klikom", "Obavijest za svaki novi termin"], alt: "Primjer sajta frizerskog salona s izborom boje kose, i raspored cijelog tima na telefonu", msg: ["Novi termin", "Utorak u 11:00, kod Lejle"] },
    en: { tab: "Salon", h: "The schedule fills up while you work.", p: "Clients pick a colour, a stylist and a time, at midnight too, with no calls in the middle of a job. On your phone you see the whole team's day.", get: ["The whole team's schedule on one screen", "Confirm in one click", "An alert for every new booking"], alt: "Example of a hair salon website with hair colour selection, and the team schedule on a phone", msg: ["New booking", "Tuesday at 11:00 with Lejla"] },
  },
  {
    id: "res", kind: "web", plan: 2,
    bs: { tab: "Restoran", h: "Meni koji sami mijenjate.", p: "Novu cijenu ili jelo dana upišete za minut, a jelo kojeg danas nema isključite jednim dodirom. Gosti sto rezervišu bez zvanja.", get: ["Meni s cijenama na tri jezika", "Rezervacija stola s telefona", "Bolja pozicija na Googleu"], alt: "Primjer sajta restorana s jelima, cijenama i rezervacijom stola, i uređivanje menija na telefonu", msg: ["Nova rezervacija", "Petak u 20:00, 4 osobe"] },
    en: { tab: "Restaurant", h: "A menu you edit yourself.", p: "Add a new price or a dish of the day in a minute, and switch off a dish you are out of in one tap. Guests book a table without calling.", get: ["Menu with prices in three languages", "Table booking from a phone", "Better ranking on Google"], alt: "Example of a restaurant website with dishes, prices and table booking, and menu editing on a phone", msg: ["New booking", "Friday at 20:00, 4 people"] },
  },
  {
    id: "apa", kind: "app", plan: 1,
    bs: { tab: "Apartmani", h: "Rezervacije bez provizije.", p: "Gost izabere dane i odmah vidi ukupnu cijenu, a rezervacija stiže pravo vama. Bez posrednika koji uzima svoj dio.", get: ["Kalendar svakog apartmana na telefonu", "Cijena se računa sama", "Do četiri jezika za strane goste"], alt: "Primjer sajta za luksuzne apartmane s rezervacijom i kalendarom za vlasnika", msg: ["Nova rezervacija", "12. do 17. jula, 1.000 KM"] },
    en: { tab: "Apartments", h: "Bookings with no commission.", p: "Guests pick their dates and see the total right away, and the booking comes straight to you, with no middleman taking a cut.", get: ["A calendar for every apartment on your phone", "The price is calculated for you", "Up to four languages for foreign guests"], alt: "Example of a luxury apartment website with booking and a calendar for the owner", msg: ["New booking", "12 to 17 July, €510"] },
  },
  {
    id: "sho", kind: "app", plan: 2,
    bs: { tab: "Prodavnica", h: "Kupac plati, vi spakujete.", p: "Kupac sam složi proizvod, upiše gravuru i plati karticom. Narudžba vas čeka na telefonu, sa svim što treba napraviti.", get: ["Plaćanje karticom", "Proizvode i cijene mijenjate sami", "Rutinski poslovi se rade sami"], alt: "Primjer web prodavnice bakarnih setova za kafu s gravurom po želji, i narudžbe na telefonu", msg: ["Narudžba je plaćena", "195 KM, gravura Amina"] },
    en: { tab: "Shop", h: "The customer pays, you pack.", p: "The customer builds the product, types an engraving and pays by card. The order waits on your phone, with everything you need to make it.", get: ["Card payment", "Edit products and prices yourself", "Routine work done automatically"], alt: "Example of an online shop for copper coffee sets with custom engraving, and the orders on a phone", msg: ["Order paid", "€100, engraving Amina"] },
  },
  {
    id: "obr", kind: "web", plan: 0,
    bs: { tab: "Obrt", h: "Nađu vas i odmah zovu.", p: "Jedna stranica s uslugama, cijenama i dugmetom za poziv. Slika kvara i adresa stignu vam na WhatsApp prije nego što krenete.", get: ["Dugme za poziv i WhatsApp", "Google mapa i radno vrijeme", "Domena i sigurna veza podešeni"], alt: "Primjer sajta vodoinstalatera s dugmetom za poziv, i slika kvara u poruci na telefonu", msg: ["Nova slika kvara", "Curi ispod sudopera"] },
    en: { tab: "Trades", h: "They find you and call.", p: "One page with your services, prices and a call button. A photo of the fault and the address reach you on WhatsApp before you set off.", get: ["Call and WhatsApp buttons", "Google map and opening hours", "Domain and secure connection set up"], alt: "Example of a plumber's website with a call button, and a photo of the fault in a message on a phone", msg: ["New photo", "Leak under the sink"] },
  },
];
