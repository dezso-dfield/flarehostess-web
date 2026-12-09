import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { seasons, getSeasonBySlug, getAllSeasonSlugs } from "@/lib/seasons";
import { blogPosts, blogTags } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSeasonSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const season = getSeasonBySlug(slug);
  if (!season) return {};
  return {
    title: season.metaTitle,
    description: season.metaDescription,
  };
}

export default async function SeasonPage({ params }: Props) {
  const { slug } = await params;
  const season = getSeasonBySlug(slug);
  if (!season) notFound();

  const otherSeasons = seasons.filter((s) => s.slug !== slug);

  // Filter related blog posts by the season's related tags
  const relatedPosts = blogPosts
    .filter((p) => (p.tags || []).some((t) => season.relatedBlogTags.includes(t)))
    .slice(0, 4);

  return (
    <div
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "960px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "56px"
      }}
    >

      <Breadcrumb items={[{ label: season.name, href: `/szezon/${season.slug}` }]} />

      {/* Hero */}
      <header style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.22em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0, fontWeight: 700 }}>
          {season.eyebrow}
        </p>
        <h1 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.08, margin: 0 }}>
          {season.name}
        </h1>
        <p style={{ color: "var(--gold)", fontSize: "1.15rem", lineHeight: 1.5, margin: 0, fontStyle: "italic" }}>
          {season.hero}
        </p>
        <p style={{ color: "var(--text-2)", fontSize: "1rem", lineHeight: 1.7, maxWidth: "800px", margin: 0 }}>
          {season.description}
        </p>

        {/* Peak months pills */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "6px" }}>
          {season.peakMonths.map((m) => (
            <span key={m} style={{ padding: "6px 14px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "99px", color: "var(--gold)", fontSize: "0.82rem", letterSpacing: "0.1em" }}>
              {m}
            </span>
          ))}
        </div>
      </header>

      {/* Event types */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Jellemző <span style={{ color: "var(--gold)" }}>események</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          {season.eventTypes.map((e) => (
            <div key={e} style={{ padding: "18px 20px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", color: "var(--text)", fontSize: "0.94rem" }}>
              {e}
            </div>
          ))}
        </div>
      </section>

      {/* Tips */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Szezon-specifikus <span style={{ color: "var(--gold)" }}>tippek</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px" }}>
          {season.tips.map((t, i) => (
            <div key={i} style={{ padding: "24px 26px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px" }}>
              <h3 style={{ color: "var(--gold)", fontSize: "1rem", fontWeight: 600, margin: "0 0 10px 0" }}>{t.title}</h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.65, margin: 0 }}>{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related services */}
      <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Ajánlott <span style={{ color: "var(--gold)" }}>szolgáltatások</span>
        </h2>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {season.relatedServices.map((s) => (
            <Link key={s.slug} href={`/szolgaltatasok/${s.slug}`} style={{ padding: "12px 22px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "99px", textDecoration: "none", color: "var(--gold)", fontSize: "0.9rem", fontWeight: 500 }}>
              {s.title} →
            </Link>
          ))}
        </div>
      </section>

      {/* Related blog posts */}
      {relatedPosts.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
            Ajánlott <span style={{ color: "var(--gold)" }}>olvasmányok</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {relatedPosts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} style={{ padding: "16px 22px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", textDecoration: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>{p.category}</span>
                <span style={{ color: "var(--text)", fontSize: "0.95rem", fontWeight: 500 }}>{p.title}</span>
              </Link>
            ))}
          </div>
          {/* Related tags */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" }}>
            {season.relatedBlogTags.map((tagSlug) => {
              const tag = blogTags[tagSlug];
              if (!tag) return null;
              return (
                <Link key={tagSlug} href={`/blog/cimke/${tagSlug}`} style={{ padding: "5px 12px", color: "var(--text-2)", textDecoration: "none", fontSize: "0.78rem", border: "1px solid var(--border)", borderRadius: "99px" }}>
                  #{tag.label}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* FAQ */}
      {season.faqs.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
            Gyakori <span style={{ color: "var(--gold)" }}>kérdések</span>
          </h2>
          {season.faqs.map((f, i) => (
            <div key={i} style={{ padding: "22px 26px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px" }}>
              <h3 style={{ color: "var(--text)", fontSize: "1rem", fontWeight: 500, margin: "0 0 10px 0" }}>{f.question}</h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.65, margin: 0 }}>{f.answer}</p>
            </div>
          ))}
        </section>
      )}

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "40px 32px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>
          Tervez {season.name.toLowerCase()}?
        </h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>
          Kérjen ajánlatot most ,  szezon csúcsidőben a kapacitások gyorsan betelnek.
        </p>
        <Link href="/kapcsolat" style={{ padding: "14px 32px", background: "var(--accent)", color: "var(--bg)", borderRadius: "999px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>
          Ajánlatot Kérek
        </Link>
      </section>

      {/* Other seasons */}
      <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <h2 className="serif" style={{ fontSize: "1.3rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          További <span style={{ color: "var(--gold)" }}>szezonok</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "10px" }}>
          {otherSeasons.map((s) => (
            <Link key={s.slug} href={`/szezon/${s.slug}`} style={{ padding: "16px 20px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", textDecoration: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>{s.eyebrow}</span>
              <span style={{ color: "var(--text)", fontSize: "0.92rem", fontWeight: 500 }}>{s.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
