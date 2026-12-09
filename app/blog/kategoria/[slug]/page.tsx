import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { blogPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const categoryMap: Record<string, { label: string; description: string; metaDescription: string }> = {
  tippek: {
    label: "Tippek",
    description: "Gyakorlati tippek és bevált módszerek rendezvényszervezőknek, kiállítóknak és hostess szolgáltatást használó cégeknek.",
    metaDescription: "Hostess tippek rendezvényszervezőknek: briefing, stand design, regisztráció, kiállítás optimalizáció és rendezvényhelyszín választás."
  },
  utmutato: {
    label: "Útmutató",
    description: "Lépésről lépésre útmutatók rendezvényszervezéshez, hostess szolgáltatás megrendeléshez és árazáshoz.",
    metaDescription: "Rendezvényszervezési útmutatók, hostess ajánlatkérés lépései, árazási guides és cégek rendezvény checklistje."
  },
  karrier: {
    label: "Karrier",
    description: "Karrier cikkek hostesseknek: munka kezdése, etikett szabályok, órabér és fejlődési lehetőségek.",
    metaDescription: "Hostess karrier cikkek: munka kezdőknek, hostess etikett, órabér, fejlődési lehetőségek és jelentkezési tippek Budapesten."
  }
};

function slugToCategory(slug: string): { label: string; description: string; metaDescription: string } | null {
  return categoryMap[slug] || null;
}

function categoryToSlug(category: string): string {
  const normalized = category
    .toLowerCase()
    .replace(/á/g, "a")
    .replace(/é/g, "e")
    .replace(/í/g, "i")
    .replace(/ó/g, "o")
    .replace(/ö|ő/g, "o")
    .replace(/ú/g, "u")
    .replace(/ü|ű/g, "u");
  return normalized;
}

export async function generateStaticParams() {
  return Object.keys(categoryMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = slugToCategory(slug);
  if (!cat) return {};
  return {
    title: `${cat.label} ,  Blog kategória | Flare Hostess`,
    description: cat.metaDescription,
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = slugToCategory(slug);
  if (!cat) notFound();

  const postsInCategory = blogPosts.filter((p) => categoryToSlug(p.category) === slug);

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

      <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: cat.label, href: `/blog/kategoria/${slug}` }]} />

      {/* Header */}
      <header style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>
          KATEGÓRIA
        </p>
        <h1 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
          {cat.label} <span style={{ color: "var(--gold)" }}>cikkek.</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "620px", margin: 0 }}>
          {cat.description}
        </p>
        <p style={{ color: "var(--text-2)", fontSize: "0.85rem", margin: 0 }}>
          {postsInCategory.length} cikk
        </p>
      </header>

      {/* Other categories pills */}
      <nav aria-label="Blog kategóriák" style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/blog" style={{ padding: "8px 18px", color: "var(--text-2)", textDecoration: "none", fontSize: "0.85rem", border: "1px solid var(--border)", borderRadius: "999px" }}>Összes</Link>
        {Object.entries(categoryMap).map(([s, c]) => (
          <Link
            key={s}
            href={`/blog/kategoria/${s}`}
            style={{
              padding: "8px 18px",
              color: s === slug ? "var(--gold)" : "var(--text-2)",
              textDecoration: "none",
              fontSize: "0.85rem",
              border: s === slug ? "1px solid var(--gold)" : "1px solid var(--border)",
              background: s === slug ? "var(--gold-soft)" : "transparent",
              borderRadius: "999px"
            }}
          >
            {c.label}
          </Link>
        ))}
      </nav>

      {/* Posts list */}
      {postsInCategory.length > 0 ? (
        <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {postsInCategory.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                padding: "28px 32px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "18px",
                textDecoration: "none"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                <span style={{ color: "var(--gold)", fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "4px 12px", border: "1px solid var(--border)", borderRadius: "99px" }}>
                  {post.category}
                </span>
                <time dateTime={post.date} style={{ color: "var(--text-2)", fontSize: "0.82rem" }}>
                  {new Date(post.date).toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" })}
                </time>
                <span style={{ color: "var(--text-2)", fontSize: "0.82rem" }}>· {post.readingTime}</span>
              </div>
              <h2 className="serif" style={{ fontSize: "1.3rem", fontWeight: 400, color: "var(--text)", margin: 0, lineHeight: 1.3 }}>
                {post.title}
              </h2>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.6, margin: 0 }}>
                {post.excerpt}
              </p>
              <span style={{ color: "var(--gold)", fontSize: "0.85rem", fontWeight: 500 }}>Tovább olvasom →</span>
            </Link>
          ))}
        </section>
      ) : (
        <p style={{ textAlign: "center", color: "var(--text-2)" }}>Ebben a kategóriában még nincs cikk.</p>
      )}
    </div>
  );
}
