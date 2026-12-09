import type { Metadata } from "next";
import { FastFuriousCaseStudy } from "@/components/portfolio/FastFuriousCaseStudy";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const PAGE_URL = "https://mehiccdev.com/fast-furious";
const TITLE = "Fast & Furious Rent a Car: case study | mehiccdev";
const DESC =
  "Sistem za rent a car kod aerodroma Banja Luka s 35 automobila: online upiti na tri jezika, kalendar cijele flote, pretraga kazni po tablicama i nalozi za radnike.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehiccdev.com"),
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "fast and furious rent a car",
    "rent a car banja luka",
    "case study rent a car sistem",
    "kalendar flote rent a car",
    "rezervacioni sistem rent a car",
    "web aplikacija za iznajmljivanje vozila",
    "mehiccdev",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: "mehiccdev",
    locale: "bs_BA",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
  },
  robots: { index: true, follow: true },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: "Fast & Furious Rent a Car",
  headline: "Fast & Furious Rent a Car: case study",
  description: DESC,
  url: PAGE_URL,
  image: "https://mehiccdev.com/portfolio/ff-hero.webp",
  about: { "@type": "AutoRental", name: "Fast & Furious Rent a Car", url: "https://ff-rentacar.com", address: { "@type": "PostalAddress", streetAddress: "Mahovljani bb", postalCode: "78250", addressLocality: "Laktaši", addressCountry: "BA" } },
  author: { "@type": "Organization", name: "mehiccdev", url: "https://mehiccdev.com" },
  inLanguage: ["bs", "en"],
};

export default function FastFuriousCaseStudyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar />
      <FastFuriousCaseStudy />
      <Footer />
    </>
  );
}
