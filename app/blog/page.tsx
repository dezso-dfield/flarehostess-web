import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { blogPosts } from "@/lib/blog";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog ,  hostess tippek, árak és rendezvény tanácsok",
  description:
    "Flare Hostess blog: hostess szolgáltatás tippek, árazási útmutatók, rendezvényszervezési tanácsok és karrier lehetőségek. Olvasd el szakértői cikkeinket!",
};

export default function BlogPage() {
  return (
    <div
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "56px"
      }}
    >

      {/* Header */}
      <Breadcrumb items={[{ label: "Blog", href: "/blog" }]} />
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
          BLOG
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
          Tippek, árak és{" "}
          <span style={{ color: "var(--gold)" }}>szakértői tanácsok.</span>
        </h1>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1.05rem",
            lineHeight: 1.6,
            maxWidth: "600px",
            margin: 0
          }}
        >
          Hasznos cikkek rendezvényszervezőknek, cégeknek és hostess munkát
          keresőknek egyaránt.
        </p>
      </section>

      {/* Blog List */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              padding: "32px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "20px",
              textDecoration: "none",
              transition: "border-color 0.3s, transform 0.3s"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap"
              }}
            >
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
              <span
                style={{
                  color: "var(--text-2)",
                  fontSize: "0.82rem"
                }}
              >
                {new Date(post.date).toLocaleDateString("hu-HU", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </span>
              <span
                style={{ color: "var(--text-2)", fontSize: "0.82rem" }}
              >
                {post.readingTime} olvasás
              </span>
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "1.4rem",
                fontWeight: 400,
                color: "var(--text)",
                margin: 0,
                lineHeight: 1.3
              }}
            >
              {post.title}
            </h2>
            <p
              style={{
                color: "var(--text-2)",
                fontSize: "0.95rem",
                lineHeight: 1.6,
                margin: 0
              }}
            >
              {post.excerpt}
            </p>
            <span
              style={{
                color: "var(--gold)",
                fontSize: "0.85rem",
                fontWeight: 500
              }}
            >
              Tovább olvasom →
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
