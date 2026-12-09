import { teamMembers } from "@/lib/team";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hostess csapat Budapest eseményeire",
  description: "A Flare Hostess válogatott, prémium hostess csapata Budapest és Pest megye kiemelt rendezvényeihez.",
};

const values = [
  {
    title: "Megbízhatóság",
    text: "Pontos érkezés, egységes megjelenés és professzionális hozzáállás minden helyszínen, minden alkalommal."
  },
  {
    title: "Rugalmasság",
    text: "Rövid határidőkhöz, váratlan változásokhoz és egyedi elvárásokhoz is gyorsan alkalmazkodunk."
  },
  {
    icon: "▣",
    title: "Felkészültség",
    text: "Minden csapattag részletes briefingen vesz részt az adott projekt feladataiból és protokolljából."
  },
];

export default function TeamPage() {
  return (
    <div className="page-grid inner-page team-page-premium" style={{ padding: "80px 24px", maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "80px" }}>

      <style dangerouslySetInnerHTML={{ __html: `
        .premium-team-card {
          transition: transform 0.35s ease, border-color 0.35s ease;
        }
        .premium-team-card:hover {
          transform: translateY(-3px);
          border-color: var(--border) !important;
        }
        .team-value-card {
          transition: transform 0.35s ease, border-color 0.35s ease;
        }
        .team-value-card:hover {
          transform: translateY(-2px);
          border-color: var(--border) !important;
        }
        @media (max-width: 900px) {
          .team-values-grid { grid-template-columns: 1fr !important; }
        }
      `}} />

      {/* Header */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "48px",
        alignItems: "center",
        paddingBottom: "56px",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <p className="section-label" style={{ color: "var(--gold)", letterSpacing: "0.18em", fontSize: "0.72rem", margin: 0 }}>CSAPATUNK</p>
          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 300, lineHeight: 1.1, margin: 0 }}>
            Válogatott csapat minden{" "}
            <strong className="serif" style={{ color: "var(--gold)", fontWeight: 400 }}>megjelenésre.</strong>
          </h1>
        </div>
        <p style={{ color: "var(--text-2)", fontSize: "1rem", lineHeight: 1.7, margin: 0, maxWidth: "500px" }}>
          A Flare Hostess budapesti központú csapata reprezentatív, felkészült és ügyfélközpontú.
          Minden projektet részletes briefinggel, pontos helyszíni jelenléttel és egységes
          minőségben támogatunk Budapest és környéke eseményein.
        </p>
      </section>

      {/* Team Grid */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "20px",
      }}>
        {teamMembers.map((member) => (
          <article
            key={member.name}
            className="premium-team-card"
            data-team-card="true"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "20px",
              padding: "36px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.2rem",
              fontWeight: 600,
              color: "var(--bg)",
            }}>
              {member.name.charAt(0)}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <p style={{ color: "var(--gold)", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.15em", margin: 0, fontWeight: 500 }}>
                {member.role}
              </p>
              <h2 className="serif" style={{ fontSize: "1.5rem", color: "var(--text)", margin: 0, fontWeight: 400 }}>
                {member.name}
              </h2>
            </div>

            <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.7, margin: 0, flexGrow: 1 }}>
              {member.bio}
            </p>

            <span style={{
              display: "inline-block",
              padding: "6px 14px",
              background: "var(--gold-soft)",
              border: "1px solid var(--border)",
              borderRadius: "99px",
              color: "var(--gold)",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              width: "fit-content",
            }}>
              {member.focus}
            </span>
          </article>
        ))}
      </section>

      {/* Values Section */}
      <section>
        <div style={{ marginBottom: "40px" }}>
          <p className="section-label" style={{ color: "var(--gold)", letterSpacing: "0.18em", fontSize: "0.72rem", marginBottom: "14px" }}>ÉRTÉKEINK</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
            Ami minden tagunkra <strong className="serif" style={{ color: "var(--gold)", fontWeight: 400 }}>jellemző.</strong>
          </h2>
        </div>

        <div className="team-values-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          {values.map((val) => (
            <div
              key={val.title}
              className="team-value-card"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "20px",
                padding: "32px 28px",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <span style={{ color: "var(--gold)", fontSize: "1.3rem", opacity: 0.6 }}>{val.icon}</span>
              <div>
                <h3 className="serif" style={{ fontSize: "1.2rem", color: "var(--text)", marginBottom: "10px", fontWeight: 400 }}>{val.title}</h3>
                <p style={{ color: "var(--text-2)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{val.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Join CTA */}
      <section style={{
        background: "var(--gold-soft)",
        border: "1px solid var(--border)",
        borderRadius: "24px",
        padding: "64px 56px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "32px",
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "520px" }}>
          <p className="section-label" style={{ color: "var(--gold)", letterSpacing: "0.18em", fontSize: "0.72rem" }}>CSATLAKOZÁS</p>
          <h2 className="serif" style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 400, color: "var(--text)", margin: 0, lineHeight: 1.1 }}>
            Te is részévé válnál a csapatnak?
          </h2>
          <p style={{ color: "var(--text-2)", fontSize: "0.95rem", lineHeight: 1.7, margin: 0 }}>
            Keressük Budapest és Pest megye ambiciózus, reprezentatív hostesseit. Töltsd ki a jelentkezési lapot, és felvesszük veled a kapcsolatot.
          </p>
        </div>
        <Link
          href="/jelentkezes"
          style={{
            background: "var(--accent)",
            color: "var(--bg)",
            padding: "0 36px",
            height: "48px",
            display: "inline-flex",
            alignItems: "center",
            borderRadius: "99px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontSize: "0.82rem",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          Jelentkezés
        </Link>
      </section>

    </div>
  );
}
