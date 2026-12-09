import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { districts, getDistrictBySlug, getAllDistrictSlugs } from "@/lib/districts";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllDistrictSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);
  if (!district) return {};
  return {
    title: district.metaTitle,
    description: district.metaDescription,
  };
}

export default async function DistrictPage({ params }: Props) {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);
  if (!district) notFound();

  const otherDistricts = districts.filter((d) => d.slug !== slug);

  return (
    <div className="page-grid inner-page" style={{ padding: "80px 24px", maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>

      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.72rem", textTransform: "uppercase", margin: 0 }}>TERÜLETI LEFEDETTSÉG</p>
        <h1 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.1, margin: 0 }}>
          Hostess szolgáltatás ,  <span style={{ color: "var(--gold)" }}>{district.name}</span>
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "750px", margin: 0 }}>{district.description}</p>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>Területek, ahol <span style={{ color: "var(--gold)" }}>dolgozunk</span></h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {district.areas.map((area, i) => (
            <span key={i} style={{ padding: "10px 18px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "99px", color: "var(--text)", fontSize: "0.92rem" }}>{area}</span>
          ))}
        </div>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>Népszerű <span style={{ color: "var(--gold)" }}>helyszínek</span></h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          {district.popularVenues.map((venue, i) => (
            <div key={i} style={{ padding: "18px 20px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", color: "var(--text)", fontSize: "0.94rem" }}>{venue}</div>
          ))}
        </div>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>Elérhető <span style={{ color: "var(--gold)" }}>szolgáltatásaink</span></h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" }}>
          {[
            { title: "VIP & Protokoll Hostess", href: "/szolgaltatasok/protokoll-vip-hostess" },
            { title: "Kiállítás & Expó Hostess", href: "/szolgaltatasok/kiallitas-expo-hostess" },
            { title: "Konferencia Hostess", href: "/szolgaltatasok/konferencia-hostess" },
            { title: "Márkapromóció", href: "/szolgaltatasok/markapromocio-hostess" },
            { title: "Exkluzív Felszolgálás", href: "/szolgaltatasok/exkluziv-felszolgalas" },
            { title: "Egyedi Események", href: "/szolgaltatasok/egyedi-esemenyek" }
          ].map((s) => (
            <Link key={s.href} href={s.href} style={{ padding: "18px 20px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "16px", textDecoration: "none", color: "var(--text)", fontSize: "0.95rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              {s.title} <span style={{ color: "var(--gold)", fontSize: "0.8rem" }}>→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "48px 32px", background: "var(--gold-soft)", border: "1px solid var(--border)", borderRadius: "24px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        <h2 className="serif" style={{ fontSize: "1.8rem", color: "var(--text)", fontWeight: 400, margin: 0 }}>Tervez rendezvényt ezen a területen?</h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>Kérjen ajánlatot ,  24 órán belül válaszolunk egyedi árajánlattal.</p>
        <Link href="/kapcsolat" style={{ background: "var(--accent)", color: "var(--bg)", padding: "0 36px", height: "48px", display: "inline-flex", alignItems: "center", borderRadius: "99px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.82rem", textDecoration: "none" }}>Ajánlatot Kérek</Link>
      </section>

      {/* Other Districts */}
      <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2 className="serif" style={{ fontSize: "1.3rem", fontWeight: 400, color: "var(--text)", margin: 0 }}>További <span style={{ color: "var(--gold)" }}>területek</span></h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {otherDistricts.map((d) => (
            <Link key={d.slug} href={`/teruletek/${d.slug}`} style={{ padding: "18px 22px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", textDecoration: "none", color: "var(--text)", fontSize: "0.95rem" }}>{d.name}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}
