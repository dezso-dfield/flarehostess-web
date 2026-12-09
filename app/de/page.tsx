import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Premium Hostess Agentur Budapest ,  Event Staff & Messe Hostessen",
  description:
    "Premium Hostess Agentur in Budapest ,  professionelles Event-Personal, Messehostessen, Konferenz-Personal, VIP-Empfang und Brand Promotion. Standort: Anker köz 1., 1061 Budapest. Angebot innerhalb von 24 Stunden!",
};

const services = [
  {
    title: "VIP & Protokoll",
    description: "Hochwertiger Gäste-Empfang, VIP-Begleitung und Registrierung für diplomatische Events, Firmengala und exklusive Anlässe.",
    href: "/szolgaltatasok/protokoll-vip-hostess"
  },
  {
    title: "Messen & Fachmessen",
    description: "Mehrsprachige Stand-Assistenz, proaktive Lead-Generierung und Produktpräsentation auf Hungexpo, BOK-Halle und allen großen Veranstaltungsorten in Budapest.",
    href: "/szolgaltatasok/kiallitas-expo-hostess"
  },
  {
    title: "Promotion & Brand Activation",
    description: "Energische Brand Ambassadors für Produktverkostung, Flyer-Verteilung und In-Store-Aktivierungen in Einkaufszentren und Festivals.",
    href: "/szolgaltatasok/markapromocio-hostess"
  },
  {
    title: "Konferenz-Personal",
    description: "Nahtlose Vor-Ort-Koordination ,  Registrierung, Garderobe, Saalaufsicht und Gästeführung für Konferenzen bis 5.000 Teilnehmer.",
    href: "/szolgaltatasok/konferencia-hostess"
  },
  {
    title: "Models & Fotoshootings",
    description: "Professionelle Models für Kataloge, Werbefilme, Lookbooks und visuelle Kampagnen mit umfangreicher On-Camera-Erfahrung.",
    href: "/szolgaltatasok/modell-fotozas"
  },
  {
    title: "Premium Catering-Personal",
    description: "Elegantes Servicepersonal für Galas, Firmendinner, Weinverkostungen und exklusive private Events mit verfeinerter Gästebetreuung.",
    href: "/szolgaltatasok/exkluziv-felszolgalas"
  }
];

const faqs = [
  {
    question: "Welche Art von Veranstaltungen decken Sie ab?",
    answer: "Firmenevents, Messen, Konferenzen, VIP-Empfänge, Produkteinführungen, Brand Activations, Galas und individuelle Projekte in Budapest und ganz Ungarn."
  },
  {
    question: "Wie schnell können Sie ein Team bereitstellen?",
    answer: "Wir antworten auf Angebotsanfragen innerhalb von 24 Stunden. Bei dringenden Anfragen können wir innerhalb von 48 Stunden ein Team zusammenstellen."
  },
  {
    question: "Sprechen Ihre Hostessen Deutsch?",
    answer: "Ja, wir haben mehrere deutschsprachige Kolleginnen im Team. Für DACH-Kunden stellen wir immer ein deutschsprachiges Team zusammen."
  },
  {
    question: "Stellen Sie Uniformen bereit?",
    answer: "Ja, wir stellen elegante Kleidung passend zu Ihrer Marke bereit. Standardmäßig erscheint unser Team in professioneller schwarzer Businesskleidung."
  },
  {
    question: "Welche Regionen bedienen Sie?",
    answer: "Unser Hauptsitz ist in der Innenstadt von Budapest (Anker köz 1.). Wir bedienen Budapest, das Komitat Pest, und auf Anfrage ganz Ungarn."
  }
];

