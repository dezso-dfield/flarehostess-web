import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Premium Hostess Agency Budapest ,  Event Staff & Hostess Services",
  description:
    "Premium hostess agency in Budapest ,  professional event staff, exhibition hostesses, conference personnel, VIP reception and brand promotion. Based at Anker köz 1, downtown Budapest. Request a quote within 24 hours!",
};

const services = [
  {
    title: "VIP & Protocol",
    description: "Distinguished guest reception, VIP escort, and registration management for diplomatic events, corporate galas, and exclusive business occasions.",
    href: "/szolgaltatasok/protokoll-vip-hostess"
  },
  {
    title: "Exhibitions & Trade Shows",
    description: "Multilingual booth assistance, proactive lead generation, and product presentation at Hungexpo, BOK Hall, and all major venues across Budapest.",
    href: "/szolgaltatasok/kiallitas-expo-hostess"
  },
  {
    title: "Brand Promotions",
    description: "Energetic brand ambassadors for flyer distribution, product launches, and in-store activations at shopping malls, festivals, and street events.",
    href: "/szolgaltatasok/markapromocio-hostess"
  },
  {
    title: "Conference Staff",
    description: "Seamless on-site coordination ,  registration, cloakroom management, room supervision, and guest navigation for conferences up to 5,000 attendees.",
    href: "/szolgaltatasok/konferencia-hostess"
  },
  {
    title: "Models & Photoshoots",
    description: "Professional models for catalogue shoots, commercial films, lookbooks, and visual campaigns with extensive on-camera experience.",
    href: "/szolgaltatasok/modell-fotozas"
  },
  {
    title: "Premium Catering Staff",
    description: "Elegant serving staff for galas, corporate dinners, wine tastings, and exclusive private events with refined guest handling.",
    href: "/szolgaltatasok/exkluziv-felszolgalas"
  }
];

const stats = [
  { value: "24h", label: "Response time" },
  { value: "50+", label: "Active hostesses" },
  { value: "100%", label: "Backup guarantee" },
  { value: "3+", label: "Languages spoken" }
];

const faqs = [
  {
    question: "What types of events do you cover?",
    answer: "Corporate events, exhibitions, conferences, VIP receptions, product launches, brand activations, galas, and custom projects across Budapest and Hungary."
  },
  {
    question: "How quickly can you provide a team?",
    answer: "We respond to quote requests within 24 hours. For urgent needs, we can assemble a team within 48 hours, subject to availability."
  },
  {
    question: "Do your hostesses speak English?",
    answer: "Yes, all our hostesses are fluent in English. Many also speak German, Italian, or French for international events."
  },
  {
    question: "Do you provide uniforms?",
    answer: "Yes, we provide elegant attire matching your brand guidelines. By default, our team arrives in professional black business wear."
  },
  {
    question: "What areas do you serve?",
    answer: "We are based in downtown Budapest (Anker köz 1) and serve all of Budapest, Pest County, and by arrangement anywhere in Hungary."
  }
];

