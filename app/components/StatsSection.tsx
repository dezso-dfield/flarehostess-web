"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stats = [
  { value: "200+", label: "Sikeres rendezvény" },
  { value: "50+", label: "Elégedett partner" },
  { value: "100+", label: "Aktív hostess" },
  { value: "24h", label: "Válaszidő" },
];

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-track-section="stats"
      className="stats-grid-premium"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "16px",
        padding: "0",
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media (max-width: 900px) {
          .stats-grid-premium {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `,
        }}
      />
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          ref={(el) => {
            itemsRef.current[i] = el;
          }}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "20px",
            padding: "36px 28px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <span
            className="serif"
            style={{
              fontSize: "2.4rem",
              fontWeight: 400,
              color: "var(--gold)",
              lineHeight: 1,
            }}
          >
            {stat.value}
          </span>
          <span
            style={{
              fontSize: "0.8rem",
              color: "var(--text-2)",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              fontWeight: 500,
            }}
          >
            {stat.label}
          </span>
        </div>
      ))}
    </section>
  );
}
