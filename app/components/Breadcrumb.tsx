import Link from "next/link";

type BreadcrumbItem = { label: string; href: string };

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        flexWrap: "wrap",
        marginBottom: "8px"
      }}
    >
      <Link
        href="/"
        style={{
          color: "var(--text-2)",
          textDecoration: "none",
          fontSize: "0.82rem"
        }}
      >
        Kezdőlap
      </Link>
      {items.map((item, i) => (
        <span key={item.href} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color: "var(--text-3)", fontSize: "0.7rem" }}>/</span>
          {i === items.length - 1 ? (
            <span
              style={{
                color: "var(--gold)",
                fontSize: "0.82rem"
              }}
              aria-current="page"
            >
              {item.label}
            </span>
          ) : (
            <Link
              href={item.href}
              style={{
                color: "var(--text-2)",
                textDecoration: "none",
                fontSize: "0.82rem"
              }}
            >
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
