"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const roles = [
  {
    title: "Hostess",
    description:
      "Vendégfogadás, regisztráció, VIP kíséret, koordináció. Diszkrét, elegáns, többnyelvű ,  a rendezvény háziasszonya."
  },
  {
    title: "Host",
    description:
      "Férfi host komoly céges eseményekre, diplomáciai fogadásokra és felsővezetői vendéglátásra. Ugyanaz a feladatkör, kifejezetten kért megjelenéssel."
  },
  {
    title: "Promóter",
    description:
      "Aktív értékesítés, kóstoltatás, mintaosztás, lead gyűjtés. Energikus, extrovertált, eredményorientált ,  a márka első vonalában."
  },
  {
    title: "Logisztikai segítő",
    description:
      "Beüzemelés, pakolás, eszközmozgatás, helyszín előkészítés, leszerelés. Erős, gyors, megbízható ,  a rendezvény háttere."
  },
  {
    title: "Pakoló",
    description:
      "Bútor- és kellékmozgatás, csomagolás, raktárkezelés esemény előtt és után. Külön költözési projektekre is hívható."
  },
  {
    title: "Helyszíni koordinátor",
    description:
      "A csapat főnöke a helyszínen. Briefing, beosztás, problémamegoldás, ügyfél kapcsolat. 4+ fős projekteknél kötelező."
  }
];

export function RolesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%"
      }
    });

    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );

    tl.fromTo(
      cardsRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out"
      },
      "-=0.5"
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="content-section roles-section"
      style={{ padding: "80px 0", background: "transparent", border: "none" }}
      aria-label="Szerepkörök, amiket biztosítunk"
    >
      <div ref={headingRef} className="section-heading roles-heading" style={{ marginBottom: "3.5rem" }}>
        <p
          className="section-label"
          style={{
            color: "var(--gold)",
            letterSpacing: "0.18em",
            fontSize: "0.72rem",
            marginBottom: "1rem"
          }}
        >
          MINDEN SZEREPKÖR
        </p>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)" }}>
          Hostess, host, promóter,{" "}
          <strong className="serif" style={{ color: "var(--gold)", fontWeight: 400 }}>
            logisztika.
          </strong>
        </h2>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1rem",
            lineHeight: 1.7,
            maxWidth: "640px",
            margin: "16px 0 0",
            fontWeight: 300
          }}
        >
          Egy ajánlatkérés, egy projektmenedzser. Minden pozíció, ami egy rendezvényen kell ,  a
          vendégfogadástól a leszerelésig.
        </p>
      </div>

      <div
        className="icon-grid roles-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px"
        }}
      >
        {roles.map((role, i) => (
          <article
            key={role.title}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className="icon-card"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "36px 28px",
              borderRadius: "20px",
              transition: "transform 0.4s ease, border-color 0.4s ease"
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            
            <h3
              className="serif"
              style={{
                fontSize: "1.35rem",
                marginBottom: "10px",
                color: "var(--text)",
                fontWeight: 400
              }}
            >
              {role.title}
            </h3>
            <p
              style={{
                color: "var(--text-2)",
                lineHeight: 1.7,
                fontSize: "0.92rem",
                fontWeight: 300,
                margin: 0
              }}
            >
              {role.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
