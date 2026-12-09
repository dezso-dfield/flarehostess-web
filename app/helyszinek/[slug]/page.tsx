import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { venues, getVenueBySlug, getAllVenueSlugs } from "@/lib/venues";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllVenueSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const venue = getVenueBySlug(slug);
  if (!venue) return {};
  return {
    title: venue.metaTitle,
    description: venue.metaDescription,
  };
}

export default async function VenueDetailPage({ params }: Props) {
  const { slug } = await params;
  const venue = getVenueBySlug(slug);
  if (!venue) notFound();

  const otherVenues = venues.filter((v) => v.slug !== slug);

  return (
    <div
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "64px"
      }}
    >

      {/* Hero */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <p
          style={{
            color: "var(--gold)",
            letterSpacing: "0.2em",
            fontSize: "0.72rem",
            textTransform: "uppercase",
            margin: 0
          }}
        >
          HELYSZÍN
        </p>
        <h1
          className="serif"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 400,
            color: "var(--text)",
            lineHeight: 1.1,
            margin: 0
          }}
        >
          Hostess szolgáltatás ,  <span style={{ color: "var(--gold)" }}>{venue.name}</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "0.9rem", margin: 0 }}>
          {venue.address}
        </p>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1.05rem",
            lineHeight: 1.7,
            maxWidth: "750px",
            margin: 0
          }}
        >
          {venue.description}
        </p>
      </section>

      {/* Features */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2
          className="serif"
          style={{ fontSize: "1.6rem", fontWeight: 400, color: "var(--text)", margin: 0 }}
        >
          Amit <span style={{ color: "var(--gold)" }}>biztosítunk</span>
        </h2>
        <ul
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            padding: 0,
            listStyle: "none",
            margin: 0
          }}
        >
          {venue.features.map((item, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                color: "var(--text)",
                fontSize: "1rem",
                padding: "14px 18px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "14px"
              }}
            >
              <span style={{ color: "var(--gold)", fontSize: "0.6rem", opacity: 0.8, flexShrink: 0 }}></span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Event Types */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2
          className="serif"
          style={{ fontSize: "1.6rem", fontWeight: 400, color: "var(--text)", margin: 0 }}
        >
          Milyen <span style={{ color: "var(--gold)" }}>eseményekre?</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "12px"
          }}
        >
          {venue.eventTypes.map((item, i) => (
            <div
              key={i}
              style={{
                padding: "18px 20px",
                background: "var(--gold-soft)",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                color: "var(--text)",
                fontSize: "0.94rem"
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      {venue.faqs.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2
            className="serif"
            style={{ fontSize: "1.6rem", fontWeight: 400, color: "var(--text)", margin: 0 }}
          >
            Gyakran ismételt <span style={{ color: "var(--gold)" }}>kérdések</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {venue.faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  padding: "24px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px"
                }}
              >
                <h3 style={{ fontSize: "1rem", color: "var(--text)", fontWeight: 500, margin: "0 0 10px 0" }}>
                  {faq.question}
                </h3>
                <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.65, margin: 0 }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section
        style={{
          textAlign: "center",
          padding: "48px 32px",
          background: "var(--gold-soft)",
          border: "1px solid var(--border)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px"
        }}
      >
        <h2 className="serif" style={{ fontSize: "1.8rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>
          Tervez rendezvényt itt?
        </h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>
          Kérjen ajánlatot a {venue.name} helyszínre ,  24 órán belül válaszolunk egyedi árajánlattal.
        </p>
        <Link
          href="/kapcsolat"
          style={{
            background: "var(--accent)",
            color: "var(--bg)",
            padding: "0 36px",
            height: "48px",
            display: "inline-flex",
            alignItems: "center",
            borderRadius: "99px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontSize: "0.82rem",
            textDecoration: "none"
          }}
        >
          Ajánlatot Kérek
        </Link>
      </section>

      {/* Other Venues */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.4rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          További <span style={{ color: "var(--gold)" }}>helyszínek</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "12px" }}>
          {otherVenues.map((v) => (
            <Link
              key={v.slug}
              href={`/helyszinek/${v.slug}`}
              style={{
                padding: "20px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: "6px"
              }}
            >
              <span style={{ color: "var(--text)", fontSize: "0.95rem", fontWeight: 500 }}>{v.name}</span>
              <span style={{ color: "var(--text-2)", fontSize: "0.82rem" }}>{v.address}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