export default function GermanPage() {
  return (
    <div
      className="page-grid inner-page"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "80px",
        paddingBottom: "40px"
      }}
    >

      {/* Language switcher */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
        <Link
          href="/"
          style={{
            color: "var(--text-2)",
            fontSize: "0.82rem",
            textDecoration: "none",
            padding: "6px 14px",
            border: "1px solid var(--border)",
            borderRadius: "99px"
          }}
        >
          Magyar
        </Link>
        <Link
          href="/en"
          style={{
            color: "var(--text-2)",
            fontSize: "0.82rem",
            textDecoration: "none",
            padding: "6px 14px",
            border: "1px solid var(--border)",
            borderRadius: "99px"
          }}
        >
          English
        </Link>
      </div>

      {/* Hero */}
      <section style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", padding: "40px 0" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.25em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>
          PREMIUM HOSTESS AGENTUR IN BUDAPEST
        </p>
        <h1 className="serif" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.08, margin: 0 }}>
          Professionelles Event-Personal <br />
          für Ihre <span style={{ color: "var(--gold)" }}>nächste Veranstaltung.</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: "650px", margin: 0 }}>
          Flare Hostess bietet Premium-Hostess- und Event-Personal-Services in Budapest und ganz Ungarn. Von Messen und Konferenzen bis zu VIP-Galas und Brand Activations ,  wir liefern elegante, mehrsprachige Teams, die auf Ihre Veranstaltung zugeschnitten sind.
        </p>
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          <Link href="/kapcsolat" style={{ background: "var(--accent)", color: "var(--bg)", padding: "0 36px", height: "52px", display: "inline-flex", alignItems: "center", borderRadius: "99px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>
            Angebot anfordern
          </Link>
          <Link href="/jelentkezes" style={{ border: "1px solid var(--gold)", color: "var(--gold)", padding: "0 36px", height: "52px", display: "inline-flex", alignItems: "center", borderRadius: "99px", fontWeight: 500, fontSize: "0.82rem", textDecoration: "none" }}>
            Team beitreten
          </Link>
        </div>
      </section>

      {/* Services */}
      <section style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: "0 0 14px 0" }}>UNSERE LEISTUNGEN</p>
          <h2 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
            Was wir <span style={{ color: "var(--gold)" }}>bieten.</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "22px",
                padding: "32px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                textDecoration: "none"
              }}
            >
              
              <h3 className="serif" style={{ fontSize: "1.25rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>{s.title}</h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.7, margin: 0 }}>{s.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section style={{ padding: "56px 40px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px", display: "flex", flexDirection: "column", gap: "28px" }}>
        <h2 className="serif" style={{ fontSize: "2rem", fontWeight: 400, color: "var(--text)", margin: 0, textAlign: "center" }}>
          Warum <span style={{ color: "var(--gold)" }}>Flare Hostess?</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "24px" }}>
          {[
            { title: "Sorgfältige Auswahl", text: "Mehrstufige Interviews und situative Tests stellen sicher, dass nur die Besten Ihre Marke vertreten." },
            { title: "Mehrsprachige Teams", text: "Deutsch ist Standard. Englisch, Französisch und Italienisch für internationale Events verfügbar." },
            { title: "100% Backup-Garantie", text: "Wir haben immer Ersatzpersonal bereit. Wenn jemand ausfällt, garantieren wir die volle Teamgröße." },
            { title: "24/7 Koordination", text: "Dedizierter Projektmanager, Vor-Ort-Koordinator für größere Events und rund um die Uhr Support." }
          ].map((item) => (
            <div key={item.title} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ color: "var(--gold)", fontSize: "1.05rem", fontWeight: 500, margin: 0 }}>{item.title}</h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.65, margin: 0 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        <h2 className="serif" style={{ fontSize: "2rem", fontWeight: 400, color: "var(--text)", margin: 0, textAlign: "center" }}>
          Häufig gestellte <span style={{ color: "var(--gold)" }}>Fragen</span>
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "750px", margin: "0 auto", width: "100%" }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ padding: "24px 28px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "18px" }}>
              <h3 style={{ fontSize: "1rem", color: "var(--text)", fontWeight: 500, margin: "0 0 10px 0" }}>{faq.question}</h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.7, margin: 0 }}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", padding: "48px 0" }}>
        <h2 className="serif" style={{ fontSize: "2rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>
          Kontaktieren Sie uns
        </h2>
        <p style={{ color: "var(--text-2)", fontSize: "1rem", lineHeight: 1.6, margin: 0, maxWidth: "500px" }}>
          Unser Büro befindet sich in der <strong style={{ color: "var(--text)" }}>Anker köz 1., 1061 Budapest</strong>. Erreichbar per <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--gold)" }}>{siteConfig.email}</a> oder <a href={`tel:${siteConfig.phone}`} style={{ color: "var(--gold)" }}>{siteConfig.phoneFormatted}</a>.
        </p>
        <Link href="/kapcsolat" style={{ background: "var(--accent)", color: "var(--bg)", padding: "0 36px", height: "48px", display: "inline-flex", alignItems: "center", borderRadius: "99px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none", marginTop: "8px" }}>
          Angebot anfordern
        </Link>
      </section>
    </div>
  );
}
