import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { caseStudies, getCaseStudyBySlug, getAllCaseStudySlugs } from "@/lib/case-studies";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  const desc = `${cs.eventType} · ${cs.venue} · ${cs.teamSize} · ${cs.duration} ,  ${cs.challenge.slice(0, 100)}`;
  return {
    title: `${cs.title} ,  Esettanulmány | Flare Hostess`,
    description: desc.slice(0, 160),
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const otherCases = caseStudies.filter((c) => c.slug !== slug).slice(0, 3);

  // CreativeWork + Article hybrid schema for case study
  return (
    <article
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "48px"
      }}
    >

      <Breadcrumb items={[
        { label: "Esettanulmányok", href: "/esettanulmanyok" },
        { label: cs.title.length > 40 ? cs.title.slice(0, 40) + "..." : cs.title, href: `/esettanulmanyok/${cs.slug}` }
      ]} />

      {/* Header */}
      <header style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <span style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "4px 12px", border: "1px solid var(--border)", borderRadius: "99px" }}>
            {cs.eventType}
          </span>
          <span style={{ color: "var(--text-2)", fontSize: "0.82rem", alignSelf: "center" }}>{cs.date}</span>
        </div>
        <h1 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.2, margin: 0 }}>
          {cs.title}
        </h1>
      </header>

      {/* Key metrics */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
        {[
          { label: "Helyszín", value: cs.venue },
          { label: "Csapat", value: cs.teamSize },
          { label: "Időtartam", value: cs.duration },
          { label: "Szolgáltatás", value: cs.serviceUsed }
        ].map((d) => (
          <div key={d.label} style={{ padding: "16px 18px", background: "var(--gold-soft)", border: "1px solid var(--gold-soft)", borderRadius: "12px" }}>
            <p style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 4px 0" }}>{d.label}</p>
            <p style={{ color: "var(--text)", fontSize: "0.92rem", margin: 0 }}>{d.value}</p>
          </div>
        ))}
      </section>

      {/* Challenge */}
      <section>
        <h2 style={{ color: "var(--gold)", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 14px 0", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Kihívás
        </h2>
        <p style={{ color: "var(--text)", fontSize: "1rem", lineHeight: 1.8, margin: 0 }}>{cs.challenge}</p>
      </section>

      {/* Solution */}
      <section>
        <h2 style={{ color: "var(--gold)", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 14px 0", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Megoldás
        </h2>
        <p style={{ color: "var(--text)", fontSize: "1rem", lineHeight: 1.8, margin: 0 }}>{cs.solution}</p>
      </section>

      {/* Results */}
      <section>
        <h2 style={{ color: "var(--gold)", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 14px 0", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Eredmények
        </h2>
        <ul style={{ display: "flex", flexDirection: "column", gap: "10px", padding: 0, listStyle: "none", margin: 0 }}>
          {cs.results.map((r, i) => (
            <li key={i} style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--text)", fontSize: "1rem" }}>
              <span style={{ color: "var(--gold)", fontSize: "0.9rem", flexShrink: 0 }}>✓</span>
              {r}
            </li>
          ))}
        </ul>
      </section>

      {/* Related service */}
      <section style={{ padding: "24px 28px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "18px" }}>
        <p style={{ color: "var(--text-2)", fontSize: "0.85rem", margin: "0 0 10px 0" }}>Ez a projekt a következő szolgáltatásunkat használta:</p>
        <Link href={`/szolgaltatasok/${cs.serviceSlug}`} style={{ color: "var(--gold)", fontSize: "1rem", fontWeight: 500, textDecoration: "none" }}>
          {cs.serviceUsed} szolgáltatásunk →
        </Link>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "40px 32px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>
          Legyen az Ön rendezvénye a következő sikertörténet.
        </h2>
        <Link href="/kapcsolat" style={{ padding: "14px 32px", background: "var(--accent)", color: "var(--bg)", borderRadius: "999px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>
          Ajánlatot Kérek
        </Link>
      </section>

      {/* Other case studies */}
      {otherCases.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 className="serif" style={{ fontSize: "1.4rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
            További <span style={{ color: "var(--gold)" }}>esettanulmányok</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {otherCases.map((c) => (
              <Link key={c.slug} href={`/esettanulmanyok/${c.slug}`} style={{ padding: "18px 22px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", textDecoration: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>{c.eventType}</span>
                <span style={{ color: "var(--text)", fontSize: "0.95rem", fontWeight: 500 }}>{c.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
