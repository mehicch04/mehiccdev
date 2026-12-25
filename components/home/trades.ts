import type { Kind } from "@/components/sections/PlanCards";

export type TradeId = "ord" | "sal" | "res" | "apa" | "sho" | "obr" | "rac";
type Text = { tab: string; h: string; p: string; get: [string, string, string]; alt: string };
export type Trade = { id: TradeId; kind: Kind; plan: number; bs: Text; en: Text };

export const TRADES: Trade[] = [
  {
    id: "ord", kind: "app", plan: 1,
    bs: { tab: "Ordinacija", h: "Pacijenti zakazuju sami.", p: "Izaberu slobodan termin i dok je ordinacija zatvorena, a vi ga potvrdite jednim klikom.", get: ["Nikad dupli termin", "Potvrda na mail i WhatsApp", "Posebne uloge za doktora i osoblje"], alt: "Primjer sajta stomatološke ordinacije s izborom termina" },
    en: { tab: "Clinic", h: "Patients book on their own.", p: "They pick a free slot even when the clinic is closed, and you confirm it in one click.", get: ["No double bookings", "Confirmation by email and WhatsApp", "Separate roles for doctor and staff"], alt: "Example of a dental clinic website with appointment booking" },
  },
  {
    id: "sal", kind: "app", plan: 1,
    bs: { tab: "Salon", h: "Raspored se puni dok radite.", p: "Svako od vas ima svoju kolonu, a klijenti zakazuju i u ponoć, bez poziva usred posla.", get: ["Raspored cijelog tima na jednom ekranu", "Potvrda jednim klikom", "Obavijest za svaki novi termin"], alt: "Primjer rasporeda termina u salonu" },
    en: { tab: "Salon", h: "The schedule fills up while you work.", p: "Everyone on the team has a column, and clients book at midnight too, with no calls in the middle of a job.", get: ["The whole team's schedule on one screen", "Confirm in one click", "An alert for every new booking"], alt: "Example of a salon appointment schedule" },
  },
  {
    id: "res", kind: "web", plan: 2,
    bs: { tab: "Restoran", h: "Meni koji sami mijenjate.", p: "Novu cijenu ili jelo dana upišete za minut, s telefona. Gosti pošalju rezervaciju bez zvanja.", get: ["Meni s cijenama na tri jezika", "Rezervacija stola s telefona", "Bolja pozicija na Googleu"], alt: "Primjer sajta restorana s menijem i rezervacijom stola" },
    en: { tab: "Restaurant", h: "A menu you edit yourself.", p: "Add a new price or a dish of the day in a minute, from your phone. Guests book a table without calling.", get: ["Menu with prices in three languages", "Table booking from a phone", "Better ranking on Google"], alt: "Example of a restaurant website with a menu and table booking" },
  },
  {
    id: "apa", kind: "app", plan: 1,
    bs: { tab: "Apartmani", h: "Rezervacije bez provizije.", p: "Gost vidi slobodne dane i cijenu, a upit stiže pravo vama. Bez posrednika koji uzima svoj dio.", get: ["Kalendar slobodnih dana", "Cijena se računa sama", "Do četiri jezika za strane goste"], alt: "Primjer sajta za apartmane s kalendarom slobodnih dana" },
    en: { tab: "Apartments", h: "Bookings with no commission.", p: "Guests see free dates and the price, and the request comes straight to you, with no middleman taking a cut.", get: ["Calendar of free dates", "The price is calculated for you", "Up to four languages for foreign guests"], alt: "Example of an apartment website with an availability calendar" },
  },
  {
    id: "sho", kind: "app", plan: 2,
    bs: { tab: "Prodavnica", h: "Kupac plati, vi spakujete.", p: "Proizvodi, korpa i kartično plaćanje na jednom mjestu. Narudžba vas čeka u panelu, spremna za slanje.", get: ["Plaćanje karticom", "Proizvode i cijene mijenjate sami", "Rutinski poslovi se rade sami"], alt: "Primjer web prodavnice s korpom" },
    en: { tab: "Shop", h: "The customer pays, you pack.", p: "Products, cart and card payment in one place. The order waits in your panel, ready to ship.", get: ["Card payment", "Edit products and prices yourself", "Routine work done automatically"], alt: "Example of an online shop with a cart" },
  },
  {
    id: "obr", kind: "web", plan: 0,
    bs: { tab: "Obrt", h: "Nađu vas i odmah zovu.", p: "Jedna stranica s uslugama, lokacijom i dugmetom za poziv. Gotova za desetak dana.", get: ["Dugme za poziv i WhatsApp", "Google mapa i radno vrijeme", "Domena i sigurna veza podešeni"], alt: "Primjer sajta vodoinstalatera s dugmetom za poziv" },
    en: { tab: "Trades", h: "They find you and call.", p: "One page with your services, location and a call button. Ready in about ten days.", get: ["Call and WhatsApp buttons", "Google map and opening hours", "Domain and secure connection set up"], alt: "Example of a plumber's website with a call button" },
  },
  {
    id: "rac", kind: "rc", plan: 0,
    bs: { tab: "Rent a car", h: "Cijela flota na jednom ekranu.", p: "Gosti biraju auto na svom jeziku, a vi rezervacije, ugovore i kazne vodite iz jednog kalendara.", get: ["Upiti stižu i kad je sve zauzeto", "Vozila i cijene mijenjate sami", "Mail vama i potvrda gostu odmah"], alt: "Kalendar flote u sistemu Fast & Furious, sa testnim unosima" },
    en: { tab: "Car rental", h: "The whole fleet on one screen.", p: "Guests pick a car in their language, and you run bookings, contracts and fines from one calendar.", get: ["Requests arrive even when every car is booked", "You change cars and prices yourself", "Email to you and confirmation to the guest, instantly"], alt: "Fleet calendar in the Fast & Furious system, with test entries" },
  },
];
