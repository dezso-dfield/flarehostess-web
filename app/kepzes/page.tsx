import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hostess képzés és tanfolyam Budapest ,  Flare Hostess akadémia",
  description:
    "Hostess képzés Budapesten ,  2 órás onboarding tréning új csapattagoknak, protokoll tanfolyam és projekt-specifikus briefingek. Ingyenes felkészítés a Flare Hostess csapatához csatlakozó kollégáknak.",
};

const modules = [
  {
    title: "Onboarding alaptréning",
    duration: "2 óra",
    description: "Minden új csapattag számára kötelező alaptréning ,  a Flare Hostess értékei, munkamenet, kommunikációs sztenderdek és dress code.",
    topics: ["Flare Hostess értékek és misszió", "Vendégfogadás alapszabályai", "Dress code és megjelenés", "Kommunikáció és testbeszéd", "Problémakezelés a helyszínen"]
  },
  {
    title: "Protokoll és VIP tréning",
    duration: "3 óra",
    description: "Speciális képzés VIP és protokolláris projekteken dolgozó csapattagoknak ,  diplomáciai események, céges gálák, kiemelt vendégkezelés.",
    topics: ["Diplomáciai protokoll alapjai", "VIP vendégkíséret és kísérés", "Nemzetközi etikett", "Többnyelvű kommunikáció", "Diszkrét vendégkezelés"]
  },
  {
    title: "Kiállítás és lead-gyűjtés",
    duration: "2 óra",
    description: "Kiállítási stand asszisztensek képzése ,  termékbemutatás, proaktív megszólítás, tablet alapú adatgyűjtés.",
    topics: ["Stand asszisztencia technikák", "Látogatók proaktív megszólítása", "Termékbemutatás alapjai", "Tablet alapú lead-rögzítés", "Többnapos kiállítási munka"]
  },
  {
    title: "Projekt-specifikus briefing",
    duration: "30-60 perc",
    description: "Minden projekt előtt személyre szabott briefing ,  a márkáról, a helyszínről, a feladatokról és a vendégprofilról.",
    topics: ["Márka- és termékismeret", "Helyszíni logisztika", "Feladatköri megosztás", "Vészhelyzet-protokoll", "Koordinátor kapcsolattartás"]
  }
];

const faqs = [
  {
    question: "Mennyibe kerül a képzés?",
    answer: "A Flare Hostess csapatához csatlakozóknak minden képzés ingyenes. Nincs regisztrációs díj, nincs tanfolyami költség ,  a képzést a munkavállalás részeként biztosítjuk."
  },
  {
    question: "Kinek kötelező az alaptréning?",
    answer: "Minden új csapattag számára kötelező a 2 órás onboarding alaptréning. Speciális projekteken (VIP, protokoll, kiállítás) az adott modulon is részt kell venni."
  },
  {
    question: "Milyen gyakran van képzés?",
    answer: "Az alaptréninget havonta 1-2 alkalommal tartjuk Budapest belvárosi irodánkban. Projekt-specifikus briefingeket az esemény előtt 3-5 nappal szervezzük."
  },
  {
    question: "Kell előzetes hostess tapasztalat?",
    answer: "Nem ,  a képzés pontosan azért van, hogy tapasztalat nélküli jelentkezőket is felkészítsünk a munkára. Kezdő kollégákkal egyszerűbb projekteken indulunk, és fokozatosan vezetjük be őket."
  },
  {
    question: "Kapunk anyagot vagy dokumentációt?",
    answer: "Igen, minden résztvevő kap írásos segédletet a legfontosabb szabályokról, protokollokról és kommunikációs sztenderdekről. Ez digitálisan hozzáférhető a projekt során."
  }
];

export default function TrainingPage() {
  return (
    <div
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "1000px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "56px"
      }}
    >

      <Breadcrumb items={[{ label: "Képzés", href: "/kepzes" }]} />

      {/* Hero */}
      <header style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>KÉPZÉS</p>
        <h1 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
          Flare Hostess <span style={{ color: "var(--gold)" }}>Akadémia.</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "620px", margin: 0 }}>
          Ingyenes hostess képzés és onboarding ,  csapatunk minden tagja legalább egy teljes tréningen vesz részt, mielőtt ügyfélprojektekre kerül.
        </p>
      </header>

      {/* Modules */}
      <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Képzési <span style={{ color: "var(--gold)" }}>modulok</span>
        </h2>
        {modules.map((m, i) => (
          <article
            key={i}
            style={{
              padding: "28px 32px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "18px",
              display: "flex",
              flexDirection: "column",
              gap: "16px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
              <h3 style={{ color: "var(--text)", fontSize: "1.15rem", fontWeight: 500, margin: 0 }}>{m.title}</h3>
              <span style={{ padding: "4px 12px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "99px", color: "var(--gold)", fontSize: "0.78rem", letterSpacing: "0.1em" }}>
                {m.duration}
              </span>
            </div>
            <p style={{ color: "var(--text)", fontSize: "0.95rem", lineHeight: 1.65, margin: 0 }}>{m.description}</p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "8px", margin: 0, padding: 0, listStyle: "none" }}>
              {m.topics.map((t, j) => (
                <li key={j} style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-2)", fontSize: "0.88rem" }}>
                  <span style={{ color: "var(--gold)", fontSize: "0.7rem" }}></span> {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* FAQ */}
      <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Gyakori <span style={{ color: "var(--gold)" }}>kérdések a képzésről</span>
        </h2>
        {faqs.map((f, i) => (
          <div key={i} style={{ padding: "22px 26px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px" }}>
            <h3 style={{ color: "var(--text)", fontSize: "1rem", fontWeight: 500, margin: "0 0 10px 0" }}>{f.question}</h3>
            <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.7, margin: 0 }}>{f.answer}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "40px 32px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>
          Csatlakozz és kezdj el tanulni velünk.
        </h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>
          A képzést a munkavállalás részeként biztosítjuk ,  ingyen. Jelentkezz, és a csapatunk hamarosan felveszi veled a kapcsolatot.
        </p>
        <Link href="/jelentkezes" style={{ padding: "14px 32px", background: "var(--accent)", color: "var(--bg)", borderRadius: "999px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>
          Hostessnek Jelentkezem
        </Link>
      </section>
    </div>
  );
}
