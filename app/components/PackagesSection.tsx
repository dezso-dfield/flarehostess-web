"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Pkg = {
  tag: string;
  name: string;
  tagline: string;
  audience: string;
  bullets: string[];
  ideal: string;
  highlight?: boolean;
};

const packages: Pkg[] = [
  {
    tag: "01",
    name: "Starter",
    tagline: "Kis esemény, nagy benyomás.",
    audience: "50-100 fős egynapos rendezvények",
    bullets: ["2-3 fős hostess csapat", "Maximum 6 óra", "Magyar nyelven", "Egyedi ajánlat 24 órán belül"],
    ideal: "Workshopok, céges összejövetelek, kis termékbemutatók",
  },
  {
    tag: "02",
    name: "Business",
    tagline: "Minden gördülékenyen megy.",
    audience: "100-300 fős konferenciák, kiállítások",
    bullets: [
      "4-8 fő + helyszíni koordinátor",
      "1-2 nap, magyar + angol",
      "Dedikált projektmenedzser",
      "Tartalék személyzet készenlétben",
    ],
    ideal: "Szakkiállítások, konferenciák, expók, fórumok",
    highlight: true,
  },
  {
    tag: "03",
    name: "Premium",
    tagline: "Semmin sem látszik, hogy szervezett volt.",
    audience: "300+ fős gálák és VIP események",
    bullets: [
      "8-15+ fő + dedikált koordinátor",
      "Magyar + angol + német",
      "100% létszámgarancia",
      "0-24 elérhetőség az esemény előtt és alatt",
    ],
    ideal: "Gálák, diplomáciai vacsorák, autóbemutatók",
  },
  {
    tag: "04",
    name: "S.O.S.",
    tagline: "Holnap van a rendezvény ,  megoldjuk.",
    audience: "Bárki akinek 24 órán belül kell csapat",
    bullets: [
      "24 órán belüli szervezés",
      "Azonnal elérhető projektmenedzser",
      "Rugalmas összeállítás 2-10 fő között",
      "Gyors briefing, pontos megjelenés",
    ],
    ideal: "Last-minute események, lemondott személyzet pótlása",
  },
  {
    tag: "05",
    name: "Partner",
    tagline: "Visszatérő ügyfeleknek.",
    audience: "Ügynökségek, éves együttműködés",
    bullets: [
      "Elsőbbségi foglalás minden eseményre",
      "Dedikált account manager",
      "Egyedi feltételek hosszú távra",
      "5-15% jutalék közvetített projektekért",
    ],
    ideal: "Ügynökségek, hotellánc eventesek, nagymárkák",
  },
];

export function PackagesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
    });
    tl.fromTo(headingRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" });
    tl.fromTo(
      cardsRef.current,
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" },
      "-=0.4"
    );
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="content-section packages-section"
      style={{ padding: "96px 0", background: "transparent", border: "none" }}
      aria-label="Szolgáltatási csomagok"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .packages-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
              gap: 18px;
            }
            .package-card {
              transition: border-color 0.4s ease, transform 0.4s ease;
              display: flex;
              flex-direction: column;
              gap: 18px;
            }
            .package-card:hover {
              transform: translateY(-3px);
              border-color: var(--border) !important;
            }
            .package-card-highlight {
              background: var(--surface), var(--surface)) !important;
              border-color: var(--border) !important;
            }
            @media (max-width: 700px) {
              .packages-section { padding: 64px 0 !important; }
            }
          `,
        }}
      />

      <div
        ref={headingRef}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: "24px",
          marginBottom: "56px",
        }}
      >
        <div style={{ maxWidth: "640px" }}>
          <p
            className="section-label"
            style={{ color: "var(--gold)", letterSpacing: "0.18em", fontSize: "0.72rem", marginBottom: "14px" }}
          >
            CSOMAGOK
          </p>
          <h2
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)", lineHeight: 1.1, margin: 0 }}
          >
            Egy ajánlatkérés. Egy projektmenedzser.{" "}
            <strong className="serif" style={{ color: "var(--gold)", fontWeight: 400 }}>
              Minden pozíció.
            </strong>
          </h2>
          <p
            style={{
              color: "var(--text-2)",
              fontSize: "1rem",
              lineHeight: 1.7,
              maxWidth: "560px",
              margin: "16px 0 0",
              fontWeight: 300,
            }}
          >
            Iránymutató csomagok, hogy lássa a léptéket. Minden ajánlat egyedileg, az esemény igényei szerint
            áll össze ,  24 órán belül.
          </p>
        </div>
        <a
          href="/Flare_Hostess_Csomagok.pdf"
          target="_blank"
          rel="noopener"
          style={{
            background: "transparent",
            border: "1px solid var(--border)",
            color: "var(--gold)",
            padding: "0 22px",
            height: "44px",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            borderRadius: "99px",
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontSize: "0.74rem",
            textDecoration: "none",
          }}
        >
          <span aria-hidden="true">↓</span> Csomagok PDF
        </a>
      </div>

      <div className="packages-grid">
        {packages.map((pkg, i) => (
          <article
            key={pkg.name}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className={`package-card${pkg.highlight ? " package-card-highlight" : ""}`}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "32px 28px",
              borderRadius: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  color: "var(--gold)",
                  fontFamily: "monospace",
                  fontSize: "0.78rem",
                  letterSpacing: "0.12em",
                  opacity: 0.7,
                }}
              >
                {pkg.tag}
              </span>
              {pkg.highlight ? (
                <span
                  style={{
                    color: "var(--gold)",
                    fontSize: "0.62rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: "999px",
                    border: "1px solid var(--gold)",
                  }}
                >
                  Legnépszerűbb
                </span>
              ) : null}
            </div>

            <div>
              <h3
                className="serif"
                style={{ fontSize: "1.6rem", color: "var(--text)", fontWeight: 400, margin: "0 0 6px" }}
              >
                {pkg.name}
              </h3>
              <p style={{ color: "var(--gold)", fontSize: "0.92rem", margin: 0, fontStyle: "italic" }}>
                {pkg.tagline}
              </p>
            </div>

            <p style={{ color: "var(--text-2)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0 }}>
              {pkg.audience}
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
              {pkg.bullets.map((b) => (
                <li
                  key={b}
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    color: "var(--text-2)",
                    fontSize: "0.88rem",
                    lineHeight: 1.55,
                  }}
                >
                  <span style={{ color: "var(--gold)", opacity: 0.7, fontSize: "0.7rem", marginTop: "2px" }}></span>
                  {b}
                </li>
              ))}
            </ul>

            <p
              style={{
                color: "var(--text-2)",
                fontSize: "0.78rem",
                lineHeight: 1.5,
                margin: "auto 0 0",
                paddingTop: "12px",
                borderTop: "1px solid var(--border)",
              }}
            >
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>Ideális:</strong> {pkg.ideal}
            </p>
          </article>
        ))}
      </div>

      <div style={{ marginTop: "40px", display: "flex", justifyContent: "center" }}>
        <Link
          href="/kapcsolat"
          className="button-link"
          style={{
            background: "var(--accent)",
            color: "var(--bg)",
            padding: "0 30px",
            height: "48px",
            display: "inline-flex",
            alignItems: "center",
            borderRadius: "99px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontSize: "0.82rem",
            textDecoration: "none",
          }}
        >
          Kérje az egyedi ajánlatát
        </Link>
      </div>
    </section>
  );
}
