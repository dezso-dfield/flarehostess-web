import Link from "next/link";

type RelatedLink = {
  title: string;
  description: string;
  href: string;
  category: string;
};

/**
 * Internal link density booster ,  helps Google understand site structure
 * and passes link juice to deeper pages.
 */
export function RelatedPages({
  title = "Fedezze fel a weboldalunkat",
  links
}: {
  title?: string;
  links: RelatedLink[];
}) {
  return (
    <section
      aria-label="Kapcsolódó oldalak"
      style={{
        padding: "48px 32px",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "32px"
      }}
    >
      <div style={{ textAlign: "center" }}>
        <p
          style={{
            color: "var(--gold)",
            letterSpacing: "0.18em",
            fontSize: "0.7rem",
            textTransform: "uppercase",
            margin: "0 0 10px 0"
          }}
        >
          TOVÁBBI INFORMÁCIÓ
        </p>
        <h2
          className="serif"
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 400,
            color: "var(--text)",
            margin: 0
          }}
        >
          {title}
        </h2>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "14px"
        }}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              padding: "20px 22px",
              background: "var(--gold-soft)",
              border: "1px solid var(--gold-soft)",
              borderRadius: "16px",
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            }}
          >
            <span
              style={{
                color: "var(--gold)",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase"
              }}
            >
              {link.category}
            </span>
            <span
              style={{
                color: "var(--text)",
                fontSize: "0.98rem",
                fontWeight: 500
              }}
            >
              {link.title}
            </span>
            <span
              style={{
                color: "var(--text-2)",
                fontSize: "0.85rem",
                lineHeight: 1.5
              }}
            >
              {link.description}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
