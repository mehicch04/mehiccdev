import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/home/Hero";
import { Work } from "@/components/home/Work";
import { Offer } from "@/components/home/Offer";
import { Schedule } from "@/components/home/Schedule";
import { People } from "@/components/home/People";
import { Questions } from "@/components/home/Questions";
import { Closing } from "@/components/home/Closing";
import { Booking } from "@/components/sections/Booking";
import { Footer } from "@/components/sections/Footer";
import "./home.css";

export default function HomePage() {
  return (
    <main className="hm min-h-screen">
      <Navbar />
      <Hero />
      <Work />
      <Offer />
      <Schedule />
      <People />
      <Questions />
      <Booking bare />
      <Closing />
      <Footer />
    </main>
  );
}
