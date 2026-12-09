"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

const trustPoints = [
  {
    title: "Személyre szabott csapat",
    text: "Minden projektre dedikáltan válogatjuk ki a hostesseket tapasztalat, nyelvtudás és megjelenés alapján.",
  },
  {
    title: "Teljes körű háttértámogatás",
    text: "Koordinátor a helyszínen, tartalék személyzet készenlétben, és 0-24 elérhetőség az esemény ideje alatt.",
  },
  {
    icon: "▣",
    title: "Transzparens árazás",
    text: "Nincs rejtett költség. Részletes ajánlat előre, a végleges létszám és feladatkör alapján kalkulálva.",
  },
];

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });

    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );

    tl.fromTo(
      cardsRef.current,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.4"
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "24px",
        padding: "72px 48px",
        display: "flex",
        flexDirection: "column",
        gap: "48px",
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .trust-grid-premium {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .trust-card-premium {
          transition: all 0.35s ease;
        }
        .trust-card-premium:hover {
          border-color: var(--border) !important;
          transform: translateY(-2px);
        }
        @media (max-width: 900px) {
          .trust-grid-premium {
            grid-template-columns: 1fr !important;
          }
          .trust-section-inner {
            padding: 48px 24px !important;
          }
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
        }}
      >
        <div style={{ maxWidth: "520px" }}>
          <p
            className="section-label"
            style={{
              color: "var(--gold)",
              letterSpacing: "0.18em",
              fontSize: "0.72rem",
              marginBottom: "14px",
            }}
          >
            MIÉRT MI
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 300,
              color: "var(--text)",
              lineHeight: 1.1,
            }}
          >
            Ami megkülönböztet{" "}
            <strong
              className="serif"
              style={{ color: "var(--gold)", fontWeight: 400 }}
            >
              minket.
            </strong>
          </h2>
        </div>
        <Link
          href="/szolgaltatasok"
          className="ghost-link"
          style={{
            background: "transparent",
            border: "1px solid var(--border)",
            color: "var(--text)",
            padding: "0 24px",
            height: "42px",
            display: "flex",
            alignItems: "center",
            borderRadius: "99px",
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontSize: "0.75rem",
            textDecoration: "none",
          }}
        >
          Szolgáltatások
        </Link>
      </div>

      <div className="trust-grid-premium">
        {trustPoints.map((point, i) => (
          <article
            key={point.title}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className="trust-card-premium"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "18px",
              padding: "32px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <span
              style={{
                color: "var(--gold)",
                fontSize: "1.3rem",
                opacity: 0.6,
              }}
            >
              {point.icon}
            </span>
            <div>
              <h3
                className="serif"
                style={{
                  fontSize: "1.2rem",
                  color: "var(--text)",
                  marginBottom: "10px",
                  fontWeight: 400,
                }}
              >
                {point.title}
              </h3>
              <p
                style={{
                  color: "var(--text-2)",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {point.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
