import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rólunk ,  A Flare Hostess ügynökség története",
  description:
    "Ismerje meg a Flare Hostess ügynökséget ,  küldetésünket, értékeinket, alapítónkat és miért vagyunk Budapest prémium hostess szolgáltatója. Szent István tér 5., 2026 óta.",
};

const values = [
  { title: "Megbízhatóság", text: "Minden projektért 100%-os létszámgarancia, tartalék személyzettel a háttérben. Amit ígérünk, azt teljesítjük." },
  { title: "Prémium minőség", text: "Szigorú kiválasztás, folyamatos tréning és precíz koordináció ,  a megjelenéstől a lebonyolításig." },
  { title: "Rugalmasság", text: "48 órás átfutás, többnyelvű csapat, egyedi dress code ,  alkalmazkodunk az Ön igényeihez." },
  { title: "Transzparencia", text: "Előzetes ajánlatok, nyílt kommunikáció, rejtett költségek nélkül. Az ár, amit mondunk, az a végösszeg." }
];

const stats = [
  { value: "50+", label: "Aktív hostess" },
  { value: "100+", label: "Rendezvény évente" },
  { value: "24h", label: "Válaszidő" },
  { value: "3", label: "Nyelv (HU, EN, DE)" }
];

const milestones = [
  { year: "2026", title: "Alapítás", text: "A Flare Hostess Budapest belvárosában indult, a Szent István tér 5. szám alatt. Célkitűzés: prémium minőséget hozni a magyar hostess piacra." },
  { year: "2026", title: "Első 100 rendezvény", text: "Az első évben 100+ sikeres rendezvény ,  konferenciák, kiállítások, gálák és promóciók Budapest-szerte." },
  { year: "2026", title: "DACH piac nyitás", text: "Német nyelvű csapat kiépítése és DACH (Németország, Ausztria, Svájc) ügyfelek fogadása." }
];

export default function AboutPage() {
  return (
    <div
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "1000px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "64px"
      }}
    >

      <Breadcrumb items={[{ label: "Rólunk", href: "/rolunk" }]} />

      {/* Hero */}
      <header style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>RÓLUNK</p>
        <h1 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
          Prémium hostess szolgáltatás <span style={{ color: "var(--gold)" }}>Budapest szívében.</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "650px", margin: 0 }}>
          A Flare Hostess Budapest belvárosi hostess ügynöksége ,  céges eseményekhez, kiállításokhoz, konferenciákhoz és exkluzív rendezvényekhez.
        </p>
      </header>

      {/* Stats */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "16px" }}>
        {stats.map((s) => (
          <div key={s.label} style={{ textAlign: "center", padding: "28px 16px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "18px" }}>
            <p className="serif" style={{ color: "var(--gold)", fontSize: "2.2rem", fontWeight: 400, margin: "0 0 6px 0" }}>{s.value}</p>
            <p style={{ color: "var(--text-2)", fontSize: "0.85rem", margin: 0 }}>{s.label}</p>
          </div>
        ))}
      </section>

      {/* Story */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          A történetünk <span style={{ color: "var(--gold)" }}>dióhéjban</span>
        </h2>
        <p style={{ color: "var(--text)", fontSize: "1.02rem", lineHeight: 1.8, margin: 0 }}>
          A Flare Hostess 2026-ban indult Budapesten, a fővárosi rendezvénypiac egy valós hiányára válaszolva: a prémium minőség, a megbízhatóság és a transzparens árazás hiányára. Azt láttuk, hogy a legtöbb magyar hostess ügynökség vagy drágán, vagy megbízhatatlanul dolgozik ,  mi egy harmadik utat akartunk. Olyat, ahol az ügyfél pontosan tudja, mit kap, mennyiért, és mikor.
        </p>
        <p style={{ color: "var(--text)", fontSize: "1.02rem", lineHeight: 1.8, margin: 0 }}>
          Központunk Budapest belvárosában, az Anker köz 1. szám alatt található ,  a város rendezvényhelyszíneitől percekre. Csapatunk több mint 50 aktív hostessből, koordinátorokból és projektmenedzserekből áll, akik magyar, angol és német nyelven dolgoznak. Ügyfeleink között vannak technológiai vállalatok, pénzügyi szolgáltatók, FMCG márkák, kongresszus-szervezők és exkluzív esküvők megrendezői.
        </p>
        <p style={{ color: "var(--text)", fontSize: "1.02rem", lineHeight: 1.8, margin: 0 }}>
          A nevünk ,  <strong style={{ color: "var(--gold)" }}>Flare</strong> ,  nem véletlen. A hostess csapatunk az a ragyogás, ami egy rendezvényt emlékezetessé tesz. Nem díszlet vagyunk, hanem aktív résztvevők: minden vendégfogadás, minden mosoly, minden információátadás a rendezvény sikerének része.
        </p>
      </section>

      {/* Values */}
      <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Az értékeink, amik <span style={{ color: "var(--gold)" }}>számítanak.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {values.map((v) => (
            <div key={v.title} style={{ padding: "26px 24px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3 style={{ color: "var(--gold)", fontSize: "1.05rem", fontWeight: 600, margin: 0 }}>{v.title}</h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.65, margin: 0 }}>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Milestones */}
      <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Mérföldkövek <span style={{ color: "var(--gold)" }}>2026-ban.</span>
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {milestones.map((m, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "20px", padding: "22px 24px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px" }}>
              <div style={{ color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.15em", fontWeight: 600, paddingTop: "4px" }}>
                {m.year}
              </div>
              <div>
                <h3 style={{ color: "var(--text)", fontSize: "1rem", fontWeight: 500, margin: "0 0 6px 0" }}>{m.title}</h3>
                <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.6, margin: 0 }}>{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location */}
      <section style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "32px 36px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px" }}>
        <h2 className="serif" style={{ fontSize: "1.4rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>
          Hol <span style={{ color: "var(--gold)" }}>találhat meg minket</span>
        </h2>
        <p style={{ color: "var(--text)", fontSize: "1rem", lineHeight: 1.7, margin: 0 }}>
          Irodánk Budapest VI. kerületében, az <strong style={{ color: "var(--text)" }}>Anker köz 1.</strong> szám alatt található ,  a Deák tér és az Andrássy út közvetlen szomszédságában.
        </p>
        <p style={{ color: "var(--text-2)", fontSize: "0.95rem", margin: 0 }}>
          Email: <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--gold)" }}>{siteConfig.email}</a> · Telefon: <a href={`tel:${siteConfig.phone}`} style={{ color: "var(--gold)" }}>{siteConfig.phoneFormatted}</a> · Nyitva: 0-24
        </p>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>
          Készen áll az együttműködésre?
        </h2>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/kapcsolat" style={{ padding: "14px 32px", background: "var(--accent)", color: "var(--bg)", borderRadius: "999px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>
            Ajánlatot Kérek
          </Link>
          <Link href="/csapat" style={{ padding: "14px 32px", background: "transparent", border: "1px solid var(--gold)", color: "var(--gold)", borderRadius: "999px", fontWeight: 500, fontSize: "0.82rem", textDecoration: "none" }}>
            Ismerje meg a csapatot
          </Link>
        </div>
      </section>
    </div>
  );
}
