import { Navbar }     from "@/components/sections/Navbar";
import { HeroMost }   from "@/components/sections/HeroMost";
import { Clients }    from "@/components/sections/Clients";
import { HomeWork }   from "@/components/sections/HomeWork";
import { HomeServices } from "@/components/sections/HomeServices";
import { Process }    from "@/components/sections/Process";
import { HomePlans } from "@/components/sections/HomePlans";
import { Faq }        from "@/components/sections/Faq";
import { Booking }    from "@/components/sections/Booking";
import { Footer }     from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar overDark />
      <HeroMost />
      <Clients />
      <HomeWork />
      <HomeServices />
      <Process />
      <HomePlans />
      <Faq />
      <Booking />
      <Footer />
    </main>
  );
}
