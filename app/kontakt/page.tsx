import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ContactPage } from "@/components/pages/ContactPage";

const PAGE_URL = "https://mehiccdev.com/kontakt";
const TITLE = "Kontakt: pišite nam ili nazovite | mehiccdev";
const DESC = "WhatsApp, telefon, email ili forma. Odgovaramo u roku od 24 sata, najčešće istog dana. Web studio iz Mostara, za firme iz cijelog regiona.";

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
      <ContactPage />
      <Footer />
    </div>
  );
}
