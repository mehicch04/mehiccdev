"use client";

import { Instagram, Linkedin } from "lucide-react";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { Logo } from "@/components/ui/Logo";
import { EmailLink } from "@/components/ui/EmailLink";
import { PHONE_DIAL, PHONE_DISPLAY } from "@/lib/contact";

const INSTAGRAM = "https://www.instagram.com/mehiccdev";
const TEAM = [
  { name: "Bakir Mehić", email: "bakir.mehic@mehiccdev.com", linkedin: "https://www.linkedin.com/in/bakir-mehic-qa-engineer/" },
  { name: "Nedim Kupusija", email: "nedim.kupusija@mehiccdev.com", linkedin: "https://www.linkedin.com/in/nedim-kupusija-4632a533b/" },
];

const T = {
  bs: {
    tagline: "Sajtovi, aplikacije i marketing. Studio iz Mostara, za firme iz cijelog regiona.",
    pages: "Stranice", work: "Radovi", contact: "Kontakt",
    roles: ["razvoj i dizajn", "marketing i mreže"],
    nav: [
      { label: "Usluge", href: "/#usluge" },
      { label: "Rent a car sistem", href: "/rjesenja/rent-a-car" },
      { label: "Cjenovnik", href: "/cjenovnik" },
      { label: "O nama", href: "/o-nama" },
      { label: "Kontakt", href: "/kontakt" },
      { label: "Zakažite poziv", href: "/zakazi" },
    ],
    jobs: [
      { label: "Svi projekti", href: "/portfolio" },
      { label: "Fast & Furious Rent a Car", href: "/fast-furious" },
      { label: "Maximum Rent a Car", href: "/maximum" },
      { label: "Platforma za nekretnine", href: "/flagship" },
    ],
    rights: "Sva prava zadržana.",
  },
  en: {
    tagline: "Websites, apps and marketing. A studio from Mostar, for companies across the region.",
    pages: "Pages", work: "Work", contact: "Contact",
    roles: ["development and design", "marketing and social media"],
    nav: [
      { label: "Services", href: "/#usluge" },
      { label: "Car rental system", href: "/rjesenja/rent-a-car" },
      { label: "Pricing", href: "/cjenovnik" },
      { label: "About", href: "/o-nama" },
      { label: "Contact", href: "/kontakt" },
      { label: "Book a call", href: "/zakazi" },
    ],
    jobs: [
      { label: "All projects", href: "/portfolio" },
      { label: "Fast & Furious Rent a Car", href: "/fast-furious" },
      { label: "Maximum Rent a Car", href: "/maximum" },
      { label: "Real estate platform", href: "/flagship" },
    ],
    rights: "All rights reserved.",
  },
} as const;

export function Footer() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];

  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-g">
          <div>
            <a href="/" className="inline-flex" aria-label="mehiccdev">
              <Logo variant="dark" className="h-6 w-auto" mark markClassName="h-10 w-auto" />
            </a>
            <p>{d.tagline}</p>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="ft-i"><Instagram size={18} aria-hidden /> @mehiccdev</a>
          </div>
          <nav aria-label={d.pages}>
            <h2>{d.pages}</h2>
            <ul>{d.nav.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </nav>
          <nav aria-label={d.work}>
            <h2>{d.work}</h2>
            <ul>{d.jobs.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </nav>
          <div className="ft-c">
            <h2>{d.contact}</h2>
            {TEAM.map((m, i) => (
              <div key={m.email}>
                <p><b>{m.name}</b>, {d.roles[i]}</p>
                <p className="ft-m">
                  <EmailLink email={m.email}>{m.email}</EmailLink>
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name}, LinkedIn`}><Linkedin size={17} aria-hidden /></a>
                </p>
              </div>
            ))}
            <a href={`tel:${PHONE_DIAL}`}>{PHONE_DISPLAY}</a>
          </div>
        </div>
        <div className="ft-b">
          <p>© {new Date().getFullYear()} mehiccdev, Mostar. {d.rights}</p>
        </div>
      </div>
    </footer>
  );
}
