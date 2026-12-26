import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Booking } from "@/components/sections/Booking";
import { Footer } from "@/components/sections/Footer";

const PAGE_URL = "https://mehiccdev.com/zakazi";
const DESC = "Izaberite dan i vrijeme. Poziv je besplatan, traje 30 minuta, a na kraju znate okvirnu cijenu i rok za vaš sajt ili web aplikaciju.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehiccdev.com"),
  title: { absolute: "Zakažite besplatan poziv od 30 minuta | mehiccdev" },
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: "Zakažite besplatan poziv od 30 minuta | mehiccdev", description: DESC, url: PAGE_URL, siteName: "mehiccdev", locale: "bs_BA", type: "website" },
  twitter: { card: "summary_large_image", title: "Zakažite besplatan poziv od 30 minuta | mehiccdev", description: DESC },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <div className="hm">
      <Navbar />
      <main className="zk">
        <Booking first />
      </main>
      <Footer />
    </div>
  );
}
