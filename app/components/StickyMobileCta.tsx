"use client";

import { useEffect, useState } from "react";

/**
 * Mobile-only sticky bottom bar. Shows AFTER the visitor has scrolled
 * past the hero (so it doesn't compete with the inline form there)
 * and stays out of the way on desktop entirely.
 *
 * Buttons carry data-track-cta so clicks land in the CRM's analytics
 * with a distinguishable label from the hero's CTAs ,  that lets us
 * measure whether the sticky bar actually converts.
 */
export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        role="region"
        aria-label="Gyors kapcsolatfelvétel"
        style={{
          position: "fixed",
          left: 0, right: 0, bottom: 0,
          padding: "10px 12px calc(10px + env(safe-area-inset-bottom))",
          display: "flex",
          gap: 8,
          background: "rgba(8,8,8,0.94)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderTop: "1px solid var(--gold-soft)",
          transform: visible ? "translateY(0)" : "translateY(110%)",
          transition: "transform .35s cubic-bezier(.16,1,.3,1)",
          zIndex: 60,
        }}
        className="flare-sticky-mobile-cta"
      >
        <a
          href="tel:+36302336882"
          data-track-cta="sticky_phone"
          style={{
            flex: 1,
            background: "transparent",
            border: "1px solid var(--border)",
            color: "#f0ebe3",
            height: 48,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            borderRadius: 3,
            textDecoration: "none",
            fontSize: "0.88rem",
            fontWeight: 500,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          Hívás
        </a>
        <a
          href="/kapcsolat"
          data-track-cta="sticky_ajanlatkeres"
          style={{
            flex: 1.4,
            background: "#c9a84c",
            color: "#1a1408",
            height: 48,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 3,
            textDecoration: "none",
            fontSize: "0.82rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Ajánlatkérés
        </a>
      </div>

      <style>{`
        .flare-sticky-mobile-cta { display: flex; }
        @media (min-width: 900px) {
          .flare-sticky-mobile-cta { display: none !important; }
        }
      `}</style>
    </>
  );
}
