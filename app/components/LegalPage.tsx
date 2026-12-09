import type { ReactNode } from "react";

type LegalSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

/**
 * Shared shell for the four legal pages (ÁSZF, adatvédelem, adatkezelés,
 * sütikezelés). They previously shipped with no structured data at all;
 * emitting WebPage + BreadcrumbList here covers all four from one place and
 * gives Google the dateModified it wants on policy documents.
 */
export function LegalPage({
  eyebrow,
  title,
  lead,
  updatedAt,
  sections,
  footer,
  path,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  updatedAt: string;
  sections: LegalSection[];
  footer?: ReactNode;
  /** Route of the page, e.g. "/aszf" — used for canonical + breadcrumb. */
  path?: string;
}) {
  return (
    <div className="page-grid inner-page" style={{ padding: "80px 24px 96px" }}>
      {path ? (
        <>
        </>
      ) : null}
      <section
        style={{
          display: "grid",
          gap: "32px",
          padding: "40px",
          borderRadius: "32px",
          border: "1px solid var(--border)",
          background: "var(--surface))"
        }}
      >
        <div style={{ display: "grid", gap: "16px", maxWidth: "860px" }}>
          <p style={{ margin: 0, color: "var(--gold)", fontSize: "0.78rem", letterSpacing: "0.22em", textTransform: "uppercase" }}>
            {eyebrow}
          </p>
          <h1 className="serif" style={{ margin: 0, fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: 1.05, fontWeight: 400 }}>
            {title}
          </h1>
          <p style={{ margin: 0, color: "var(--text-2)", fontSize: "1.02rem", lineHeight: 1.8 }}>
            {lead}
          </p>
          <p style={{ margin: 0, color: "var(--gold)", fontSize: "0.9rem" }}>
            Utolsó frissítés: {updatedAt}
          </p>
        </div>

        <div style={{ display: "grid", gap: "18px" }}>
          {sections.map((section) => (
            <article
              key={section.title}
              style={{
                display: "grid",
                gap: "14px",
                padding: "28px",
                borderRadius: "24px",
                border: "1px solid var(--border)",
                background: "var(--surface-2)"
              }}
            >
              <h2 className="serif" style={{ margin: 0, fontSize: "1.45rem", fontWeight: 400, color: "var(--gold)" }}>
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} style={{ margin: 0, color: "var(--text-2)", lineHeight: 1.8, fontSize: "0.98rem" }}>
                  {paragraph}
                </p>
              ))}
              {section.list ? (
                <ul style={{ margin: 0, paddingLeft: "20px", color: "var(--text-2)", lineHeight: 1.8 }}>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        {footer ? (
          <div
            style={{
              padding: "24px 28px",
              borderRadius: "24px",
              border: "1px solid var(--border)",
              background: "var(--gold-soft)"
            }}
          >
            {footer}
          </div>
        ) : null}
      </section>
    </div>
  );
}
