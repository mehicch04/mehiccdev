import type { Metadata } from "next";
import { MaximumCaseStudy } from "@/components/portfolio/MaximumCaseStudy";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const PAGE_URL = "https://mehiccdev.com/maximum";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehiccdev.com"),
  title: { absolute: "Maximum Rent a Car: stari i novi sajt | mehiccdev" },
  description:
    "Rent a car iz Mostara s novim sajtom i panelom za rezervacije. Stari sajt se na telefonu otvarao 21,6 sekundi, novi se otvara za 3,2.",
  keywords: [
    "maximum rent a car",
    "rezervacioni sistem rent a car",
    "web aplikacija za iznajmljivanje vozila",
    "mehiccdev",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Maximum Rent a Car: stari i novi sajt | mehiccdev",
    description: "Rent a car iz Mostara s novim sajtom i panelom za rezervacije. Stari sajt se na telefonu otvarao 21,6 sekundi, novi se otvara za 3,2.",
    url: PAGE_URL,
    siteName: "mehiccdev",
    locale: "bs_BA",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maximum Rent a Car: stari i novi sajt | mehiccdev",
    description: "Rent a car iz Mostara s novim sajtom i panelom za rezervacije. Stari sajt se na telefonu otvarao 21,6 sekundi, novi se otvara za 3,2.",
  },
  robots: { index: true, follow: true },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: "Maximum Rent a Car",
  headline: "Maximum Rent a Car: stari i novi sajt",
  description: "Rent a car iz Mostara s novim sajtom i panelom za rezervacije. Stari sajt se na telefonu otvarao 21,6 sekundi, novi se otvara za 3,2.",
  url: PAGE_URL,
  author: { "@type": "Organization", name: "mehiccdev", url: "https://mehiccdev.com" },
  inLanguage: ["bs", "en"],
};

export default function MaximumCaseStudyPage() {
  return (
    <div className="hm">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar />
      <MaximumCaseStudy />
      <Footer />
    </div>
  );
}
