import Head from "next/head";
import Link from "next/link";

export default function Custom500() {
  return (
    <>
      <Head>
        <title>500 | Flare Hostess</title>
        <meta
          name="description"
          content="Váratlan hiba történt. Térjen vissza a kezdőlapra, vagy próbálja meg újra később."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          background:
            "radial-gradient(circle at top left, rgba(212, 175, 55, 0.14), transparent 28%), linear-gradient(145deg, rgba(15,15,15,0.96), rgba(6,6,6,0.98))",
          color: "#EAEAEA",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        }}
      >
        <section
          style={{
            width: "100%",
            maxWidth: "760px",
            display: "grid",
            gap: "28px",
            padding: "64px 32px",
            borderRadius: "36px",
            border: "1px solid rgba(212, 175, 55, 0.16)",
            boxShadow: "0 26px 60px rgba(0, 0, 0, 0.42)",
            background: "rgba(10, 10, 10, 0.78)"
          }}
        >
          <span
            style={{
              width: "fit-content",
              padding: "10px 14px",
              borderRadius: "999px",
              border: "1px solid rgba(212, 175, 55, 0.18)",
              background: "rgba(212, 175, 55, 0.08)",
              color: "#F9E596",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              fontSize: "0.78rem"
            }}
          >
            500
          </span>

          <div style={{ display: "grid", gap: "14px" }}>
            <h1 style={{ margin: 0, fontSize: "clamp(2.8rem, 7vw, 5rem)", lineHeight: 0.95, fontWeight: 400 }}>
              Váratlan hiba történt
            </h1>
            <p style={{ margin: 0, color: "#A0A0A0", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "620px" }}>
              Ezt az oldalt most nem tudtuk betölteni. Próbálja meg újra, vagy térjen vissza a kezdőlapra.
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
                background: "linear-gradient(135deg, #D4AF37, #AA8C2C)",
                color: "#050505",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                textDecoration: "none"
              }}
            >
              Kezdőlap
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
