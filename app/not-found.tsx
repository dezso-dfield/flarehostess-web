import Link from "next/link";

export default function NotFound() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        display: "grid",
        gap: "28px",
        padding: "64px 32px",
        borderRadius: "36px",
        border: "1px solid var(--border)",
        background:
          "transparent, transparent 30%), var(--surface))",
        
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-72px",
          right: "-56px",
          width: "220px",
          height: "220px",
          borderRadius: "999px",
          border: "1px solid var(--border)"
        }}
      />

      <div style={{ position: "relative", display: "grid", gap: "18px", maxWidth: "760px" }}>
        <span
          style={{
            width: "fit-content",
            padding: "10px 14px",
            borderRadius: "999px",
            border: "1px solid var(--border)",
            background: "var(--gold-soft)",
            color: "var(--gold)",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            fontSize: "0.78rem"
          }}
        >
          404
        </span>

        <div style={{ display: "grid", gap: "14px" }}>
          <h1 style={{ margin: 0, fontSize: "clamp(2.8rem, 7vw, 5rem)", lineHeight: 0.95, fontWeight: 400 }}>
            Ez az oldal <span className="serif" style={{ color: "var(--gold)" }}>nem található</span>
          </h1>
          <p style={{ margin: 0, color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "620px" }}>
            Lehet, hogy a link már nem érvényes, az oldal áthelyezésre került, vagy egyszerűen rossz URL lett megnyitva.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "54px",
              padding: "0 24px",
              borderRadius: "999px",
              background: "var(--accent)",
              color: "var(--text)",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase"
            }}
          >
            Kezdőlap
          </Link>
          <Link
            href="/kapcsolat"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "54px",
              padding: "0 24px",
              borderRadius: "999px",
              border: "1px solid var(--border)",
              background: "var(--surface-2)",
              color: "var(--text)",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase"
            }}
          >
            Kapcsolat
          </Link>
        </div>
      </div>
    </section>
  );
}