export default function EnglishPage() {
  return (
    <div
      className="page-grid inner-page"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "80px",
        paddingBottom: "40px"
      }}
    >

      {/* Language switcher hint */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Link
          href="/"
          style={{
            color: "var(--text-2)",
            fontSize: "0.82rem",
            textDecoration: "none",
            padding: "6px 14px",
            border: "1px solid var(--border)",
            borderRadius: "99px"
          }}
        >
          Magyar
        </Link>
      </div>

      {/* Hero */}
      <section
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          padding: "40px 0"
        }}
      >
        <p
          style={{
            color: "var(--gold)",
            letterSpacing: "0.25em",
            fontSize: "0.72rem",
            textTransform: "uppercase",
            margin: 0
          }}
        >
          PREMIUM HOSTESS AGENCY IN BUDAPEST
        </p>
        <h1
          className="serif"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 400,
            color: "var(--text)",
            lineHeight: 1.08,
            margin: 0
          }}
        >
          Professional event staff <br />
          for your{" "}
          <span style={{ color: "var(--gold)" }}>next event.</span>
        </h1>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1.1rem",
            lineHeight: 1.7,
            maxWidth: "650px",
            margin: 0
          }}
        >
          Flare Hostess provides premium hostess and event staff services across
          Budapest and Hungary. From exhibitions and conferences to VIP galas
          and brand activations ,  we deliver polished, multilingual teams
          tailored to your event.
        </p>
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          <Link
            href="/kapcsolat"
            style={{
              background: "var(--accent)",
              color: "var(--bg)",
              padding: "0 36px",
              height: "52px",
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
            Request a Quote
          </Link>
          <Link
            href="/jelentkezes"
            style={{
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              padding: "0 36px",
              height: "52px",
              display: "inline-flex",
              alignItems: "center",
              borderRadius: "99px",
              fontWeight: 500,
              fontSize: "0.82rem",
              textDecoration: "none"
            }}
          >
            Join Our Team
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "20px"
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              textAlign: "center",
              padding: "28px 16px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "18px"
            }}
          >
            <p
              className="serif"
              style={{
                color: "var(--gold)",
                fontSize: "2rem",
                fontWeight: 400,
                margin: "0 0 6px 0"
              }}
            >
              {stat.value}
            </p>
            <p style={{ color: "var(--text-2)", fontSize: "0.85rem", margin: 0 }}>
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Services */}
      <section style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div style={{ textAlign: "center" }}>
          <p
            style={{
              color: "var(--gold)",
              letterSpacing: "0.2em",
              fontSize: "0.72rem",
              textTransform: "uppercase",
              margin: "0 0 14px 0"
            }}
          >
            OUR SERVICES
          </p>
          <h2
            className="serif"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 400,
              color: "var(--text)",
              lineHeight: 1.1,
              margin: 0
            }}
          >
            What we <span style={{ color: "var(--gold)" }}>offer.</span>
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px"
          }}
        >
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "22px",
                padding: "32px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                textDecoration: "none"
              }}
            >
              
              <h3
                className="serif"
                style={{
                  fontSize: "1.25rem",
                  color: "var(--text)",
                  fontWeight: 400,
                  margin: 0
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  color: "var(--text-2)",
                  fontSize: "0.92rem",
                  lineHeight: 1.7,
                  margin: 0
                }}
              >
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Flare */}
      <section
        style={{
          padding: "56px 40px",
          background: "var(--gold-soft)",
          border: "1px solid var(--border)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "28px"
        }}
      >
        <h2
          className="serif"
          style={{
            fontSize: "2rem",
            fontWeight: 400,
            color: "var(--text)",
            margin: 0,
            textAlign: "center"
          }}
        >
          Why <span style={{ color: "var(--gold)" }}>Flare Hostess?</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px"
          }}
        >
          {[
            {
              title: "Rigorous Selection",
              text: "Multi-round interviews and situational assessments ensure only the best represent your brand."
            },
            {
              title: "Multilingual Teams",
              text: "Fluent English is standard. German, French, and Italian speakers available for international events."
            },
            {
              title: "100% Backup Guarantee",
              text: "We always have standby staff ready. If someone falls ill, we guarantee full headcount ,  no exceptions."
            },
            {
              title: "24/7 Coordination",
              text: "Dedicated project manager, on-site coordinator for larger events, and round-the-clock support."
            }
          ].map((item) => (
            <div key={item.title} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3
                style={{
                  color: "var(--gold)",
                  fontSize: "1.05rem",
                  fontWeight: 500,
                  margin: 0
                }}
              >
                {item.title}
              </h3>
              <p style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.65, margin: 0 }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        <h2
          className="serif"
          style={{
            fontSize: "2rem",
            fontWeight: 400,
            color: "var(--text)",
            margin: 0,
            textAlign: "center"
          }}
        >
          Frequently Asked{" "}
          <span style={{ color: "var(--gold)" }}>Questions</span>
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "750px", margin: "0 auto", width: "100%" }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                padding: "24px 28px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "18px"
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
                  lineHeight: 1.7,
                  margin: 0
                }}
              >
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <section
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          padding: "48px 0"
        }}
      >
        <h2
          className="serif"
          style={{ fontSize: "2rem", color: "var(--text)", fontWeight: 400, margin: 0 }}
        >
          Get in touch
        </h2>
        <p style={{ color: "var(--text-2)", fontSize: "1rem", lineHeight: 1.6, margin: 0, maxWidth: "500px" }}>
          Our office is located at <strong style={{ color: "var(--text)" }}>Anker köz 1, 1061 Budapest</strong>.
          Reach us at{" "}
          <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--gold)" }}>
            {siteConfig.email}
          </a>{" "}
          or{" "}
          <a href={`tel:${siteConfig.phone}`} style={{ color: "var(--gold)" }}>
            {siteConfig.phoneFormatted}
          </a>.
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
            textDecoration: "none",
            marginTop: "8px"
          }}
        >
          Request a Quote
        </Link>
      </section>
    </div>
  );
}
