import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Script from "next/script";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { services, getServiceBySlug, getAllServiceSlugs } from "@/lib/services";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <div
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "64px"
      }}
    >

      {/* Hero */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <Breadcrumb items={[{ label: "Szolgáltatások", href: "/szolgaltatasok" }, { label: service.title, href: `/szolgaltatasok/${service.slug}` }]} />
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--gold)",
            fontSize: "1.3rem",
            background: "var(--gold-soft)"
          }}
        >
          {service.icon}
        </div>
        <p
          style={{
            color: "var(--gold)",
            letterSpacing: "0.2em",
            fontSize: "0.72rem",
            textTransform: "uppercase",
            margin: 0
          }}
        >
          SZOLGÁLTATÁS
        </p>
        <h1
          className="serif"
          style={{
            fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
            fontWeight: 400,
            color: "var(--text)",
            lineHeight: 1.1,
            margin: 0
          }}
        >
          {service.title}
        </h1>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            maxWidth: "700px",
            margin: 0
          }}
        >
          {service.heroDescription}
        </p>
      </section>

      {/* Details */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2
          className="serif"
          style={{
            fontSize: "1.6rem",
            fontWeight: 400,
            color: "var(--text)",
            margin: 0
          }}
        >
          Mit tartalmaz a{" "}
          <span style={{ color: "var(--gold)" }}>szolgáltatás?</span>
        </h2>
        <ul
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            padding: 0,
            listStyle: "none",
            margin: 0
          }}
        >
          {service.details.map((item, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                color: "var(--text)",
                fontSize: "1rem",
                padding: "14px 18px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "14px"
              }}
            >
              <span
                style={{
                  color: "var(--gold)",
                  fontSize: "0.6rem",
                  opacity: 0.8,
                  flexShrink: 0
                }}
              ></span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Ideal For */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2
          className="serif"
          style={{
            fontSize: "1.6rem",
            fontWeight: 400,
            color: "var(--text)",
            margin: 0
          }}
        >
          Kinek <span style={{ color: "var(--gold)" }}>ajánljuk?</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "12px"
          }}
        >
          {service.idealFor.map((item, i) => (
            <div
              key={i}
              style={{
                padding: "18px 20px",
                background: "var(--gold-soft)",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                color: "var(--text)",
                fontSize: "0.94rem"
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      {service.faqs.length > 0 && (
        <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2
            className="serif"
            style={{
              fontSize: "1.6rem",
              fontWeight: 400,
              color: "var(--text)",
              margin: 0
            }}
          >
            Gyakran ismételt{" "}
            <span style={{ color: "var(--gold)" }}>kérdések</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {service.faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  padding: "24px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "16px"
                }}
              >
                <h3
                  style={{
                    fontSize: "1rem",
                    color: "var(--text)",
                    fontWeight: 500,
                    margin: "0 0 10px 0"
                  }}
                >
                  {faq.question}
                </h3>
                <p
                  style={{
                    color: "var(--text-2)",
                    fontSize: "0.92rem",
                    lineHeight: 1.65,
                    margin: 0
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section
        style={{
          textAlign: "center",
          padding: "48px 32px",
          background: "var(--gold-soft)",
          border: "1px solid var(--border)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px"
        }}
      >
        <h2
          className="serif"
          style={{ fontSize: "1.8rem", color: "var(--text)", fontWeight: 400, margin: 0 }}
        >
          Érdekli ez a szolgáltatás?
        </h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>
          Kérjen egyedi ajánlatot 24 órán belül ,  dedikált projektmenedzserünk
          felveszi Önnel a kapcsolatot.
        </p>
        <Link
          href="/kapcsolat"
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
            textDecoration: "none"
          }}
        >
          Ajánlatot Kérek
        </Link>
      </section>

      {/* Other Services */}
      <section style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <h2
          className="serif"
          style={{ fontSize: "1.4rem", fontWeight: 400, color: "var(--text)", margin: 0 }}
        >
          További <span style={{ color: "var(--gold)" }}>szolgáltatásaink</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "12px"
          }}
        >
          {otherServices.map((s) => (
            <Link
              key={s.slug}
              href={`/szolgaltatasok/${s.slug}`}
              style={{
                padding: "20px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                transition: "border-color 0.3s"
              }}
            >
              <span style={{ color: "var(--gold)", fontSize: "1.1rem" }}>{s.icon}</span>
              <span style={{ color: "var(--text)", fontSize: "0.95rem" }}>{s.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
