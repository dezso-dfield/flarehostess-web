import { Hero } from "./components/Hero";
import { ProcessSection } from "./components/ProcessSection";
import { RolesShowcase } from "./components/RolesShowcase";
import { ComparisonSection } from "./components/ComparisonSection";
import { WorkGallery } from "./components/WorkGallery";
import { GuaranteeSection } from "./components/GuaranteeSection";
import { FaqSection } from "./components/FaqSection";
import { PartnersSection } from "./components/PartnersSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CtaSection } from "./components/CtaSection";
import { StickyMobileCta } from "./components/StickyMobileCta";
import type { Metadata } from "next";
import Script from "next/script";
import { testimonials } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Rendezvény-személyzet Budapesten | Flare Hostess",
  description:
    "Hostess, felszolgáló, bartender és promóter Budapest és Pest megye rendezvényeire. Ajánlat 24 órán belül, dedikált koordinátorral. 5,0 Google értékelés.",
};

const homeFaqs = [
  {
    question: "Milyen rendezvényekre biztosítotok hostess csapatot?",
    answer:
      "Céges eseményekre, kiállításokra, konferenciákra, VIP fogadásokra, termékbemutatókra és promóciós aktivációkra egyaránt biztosítunk prémium hostess csapatot Budapest és Pest megye területén.",
  },
  {
    question: "Mennyi idő előtt érdemes ajánlatot kérni?",
    answer:
      "Lehetőség szerint a rendezvény előtt legalább 7-14 nappal, de sürgős esetben 24 órán belül is tudunk megoldást ajánlani a szabad kapacitásaink függvényében.",
  },
  {
    question: "Milyen területeken dolgoztok?",
    answer:
      "Elsősorban Budapest és Pest megye területén szolgálunk, de egyedi megállapodás alapján az ország bármely pontján is vállalunk munkát.",
  },
  {
    question: "Beszélnek a hostessek idegen nyelveket?",
    answer:
      "Igen, csapatunk tagjai magabiztosan kommunikálnak angolul, és több kolléga beszél német, olasz vagy francia nyelven is nemzetközi rendezvényekhez.",
  },
];

// Trimmed further from 6 → 4 sections. The hero itself now carries
// the inline capture form + a trust-numbers strip, so Stats and
// Process were double-signalling. What remains is a straight line:
//   Hero (headline · form · phone · numbers) → Partners → Testimonials → CTA
// A sticky mobile CTA bar keeps the primary action reachable during scroll.
export default function HomePage() {
  return (
    <div
      className="page-grid home-page-premium"
      style={{ display: "flex", flexDirection: "column", gap: "40px", paddingBottom: "40px" }}
    >

      <Hero />

      {/* Below-fold anchor: gives scrollers immediate reason to keep going.
          Three-step process visible right after the hero cta. */}
      <ProcessSection />

      {/* Photography block, navy. The site's only large images —
          the market leaders sell staffing with rooms, not paragraphs. */}
      <RolesShowcase />

      {/* Voices first: warm social proof close to the fold, before logos.
          Higher-converting order than logos-first. */}
      {/* Editorial photo bento — the atmosphere sell. */}
      <WorkGallery />

      <TestimonialsSection />

      {/* Answers the buyer's real objection: why not just do it myself. */}
      <ComparisonSection />

      {/* Who trusts us ,  logo garden */}
      <GuaranteeSection />

      

      {/* Renders the same array the FAQPage JSON-LD is built from, so the

          markup and the schema cannot drift apart. */}

      <FaqSection faqs={homeFaqs} />

      

      <PartnersSection />

      {/* Close */}
      <CtaSection />

      {/* Mobile-only sticky CTA */}
      <StickyMobileCta />
    </div>
  );
}
