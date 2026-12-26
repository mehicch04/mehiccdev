import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const PAGE_URL = "https://mehiccdev.com/portfolio";
const DESC = "Sajtovi, web aplikacije i dizajn za rent a car, medicinu, fitnes i online casino. Tri projekta su završena i možete ih otvoriti odmah.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehiccdev.com"),
  title: { absolute: "Radovi: sajtovi i web aplikacije | mehiccdev" },
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: "Radovi: sajtovi i web aplikacije | mehiccdev", description: DESC, url: PAGE_URL, siteName: "mehiccdev", locale: "bs_BA", type: "website" },
  twitter: { card: "summary_large_image", title: "Radovi: sajtovi i web aplikacije | mehiccdev", description: DESC },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <div className="hm">
      <Navbar />
      <PortfolioPage />
      <Footer />
    </div>
  );
}
