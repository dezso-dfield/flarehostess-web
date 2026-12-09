import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { industries, getIndustryBySlug, getAllIndustrySlugs } from "@/lib/industries";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <div className="page-grid inner-page" style={{ padding: "80px 24px", maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>

      {/* Hero */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <Breadcrumb items={[{ label: industry.name, href: `/iparag/${industry.slug}` }]} />
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>IPARÁG</p>
        <h1 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
          Hostess szolgáltatás ,  <span style={{ color: "var(--gold)" }}>{industry.name}</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "750px", margin: 0 }}>{industry.heroDescription}</p>
      </section>

      {/* Challenges */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Kihívások, amiket <span style={{ color: "var(--gold)" }}>megoldunk</span>
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {industry.challenges.map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 18px", background: "rgba(220,53,69,0.04)", border: "1px solid rgba(220,53,69,0.08)", borderRadius: "14px", color: "var(--text)", fontSize: "0.95rem" }}>
              <span style={{ color: "rgba(220,53,69,0.6)", fontSize: "0.7rem", flexShrink: 0 }}>!</span> {c}
            </div>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          A mi <span style={{ color: "var(--gold)" }}>megoldásunk</span>
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {industry.solutions.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 18px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "14px", color: "var(--text)", fontSize: "0.95rem" }}>
              <span style={{ color: "var(--gold)", fontSize: "0.8rem", fontWeight: 700, flexShrink: 0, width: "22px", textAlign: "center" }}>{i + 1}</span> {s}
            </div>
          ))}
        </div>
      </section>

      {/* Related Services */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Kapcsolódó <span style={{ color: "var(--gold)" }}>szolgáltatásaink</span>
        </h2>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {industry.relatedServices.map((s) => (
            <Link key={s.slug} href={`/szolgaltatasok/${s.slug}`} style={{ padding: "14px 24px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "99px", textDecoration: "none", color: "var(--gold)", fontSize: "0.92rem", fontWeight: 500 }}>
              {s.title} →
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      {industry.faqs.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>Gyakran ismételt <span style={{ color: "var(--gold)" }}>kérdések</span></h2>
          {industry.faqs.map((faq, i) => (
            <div key={i} style={{ padding: "24px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px" }}>
              <h3 style={{ fontSize: "1rem", color: "var(--text)", fontWeight: 500, margin: "0 0 10px 0" }}>{faq.question}</h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.65, margin: 0 }}>{faq.answer}</p>
            </div>
          ))}
        </section>
      )}

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "48px 32px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>Tervez ilyen eseményt?</h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>Kérjen egyedi ajánlatot ,  tapasztalt csapatunk ismeri az iparág sajátosságait.</p>
        <Link href="/kapcsolat" style={{ background: "var(--accent)", color: "var(--bg)", padding: "0 36px", height: "48px", display: "inline-flex", alignItems: "center", borderRadius: "99px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>Ajánlatot Kérek</Link>
      </section>
    </div>
  );
}
