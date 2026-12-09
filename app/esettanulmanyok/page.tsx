import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Esettanulmányok ,  hostess projektek és referenciák",
  description:
    "Flare Hostess esettanulmányok és referenciák: konferenciák, kiállítások, gálák és promóciós kampányok sikeres megvalósítása Budapesten. Nézze meg korábbi projektjeinket!",
};

export default function CaseStudiesPage() {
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

      {/* Header */}
      <section
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px"
        }}
      >
        <p
          style={{
            color: "var(--gold)",
            letterSpacing: "0.2em",
            fontSize: "0.72rem",
            textTransform: "uppercase",
            margin: 0
          }}
        >
          REFERENCIÁK
        </p>
        <h1
          className="serif"
          style={{
            fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
            fontWeight: 400,
            color: "var(--text)",
            lineHeight: 1.1,
            margin: 0
          }}
        >
          Esettanulmányok és{" "}
          <span style={{ color: "var(--gold)" }}>sikertörténetek.</span>
        </h1>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1.05rem",
            lineHeight: 1.6,
            maxWidth: "620px",
            margin: 0
          }}
        >
          Korábbi projektjeink bemutatása ,  a kihívástól a megoldáson át az
          eredményig.
        </p>
      </section>

      {/* Case Studies */}
      {caseStudies.map((cs, index) => (
        <article
          key={cs.slug}
          id={cs.slug}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "24px",
            padding: "48px 40px",
            display: "flex",
            flexDirection: "column",
            gap: "32px"
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <span
                style={{
                  color: "var(--gold)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  padding: "4px 12px",
                  border: "1px solid var(--border)",
                  borderRadius: "99px"
                }}
              >
                {cs.eventType}
              </span>
              <span style={{ color: "var(--text-2)", fontSize: "0.82rem", display: "flex", alignItems: "center" }}>
                {cs.date}
              </span>
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "1.6rem",
                fontWeight: 400,
                color: "var(--text)",
                lineHeight: 1.2,
                margin: 0
              }}
            >
              {cs.title}
            </h2>
          </div>

          {/* Details Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "16px"
            }}
          >
            {[
              { label: "Helyszín", value: cs.venue },
              { label: "Csapat", value: cs.teamSize },
              { label: "Időtartam", value: cs.duration },
              { label: "Esemény típus", value: cs.eventType }
            ].map((detail) => (
              <div
                key={detail.label}
                style={{
                  padding: "14px 16px",
                  background: "var(--gold-soft)",
                  border: "1px solid var(--gold-soft)",
                  borderRadius: "12px"
                }}
              >
                <p style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 4px 0" }}>
                  {detail.label}
                </p>
                <p style={{ color: "var(--text)", fontSize: "0.92rem", margin: 0 }}>
                  {detail.value}
                </p>
              </div>
            ))}
          </div>

          {/* Challenge */}
          <div>
            <h3 style={{ color: "var(--gold)", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 10px 0", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Kihívás
            </h3>
            <p style={{ color: "var(--text-2)", fontSize: "0.98rem", lineHeight: 1.7, margin: 0 }}>
              {cs.challenge}
            </p>
          </div>

          {/* Solution */}
          <div>
            <h3 style={{ color: "var(--gold)", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 10px 0", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Megoldás
            </h3>
            <p style={{ color: "var(--text-2)", fontSize: "0.98rem", lineHeight: 1.7, margin: 0 }}>
              {cs.solution}
            </p>
          </div>

          {/* Results */}
          <div>
            <h3 style={{ color: "var(--gold)", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 14px 0", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Eredmények
            </h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px", padding: 0, listStyle: "none", margin: 0 }}>
              {cs.results.map((result, i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "var(--text)",
                    fontSize: "0.95rem"
                  }}
                >
                  <span style={{ color: "var(--gold)", fontSize: "0.8rem", flexShrink: 0 }}>✓</span>
                  {result}
                </li>
              ))}
            </ul>
          </div>

          {/* Links row */}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "20px", display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "space-between" }}>
            <Link
              href={`/esettanulmanyok/${cs.slug}`}
              style={{
                color: "var(--gold)",
                fontSize: "0.88rem",
                textDecoration: "none",
                fontWeight: 600
              }}
            >
              Teljes esettanulmány megtekintése →
            </Link>
            <Link
              href={`/szolgaltatasok/${cs.serviceSlug}`}
              style={{
                color: "var(--gold)",
                fontSize: "0.88rem",
                textDecoration: "none",
                fontWeight: 500
              }}
            >
              {cs.serviceUsed} szolgáltatásunk →
            </Link>
          </div>
        </article>
      ))}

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
          Legyen az Ön rendezvénye a következő sikertörténet!
        </h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>
          Kérjen egyedi ajánlatot, és tervezze meg velünk az eseményét ,  a briefingtől a lebonyolításig.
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
    </div>
  );
}
