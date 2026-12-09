"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { teamMembers } from "@/lib/team";

export function TeamPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.fromTo(cardsRef.current, 
      { opacity: 0, scale: 0.95, y: 30 },
      {
        opacity: 1, 
        scale: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="content-section team-preview-section" style={{ padding: "80px 40px" }}>
      <div className="section-heading" style={{ textAlign: "center", margin: "0 auto 4rem auto" }}>
        <p className="section-label" style={{ color: "var(--gold)" }}>Csapat</p>
        <h2 style={{ fontSize: "2.5rem" }}>Modern, egységes, <strong className="serif" style={{ color: "var(--gold)" }}>felkészült.</strong></h2>
      </div>
      <div className="team-preview team-compact team-preview-row" style={{ display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap" }}>
        {teamMembers.slice(0, 3).map((member, i) => (
          <article 
            key={member.name} 
            ref={el => { cardsRef.current[i] = el; }}
            className="team-card circle-card"
            data-team-preview-card="true"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "40px 32px",
              borderRadius: "24px",
              minWidth: "280px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center"
            }}
          >
            <span className="mini-avatar" style={{ 
              width: "64px", 
              height: "64px", 
              fontSize: "1.5rem", 
              background: "var(--accent)", 
              color: "var(--bg)",
              marginBottom: "24px",
              
            }}>
              {member.name.slice(0, 1)}
            </span>
            <h3 className="serif" style={{ fontSize: "1.3rem", color: "var(--text)", marginBottom: "8px" }}>{member.name}</h3>
            <p className="team-role" style={{ color: "var(--text-2)", fontSize: "0.85rem", letterSpacing: "0.1em" }}>{member.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
