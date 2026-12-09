import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { googleReviews as testimonials } from "@/lib/testimonials";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ügyfélvélemények és Google értékelések ,  Flare Hostess",
  description:
    "Valódi Google értékelések a Flare Hostess hostess szolgáltatásról. 5/5 csillagos értékelések ügyfelektől Budapest és Pest megye területéről.",
};

const avgRating = (testimonials.reduce((s, t) => s + t.rating, 0) / testimonials.length).toFixed(1);
const googleCount = testimonials.filter((t) => t.source === "Google").length;

export default function ReviewsPage() {
  return (
    <div
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "1000px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "56px"
      }}
    >

      <Breadcrumb items={[{ label: "Vélemények", href: "/velemenyek" }]} />

      {/* Hero */}
      <header style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>
          ÜGYFÉLVÉLEMÉNYEK
        </p>
        <h1 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
          Valódi Google <span style={{ color: "var(--gold)" }}>értékelések.</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "600px", margin: 0 }}>
          Az alábbi véleményeket ügyfeleink a Google Business Profilunkon tették közzé ,  az eredetit megtekintheti a Google Mapsen.
        </p>

        {/* Big rating badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: "18px", marginTop: "14px", padding: "20px 32px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px" }}>
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "conic-gradient(from 0deg, #4285F4, #EA4335, #FBBC05, #34A853, #4285F4)"
            }}
          />
          <div style={{ textAlign: "left" }}>
            <div style={{ display: "flex", gap: "3px", marginBottom: "4px" }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} style={{ color: "var(--gold)", fontSize: "1.2rem" }}>★</span>
              ))}
            </div>
            <div style={{ color: "var(--text)", fontSize: "1.1rem", fontWeight: 600 }}>
              {avgRating} / 5 · {googleCount} Google értékelés
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "6px" }}>
          <a href={siteConfig.socialLinks.googleBusinessProfile} target="_blank" rel="noreferrer" style={{ padding: "12px 24px", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "999px", color: "var(--text)", fontSize: "0.88rem", textDecoration: "none" }}>
            Megnyitás Google Mapsen →
          </a>
          <a href={siteConfig.googleMapsUrl} target="_blank" rel="noreferrer" style={{ padding: "12px 24px", background: "var(--accent)", color: "var(--bg)", borderRadius: "999px", fontSize: "0.82rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", textDecoration: "none" }}>
            Ön is értékeljen
          </a>
        </div>
      </header>

      {/* Reviews list */}
      <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {testimonials.map((t, i) => (
          <article
            key={i}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "20px",
              padding: "28px 32px",
              display: "flex",
              flexDirection: "column",
              gap: "14px"
            }}
          >
            {/* Header row: author + stars + source */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: "var(--surface-2)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--gold)",
                    fontSize: "1rem",
                    fontWeight: 600,
                    flexShrink: 0
                  }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontSize: "1rem", fontWeight: 500, margin: 0 }}>{t.name}</p>
                  {t.dateRelative && (
                    <p style={{ color: "var(--text-2)", fontSize: "0.82rem", margin: 0 }}>
                      <time dateTime={t.date}>{t.dateRelative}</time>
                    </p>
                  )}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ display: "flex", gap: "2px" }}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} style={{ color: "var(--gold)", fontSize: "1rem" }}>★</span>
                  ))}
                  <meta content={String(t.rating)} />
                  <meta content="5" />
                </div>
                {t.source === "Google" && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "999px", fontSize: "0.72rem", color: "var(--text-2)" }}>
                    <span aria-hidden="true" style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", background: "conic-gradient(from 0deg, #4285F4, #EA4335, #FBBC05, #34A853, #4285F4)" }} />
                    Google
                  </span>
                )}
              </div>
            </div>

            {/* Review text */}
            {/* Review text is kept in the schema for rich results but not
                printed — a wall of seven quotes is the least-read block on
                any page, and we lose no SEO by hiding it here. */}
          </article>
        ))}
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "48px 32px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>
          Legyen Ön a következő elégedett ügyfelünk.
        </h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>
          Kérjen ingyenes ajánlatot a rendezvényére ,  24 órán belül válaszolunk.
        </p>
        <Link href="/kapcsolat" style={{ padding: "14px 32px", background: "var(--accent)", color: "var(--bg)", borderRadius: "999px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>
          Ajánlatot Kérek
        </Link>
      </section>
    </div>
  );
}
