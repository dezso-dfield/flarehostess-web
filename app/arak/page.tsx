import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hostess szolgáltatás csomagok és árazás ,  Budapest",
  description:
    "Hostess és rendezvény-személyzet csomagok Budapesten: promóciós, kiállítási, konferencia és VIP hostess. Egyedi árazás az esemény alapján ,  kérjen ingyenes ajánlatot 24 órán belül.",
};

// Packages, not price tiers. The concrete Ft/óra figures were removed — pricing
// is quote-based, so each card sells what the package includes and points to a
// custom quote rather than advertising a rate.
const pricingTiers = [
  {
    name: "Promóciós Hostess",
    tag: "Egyedi ajánlat",
    description: "Szórólaposztás, kóstoltatás, mintaosztás, pláza promóciók és utcai aktivációk.",
    includes: ["Egységes megjelenés", "Előzetes márka-briefing", "Napi riport az ügyfélnek"],
    idealFor: "FMCG márkák, bevásárlóközponti akciók, szezonális kampányok",
    href: "/szolgaltatasok/markapromocio-hostess"
  },
  {
    name: "Kiállítás & Konferencia",
    tag: "Egyedi ajánlat",
    description: "Stand asszisztencia, regisztráció, teremfelügyelet, vendégnavigáció és leadgyűjtés.",
    includes: ["Többnyelvű kommunikáció", "Tablet alapú leadgyűjtés", "Helyszíni koordinátor (4+ fő)", "Tartalék személyzet"],
    idealFor: "Szakkiállítások, konferenciák, céges rendezvények, fórumok",
    href: "/szolgaltatasok/konferencia-hostess"
  },
  {
    name: "VIP & Protokoll",
    tag: "Egyedi ajánlat",
    highlight: true,
    description: "VIP vendégfogadás, protokoll kíséret, exkluzív felszolgálás és gála hostess szolgáltatás.",
    includes: ["Elegáns estélyi/üzleti öltözet", "Többnyelvű (HU, EN, DE)", "Személyre szabott vendégkezelés", "Dedikált koordinátor", "100% létszámgarancia"],
    idealFor: "Gálák, diplomáciai események, céges vacsorák, VIP fogadások",
    href: "/szolgaltatasok/protokoll-vip-hostess"
  }
];

const factors = [
  { factor: "Esemény típusa", description: "Promóció, kiállítás vagy VIP gála ,  mindegyik más kompetenciát és felkészülést igényel." },
  { factor: "Létszám", description: "Nagyobb csapatnál kedvezményesebb egységárat tudunk ajánlani." },
  { factor: "Időtartam", description: "Többnapos események és hosszú távú együttműködés esetén kedvezőbb árazás." },
  { factor: "Nyelvtudás", description: "Angol alapértelmezett. Német, francia vagy egyéb nyelv igénye felárral járhat." },
  { factor: "Időpont", description: "Hétvégi, esti vagy ünnepnapi események eltérő árazásúak lehetnek." },
  { factor: "Helyszín", description: "Budapesten kívüli helyszínekre utazási költség merülhet fel." }
];

export default function PricingPage() {
  return (
    <div className="page-grid inner-page" style={{ padding: "80px 24px", maxWidth: "1000px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "72px" }}>

      {/* Hero */}
      <Breadcrumb items={[{ label: "Árak", href: "/arak" }]} />
      <section style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>CSOMAGOK</p>
        <h1 className="serif" style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
Csomagok az <span style={{ color: "var(--gold)" }}>eseményére szabva.</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.6, maxWidth: "620px", margin: 0 }}>
          Minden rendezvény más. Az ajánlatot az esemény típusára, létszámára és időtartamára szabjuk ,  rejtett költségek nélkül. Kérjen egyedi árajánlatot.
        </p>
      </section>

      {/* Pricing Cards */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
        {pricingTiers.map((tier) => (
          <div key={tier.name} style={{ padding: "36px 28px", background: tier.highlight ? "var(--gold-soft)" : "var(--surface)", border: `1px solid ${tier.highlight ? "var(--border)" : "var(--border)"}`, borderRadius: "24px", display: "flex", flexDirection: "column", gap: "20px", position: "relative" }}>
            {tier.highlight && (
              <span style={{ position: "absolute", top: "-10px", right: "20px", background: "var(--gold)", color: "var(--bg)", padding: "4px 14px", borderRadius: "99px", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Legnépszerűbb</span>
            )}
            <div>
              <h2 className="serif" style={{ fontSize: "1.4rem", color: "var(--text)", fontWeight: 400, margin: "0 0 8px 0" }}>{tier.name}</h2>
              <p className="serif" style={{ color: "var(--gold)", fontSize: "1.25rem", fontWeight: 400, margin: 0 }}>{tier.tag}</p>
            </div>
            <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.6, margin: 0 }}>{tier.description}</p>
            <ul style={{ display: "flex", flexDirection: "column", gap: "8px", padding: 0, listStyle: "none", margin: 0 }}>
              {tier.includes.map((item, i) => (
                <li key={i} style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text)", fontSize: "0.9rem" }}>
                  <span style={{ color: "var(--gold)", fontSize: "0.7rem" }}>✓</span> {item}
                </li>
              ))}
            </ul>
            <p style={{ color: "var(--text-2)", fontSize: "0.82rem", margin: 0 }}>
              <strong style={{ color: "var(--gold)" }}>Ideális:</strong> {tier.idealFor}
            </p>
            <Link href={tier.href} style={{ color: "var(--gold)", fontSize: "0.85rem", textDecoration: "none", fontWeight: 500, marginTop: "auto" }}>Részletek →</Link>
          </div>
        ))}
      </section>

      {/* Factors */}
      <section style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 400, color: "var(--text)", margin: 0, textAlign: "center" }}>
          Mi befolyásolja az <span style={{ color: "var(--gold)" }}>árat?</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px" }}>
          {factors.map((f) => (
            <div key={f.factor} style={{ padding: "20px 22px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px" }}>
              <h3 style={{ color: "var(--gold)", fontSize: "0.95rem", fontWeight: 600, margin: "0 0 8px 0" }}>{f.factor}</h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "48px 32px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>Kérjen ingyenes ajánlatot!</h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "520px" }}>Írja le az esemény részleteit, és 24 órán belül transzparens, egyedi árajánlatot küldünk ,  kötelezettségmentesen.</p>
        <Link href="/kapcsolat" style={{ background: "var(--accent)", color: "var(--bg)", padding: "0 36px", height: "48px", display: "inline-flex", alignItems: "center", borderRadius: "99px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>Ajánlatot Kérek</Link>
      </section>
    </div>
  );
}
