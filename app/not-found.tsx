import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { NotFoundPage } from "@/components/pages/NotFoundPage";

export const metadata: Metadata = { title: { absolute: "Stranica nije pronađena | mehiccdev" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="hm">
      <Navbar />
      <NotFoundPage />
      <Footer />
    </div>
  );
}
