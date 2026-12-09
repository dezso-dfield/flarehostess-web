import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/app/components/PageHero";
import { RolesShowcase } from "@/app/components/RolesShowcase";
import { ComparisonSection } from "@/app/components/ComparisonSection";
import { GuaranteeSection } from "@/app/components/GuaranteeSection";
import { WorkGallery } from "@/app/components/WorkGallery";
import { PartnersSection } from "@/app/components/PartnersSection";
import { FaqSection } from "@/app/components/FaqSection";
import { QuickQuoteForm } from "@/app/components/QuickQuoteForm";
import { CtaSection } from "@/app/components/CtaSection";
import { StickyMobileCta } from "@/app/components/StickyMobileCta";
import { siteConfig } from "@/lib/site";

const PATH = "/cegeknek";

/**
 * The buyer landing page.
 *
 * "Cégeknek" has always been the money link in the nav, but it pointed at
 * /kapcsolat — a contact form. That's an endpoint, not an argument: it asks for
 * the order before making the case for it. This page makes the case (roles →
 * proof → comparison → risk reversal → FAQ) and keeps /kapcsolat as the plain
 * contact route for people who already know what they want.
 */

export const metadata: Metadata = {
  title: "Rendezvény-személyzet cégeknek | Flare Hostess",
  description:
    "Hostess, felszolgáló, bartender és promóter céges rendezvényekre Budapesten. Dedikált koordinátor, tartalék személyzet, ajánlat 24 órán belül.",
};

const FAQS = [
  {
    question: "Mennyibe kerül a rendezvény-személyzet?",
    answer:
      "Az ár a pozíciótól, a létszámtól, a műszak hosszától és a nyelvi igénytől függ. Írásos, tételes ajánlatot adunk 24 órán belül, rejtett költségek nélkül.",
  },
  {
    question: "Milyen gyorsan tudnak embert adni?",
    answer:
      "Ajánlatot 24 órán belül küldünk. Sürgős esetben, szabad kapacitás függvényében, akár 24-48 órán belüli kezdéssel is tudunk személyzetet biztosítani.",
  },
  {
    question: "Mi történik, ha valaki lemondja a műszakot?",
    answer:
      "Minden rendezvényre tervezünk tartalékot. Ha valaki kiesik, mi pótoljuk, és nem Önnek kell megoldania a rendezvény reggelén.",
  },
  {
    question: "Kapunk kapcsolattartót a helyszínre?",
    answer:
      "Igen. Dedikált koordinátor van a helyszínen a rendezvény teljes ideje alatt, akit közvetlenül hívhat. Nem egy diszpécserközponttal beszél.",
  },
  {
    question: "Beszél a személyzet idegen nyelveket?",
    answer:
      "Csapatunk magabiztosan kommunikál angolul, és több kolléga beszél németül, olaszul vagy franciául is nemzetközi rendezvényekhez.",
  },
];

export default function CegeknekPage() {
  return (
    <div className="fh-page">

      <PageHero
        eyebrow="Cégeknek"
        title="Rendezvény-személyzet, egy kézből"
        sub="Hostess, felszolgáló, bartender és promóter céges eseményekre, kiállításokra és konferenciákra. Egy szerződés, egy koordinátor, 24 órás válaszidő."
        image="/media/corporate-event.jpg"
        stats={[
          { n: "300+", l: "ellenőrzött munkatárs" },
          { n: "200+", l: "lebonyolított rendezvény" },
          { n: "24 óra", l: "garantált válaszidő" },
          { n: "5,0", l: "Google értékelés" },
        ]}
        primary={{ href: "tel:+36302336882", label: "+36 30 233 6882", phone: true }}
        secondary={{ href: "#ajanlatkeres", label: "Ajánlatkérés" }}
      />

      {/* The ask, high on the page — buyers who already know what they want
          shouldn't have to scroll past the argument to reach the form. */}
      <section id="ajanlatkeres" className="fh-quote" data-track-section="cegeknek_form">
        <div className="fh-quote-copy">
          <h2 className="fh-quote-title">Kérjen ajánlatot</h2>
          <p className="fh-quote-sub">
            Két mező, és 24 órán belül konkrét árat és elérhető létszámot küldünk.
            Írásban, tételesen. Ha nem stimmel, nincs kötelezettsége.
          </p>
          <p className="fh-quote-alt">
            Vagy hívjon: <a href="tel:+36302336882" className="fh-quote-tel tnum">+36 30 233 6882</a>
            {" · "}
            <Link href="/arak" className="fh-quote-link">Árak</Link>
          </p>
        </div>
        <div className="fh-quote-panel">
          <QuickQuoteForm />
        </div>
      </section>

      <RolesShowcase />
      <WorkGallery />
      <ComparisonSection />
      <GuaranteeSection />
      <PartnersSection />
      <FaqSection faqs={FAQS} />
      <CtaSection />
      <StickyMobileCta />

      <style>{`
        .fh-quote {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
          gap: 48px;
          align-items: center;
          padding: 8px 0 0;
        }
        .fh-quote-title {
          margin: 0 0 12px;
          font-size: clamp(1.55rem, 2.6vw, 2.1rem);
          line-height: 1.15; letter-spacing: -0.028em; font-weight: 640;
          color: var(--text); text-wrap: balance;
        }
        .fh-quote-sub {
          margin: 0 0 14px;
          font-size: 15.5px; line-height: 1.62; color: var(--text-2);
          max-width: 46ch;
        }
        .fh-quote-alt { margin: 0; font-size: 14px; color: var(--text-2); }
        .fh-quote-tel { color: var(--gold); font-weight: 600; text-decoration: none; }
        .fh-quote-tel:hover { text-decoration: underline; }
        .fh-quote-link { color: var(--text-2); text-decoration: underline; text-underline-offset: 2px; }
        .fh-quote-panel {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 24px;
        }
        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) {
          .fh-quote { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>
    </div>
  );
}
