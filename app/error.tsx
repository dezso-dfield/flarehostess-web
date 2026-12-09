"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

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
          "transparent, transparent 28%), var(--surface))",
        
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-84px",
          left: "-68px",
          width: "240px",
          height: "240px",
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
          500
        </span>

        <div style={{ display: "grid", gap: "14px" }}>
          <h1 style={{ margin: 0, fontSize: "clamp(2.8rem, 7vw, 5rem)", lineHeight: 0.95, fontWeight: 400 }}>
            Valami <span className="serif" style={{ color: "var(--gold)" }}>megszakadt</span>
          </h1>
          <p style={{ margin: 0, color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "620px" }}>
            Egy váratlan hiba miatt ezt az oldalt most nem tudtuk betölteni. Próbáld meg újra, vagy térj vissza a kezdőlapra.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
          <button
            type="button"
            onClick={reset}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "54px",
              padding: "0 24px",
              borderRadius: "999px",
              border: "none",
              background: "var(--accent)",
              color: "var(--text)",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer"
            }}
          >
            Újrapróbálás
          </button>
          <Link
            href="/"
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
            Kezdőlap
          </Link>
        </div>
      </div>
    </section>
  );
}
