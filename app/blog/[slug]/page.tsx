import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { blogPosts, getBlogPostBySlug, getAllBlogSlugs, blogTags } from "@/lib/blog";
import { getAuthorBySlug } from "@/lib/authors";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "780px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "48px"
      }}
    >

      {/* Header */}
      <header style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: post.title.length > 50 ? post.title.slice(0, 50) + "..." : post.title, href: `/blog/${post.slug}` }]} />
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
          <span
            style={{
              color: "var(--gold)",
              fontSize: "0.72rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "4px 12px",
              border: "1px solid var(--border)",
              borderRadius: "99px"
            }}
          >
            {post.category}
          </span>
          <time
            dateTime={post.date}
            style={{ color: "var(--text-2)", fontSize: "0.85rem" }}
          >
            Közzétéve: {new Date(post.date).toLocaleDateString("hu-HU", {
              year: "numeric",
              month: "long",
              day: "numeric"
            })}
          </time>
          {post.dateModified && post.dateModified !== post.date && (
            <time
              dateTime={post.dateModified}
              style={{ color: "var(--gold)", fontSize: "0.85rem" }}
            >
              Frissítve: {new Date(post.dateModified).toLocaleDateString("hu-HU", {
                year: "numeric",
                month: "long",
                day: "numeric"
              })}
            </time>
          )}
          <span style={{ color: "var(--text-2)", fontSize: "0.85rem" }}>
            · {post.readingTime} olvasás
          </span>
          {post.author && (
            <span style={{ color: "var(--text-2)", fontSize: "0.85rem" }}>
              · {post.author}
            </span>
          )}
        </div>
        <h1
          className="serif"
          style={{
            fontSize: "clamp(2rem, 4vw, 2.8rem)",
            fontWeight: 400,
            color: "var(--text)",
            lineHeight: 1.2,
            margin: 0
          }}
        >
          {post.title}
        </h1>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1.1rem",
            lineHeight: 1.6,
            margin: 0,
            fontStyle: "italic"
          }}
        >
          {post.excerpt}
        </p>
      </header>

      {/* Key Takeaways ,  featured snippet optimized */}
      {post.keyTakeaways && post.keyTakeaways.length > 0 && (
        <aside
          aria-label="Lényeg dióhéjban"
          style={{
            padding: "28px 32px",
            background: "var(--surface), var(--gold-soft))",
            border: "1px solid var(--border)",
            borderRadius: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ color: "var(--gold)", fontSize: "1rem" }}></span>
            <h2
              style={{
                color: "var(--gold)",
                fontSize: "0.78rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                margin: 0,
                fontWeight: 700
              }}
            >
              Lényeg dióhéjban
            </h2>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
            {post.keyTakeaways.map((takeaway, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  color: "var(--text)",
                  fontSize: "0.98rem",
                  lineHeight: 1.55
                }}
              >
                <span style={{ color: "var(--gold)", fontSize: "0.85rem", marginTop: "3px", flexShrink: 0 }}>
                  {i + 1}.
                </span>
                {takeaway}
              </li>
            ))}
          </ul>
        </aside>
      )}

      {/* Table of Contents */}
      {post.sections.length > 3 && (
        <nav aria-label="Tartalomjegyzék" style={{ padding: "24px 28px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "18px" }}>
          <p style={{ color: "var(--gold)", fontSize: "0.78rem", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 14px 0", fontWeight: 600 }}>Tartalomjegyzék</p>
          <ol style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {post.sections.map((section, i) => (
              <li key={i}>
                <a
                  href={`#section-${i}`}
                  style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.9rem", lineHeight: 1.5 }}
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Content */}
      <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
        {post.sections.map((section, i) => (
          <section key={i} id={`section-${i}`} style={{ display: "flex", flexDirection: "column", gap: "14px", scrollMarginTop: "100px" }}>
            <h2
              style={{
                fontSize: "1.35rem",
                fontWeight: 500,
                color: "var(--text)",
                margin: 0,
                lineHeight: 1.3
              }}
            >
              {section.heading}
            </h2>
            <p
              style={{
                color: "var(--text-2)",
                fontSize: "1rem",
                lineHeight: 1.8,
                margin: 0
              }}
              dangerouslySetInnerHTML={{ __html: section.content }}
            />
          </section>
        ))}
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <section
          aria-label="Címkék"
          style={{
            padding: "20px 24px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap"
          }}
        >
          <span style={{ color: "var(--gold)", fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>
            Címkék:
          </span>
          {post.tags.map((tagSlug) => {
            const tag = blogTags[tagSlug];
            if (!tag) return null;
            return (
              <Link
                key={tagSlug}
                href={`/blog/cimke/${tagSlug}`}
                style={{
                  padding: "6px 14px",
                  color: "var(--gold)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  border: "1px solid var(--border)",
                  background: "var(--gold-soft)",
                  borderRadius: "99px"
                }}
              >
                #{tag.label}
              </Link>
            );
          })}
        </section>
      )}

      {/* CTA */}
      <section
        style={{
          textAlign: "center",
          padding: "40px 28px",
          background: "var(--gold-soft)",
          border: "1px solid var(--border)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px"
        }}
      >
        <p
          className="serif"
          style={{ fontSize: "1.4rem", color: "var(--text)", margin: 0 }}
        >
          Szüksége van hostess csapatra?
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            href="/kapcsolat"
            style={{
              background: "var(--accent)",
              color: "var(--bg)",
              padding: "0 28px",
              height: "44px",
              display: "inline-flex",
              alignItems: "center",
              borderRadius: "99px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontSize: "0.8rem",
              textDecoration: "none"
            }}
          >
            Ajánlatot Kérek
          </Link>
          <Link
            href="/jelentkezes"
            style={{
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              padding: "0 28px",
              height: "44px",
              display: "inline-flex",
              alignItems: "center",
              borderRadius: "99px",
              fontWeight: 500,
              fontSize: "0.8rem",
              textDecoration: "none"
            }}
          >
            Hostessnek Jelentkezem
          </Link>
        </div>
      </section>

      {/* Related Posts */}
      {otherPosts.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2
            className="serif"
            style={{ fontSize: "1.4rem", fontWeight: 400, color: "var(--text)", margin: 0 }}
          >
            További <span style={{ color: "var(--gold)" }}>cikkek</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {otherPosts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                style={{
                  padding: "20px 24px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px",
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px"
                }}
              >
                <span style={{ color: "var(--text)", fontSize: "1rem", fontWeight: 500 }}>
                  {p.title}
                </span>
                <span style={{ color: "var(--text-2)", fontSize: "0.85rem" }}>
                  {p.excerpt}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
