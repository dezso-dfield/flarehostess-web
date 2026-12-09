import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { blogPosts, blogTags, getBlogTagBySlug, getAllBlogTagSlugs } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllBlogTagSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = getBlogTagBySlug(slug);
  if (!tag) return {};
  return {
    title: `${tag.label} cikkek ,  Flare Hostess Blog`,
    description: tag.description,
  };
}

export default async function BlogTagPage({ params }: Props) {
  const { slug } = await params;
  const tag = getBlogTagBySlug(slug);
  if (!tag) notFound();

  const postsInTag = blogPosts.filter((p) => (p.tags || []).includes(slug));

  return (
    <div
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

      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: tag.label, href: `/blog/cimke/${slug}` }]} />

      <header style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>
          CÍMKE
        </p>
        <h1 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
          <span style={{ color: "var(--gold)" }}>#{tag.label}</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1rem", lineHeight: 1.6, maxWidth: "600px", margin: 0 }}>
          {tag.description}
        </p>
        <p style={{ color: "var(--text-2)", fontSize: "0.85rem", margin: 0 }}>
          {postsInTag.length} cikk
        </p>
      </header>

      {/* All tags */}
      <nav aria-label="Összes címke" style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
        {Object.entries(blogTags).map(([s, t]) => (
          <Link
            key={s}
            href={`/blog/cimke/${s}`}
            style={{
              padding: "6px 14px",
              color: s === slug ? "var(--gold)" : "var(--text-2)",
              textDecoration: "none",
              fontSize: "0.8rem",
              border: s === slug ? "1px solid var(--gold)" : "1px solid var(--border)",
              background: s === slug ? "var(--gold-soft)" : "transparent",
              borderRadius: "99px"
            }}
          >
            #{t.label}
          </Link>
        ))}
      </nav>

      {postsInTag.length > 0 ? (
        <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {postsInTag.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                padding: "24px 28px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                textDecoration: "none"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "3px 10px", border: "1px solid var(--border)", borderRadius: "99px" }}>
                  {post.category}
                </span>
                <time dateTime={post.date} style={{ color: "var(--text-2)", fontSize: "0.8rem" }}>
                  {new Date(post.date).toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" })}
                </time>
                <span style={{ color: "var(--text-2)", fontSize: "0.8rem" }}>· {post.readingTime}</span>
              </div>
              <h2 className="serif" style={{ fontSize: "1.2rem", fontWeight: 400, color: "var(--text)", margin: 0, lineHeight: 1.3 }}>
                {post.title}
              </h2>
              <p style={{ color: "var(--text-2)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
                {post.excerpt}
              </p>
            </Link>
          ))}
        </section>
      ) : (
        <p style={{ textAlign: "center", color: "var(--text-2)" }}>Ehhez a címkéhez még nincs cikk.</p>
      )}
    </div>
  );
}
