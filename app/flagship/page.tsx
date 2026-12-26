import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FlagshipPage } from "@/components/pages/FlagshipPage";

const PAGE_URL = "https://mehiccdev.com/flagship";
const TITLE = "Platforma za nekretnine i agencije | mehiccdev";
const DESC = "Platforma za agencije i vlasnike nekretnina iz regiona: pomoć pri pisanju oglasa, prenos postojećih oglasa i kreditni kalkulator. Izlazi u oktobru 2027.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehiccdev.com"),
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESC, url: PAGE_URL, siteName: "mehiccdev", locale: "bs_BA", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <div className="hm">
      <Navbar />
      <FlagshipPage />
      <Footer />
    </div>
  );
}
