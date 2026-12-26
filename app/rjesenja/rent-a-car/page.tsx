import type { Metadata } from "next";
import { COPY } from "@/components/rjesenja/rentACarCopy";
import { RentACarSections } from "@/components/rjesenja/RentACarSections";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const PAGE_URL = "https://mehiccdev.com/rjesenja/rent-a-car";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehiccdev.com"),
  title: { absolute: COPY.bs.meta.title },
  description: COPY.bs.meta.description,
  keywords: [
    "rezervacioni sistem rent a car",
    "web aplikacija za rent a car",
    "sistem za iznajmljivanje vozila",
    "software za rent a car",
    "kalendar dostupnosti vozila",
    "car rental booking system",
    "car rental management software",
    "mehiccdev",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: COPY.bs.meta.title,
    description: COPY.bs.meta.description,
    url: PAGE_URL,
    siteName: "mehiccdev",
    locale: "bs_BA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: COPY.bs.meta.title,
    description: COPY.bs.meta.description,
  },
  robots: { index: true, follow: true },
};

const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Rezervacijski sistem za rent a car firme",
  serviceType: "Web aplikacija za iznajmljivanje vozila",
  description: COPY.bs.meta.description,
  url: PAGE_URL,
  provider: {
    "@type": "ProfessionalService",
    name: "mehiccdev",
    url: "https://mehiccdev.com",
    email: "bakir.mehic@mehiccdev.com",
    address: { "@type": "PostalAddress", addressLocality: "Mostar", addressCountry: "BA" },
  },
  areaServed: ["Bosnia and Herzegovina", "Croatia", "Serbia", "Montenegro"],
  availableLanguage: ["bs", "en"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Paketi",
    itemListElement: [["Start", "3 do 9 vozila"], ["Pro", "10 do 20 vozila"], ["Premium", "20+ vozila, više lokacija"]].map(([name, description]) => ({ "@type": "Offer", name, description })),
  },
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: COPY.bs.faq.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function RentACarPage() {
  return (
    <div className="hm">
      <script type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_LD) }} />
      <script type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      <Navbar overDark />
      <RentACarSections />
      <Footer />
    </div>
  );
}
