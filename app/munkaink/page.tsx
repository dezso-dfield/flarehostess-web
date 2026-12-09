import type { Metadata } from "next";
import Script from "next/script";
import { JobsBoard } from "@/app/components/JobsBoard";
import { getOpenJobs } from "@/lib/db";

// ISR instead of force-dynamic: rendered once and cached, re-rendered at most
// every 5 minutes (keeps date-based listings fresh). Job applications still
// call revalidatePath("/munkaink") (lib/actions.ts) for an immediate refresh.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Aktuális hostess munkák Budapest ,  nyitott pozíciók",
  description: "Aktuális hostess munkalehetőségek Budapesten és Pest megyében. Nézd meg a nyitott pozíciókat és jelentkezz közvetlenül online a Flare Hostess projektjeire!",
};

export default function JobsPage() {
  const jobs = getOpenJobs();
  return (
    <div className="page-grid inner-page" style={{ display: "grid", gap: "24px", paddingBottom: "40px" }}>
      <section
        className="content-section"
        style={{
          padding: "36px 32px",
          display: "grid",
          gap: "14px"
        }}
      >
        <p className="section-label" style={{ margin: 0, color: "var(--gold)" }}>Munkáink</p>
        <h1 className="serif" style={{ margin: 0, color: "var(--text)", fontSize: "clamp(2rem, 3vw, 3rem)", lineHeight: 1.08, fontWeight: 400 }}>
          Aktuális hostess munkák.
        </h1>
        <p style={{ margin: 0, maxWidth: "680px", color: "var(--text-2)", fontSize: "0.98rem", lineHeight: 1.65 }}>
          Egyszerű lista az éppen nyitott lehetőségekről. Válassz egy munkát, add meg a nevedet és az elérhetőségedet, mi pedig rögzítjük a jelentkezést.
        </p>
      </section>

      {jobs.length > 0 ? (
        <JobsBoard jobs={jobs} />
      ) : (
        <section
          className="content-section"
          style={{
            padding: "48px 40px",
            textAlign: "center",
            display: "grid",
            gap: "12px"
          }}
        >
          <p className="section-label" style={{ margin: 0, color: "var(--gold)" }}>Jelenleg nincs aktív munka</p>
          <h2 className="serif" style={{ margin: 0, color: "var(--text)", fontSize: "2rem", fontWeight: 400 }}>
            Hamarosan új lehetőségekkel érkezünk.
          </h2>
          <p style={{ margin: 0, color: "var(--text-2)", fontSize: "1rem", lineHeight: 1.7 }}>
            Addig is küldhetsz általános jelentkezést a Jelentkezés oldalon.
          </p>
        </section>
      )}
    </div>
  );
}
