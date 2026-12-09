"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const offers = [
  {
    title: "Rendezvény",
    description: "Kiemelt regisztráció és vendégfogadás a legmagasabb szakmai színvonalon."
  },
  {
    title: "Promóció",
    description: "Hiteles márkaképviselet és energikus aktiváció minden célcsoportnak."
  },
  {
    title: "Kiállítás",
    description: "Proaktív stand támogatás, többnyelvű leadgyűjtés és információszolgáltatás."
  }
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      }
    });

    tl.fromTo(headingRef.current, 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );

    tl.fromTo(cardsRef.current, 
      { opacity: 0, y: 40 },
      {
        opacity: 1, 
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.5"
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="content-section features-premium-section" style={{ padding: "80px 0", background: "transparent", border: "none" }}>
      <div ref={headingRef} className="section-heading features-premium-heading" style={{ marginBottom: "3.5rem" }}>
        <p className="section-label" style={{ color: "var(--gold)", letterSpacing: "0.18em", fontSize: "0.72rem", marginBottom: "1rem" }}>AMIT ADUNK</p>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)" }}>
          Egyszerű, gyors, <strong className="serif" style={{ color: "var(--gold)", fontWeight: 400 }}>reprezentatív.</strong>
        </h2>
      </div>

      <div className="icon-grid features-premium-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
        {offers.map((offer, i) => (
          <article
            key={offer.title}
            ref={el => { cardsRef.current[i] = el; }}
            className="icon-card"
            data-feature-card="true"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "40px 32px",
              borderRadius: "20px",
              transition: "transform 0.4s ease, border-color 0.4s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--border)"}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
          >
            

            <h3 className="serif" style={{ fontSize: "1.4rem", marginBottom: "12px", color: "var(--text)", fontWeight: 400 }}>{offer.title}</h3>
            <p style={{ color: "var(--text-2)", lineHeight: 1.7, fontSize: "0.92rem", fontWeight: 300 }}>{offer.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
