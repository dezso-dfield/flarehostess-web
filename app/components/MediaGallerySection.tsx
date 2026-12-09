"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Tile = {
  type: "photo" | "video";
  label: string;
  caption: string;
  src?: string;
  span?: "wide" | "tall" | "default";
};

const tiles: Tile[] = [
  { type: "video", label: "Backstage", caption: "Csapat felkészítés a helyszínen", src: "/hero2.jpeg", span: "wide" },
  { type: "photo", label: "Konferencia", caption: "Vendégfogadás és regisztráció" },
  { type: "photo", label: "Gála", caption: "VIP fogadás, exklúzív felszolgálás", span: "tall" },
  { type: "photo", label: "Kiállítás", caption: "Stand asszisztencia, leadgyűjtés", src: "/hero.jpeg" },
  { type: "video", label: "Promóció", caption: "Mintaosztás és aktiváció" },
];

export function MediaGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
    });
    tl.fromTo(headingRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
    tl.fromTo(
      tilesRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
      "-=0.3"
    );
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="content-section media-gallery-section"
      style={{ padding: "96px 0", background: "transparent", border: "none" }}
      aria-label="Galéria"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .media-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              grid-auto-rows: 200px;
              gap: 14px;
            }
            .media-tile {
              position: relative;
              overflow: hidden;
              border-radius: 18px;
              border: 1px solid var(--border);
              background: var(--surface);
              transition: transform 0.5s ease, border-color 0.4s ease;
            }
            .media-tile:hover {
              transform: translateY(-3px);
              border-color: var(--border);
            }
            .media-tile-wide { grid-column: span 2; }
            .media-tile-tall { grid-row: span 2; }
            .media-tile-empty {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              gap: 12px;
              padding: 24px;
              background:
                var(--surface),
                var(--surface);
              text-align: center;
            }
            .media-tile-overlay {
              position: absolute;
              inset: 0;
              padding: 18px 20px;
              display: flex;
              flex-direction: column;
              justify-content: flex-end;
              gap: 4px;
              background: var(--surface);
              color: var(--text);
            }
            .media-tile-badge {
              display: inline-flex;
              align-items: center;
              gap: 6px;
              padding: 4px 10px;
              border-radius: 999px;
              background: transparent;
              border: 1px solid var(--border);
              color: var(--gold);
              font-size: 0.62rem;
              letter-spacing: 0.16em;
              text-transform: uppercase;
              width: fit-content;
            }
            @media (max-width: 900px) {
              .media-grid {
                grid-template-columns: repeat(2, 1fr) !important;
                grid-auto-rows: 180px !important;
              }
              .media-tile-wide { grid-column: span 2 !important; }
              .media-tile-tall { grid-row: span 1 !important; }
              .media-gallery-section { padding: 64px 0 !important; }
            }
          `,
        }}
      />

      <div ref={headingRef} style={{ marginBottom: "48px", maxWidth: "640px" }}>
        <p
          className="section-label"
          style={{ color: "var(--gold)", letterSpacing: "0.18em", fontSize: "0.72rem", marginBottom: "14px" }}
        >
          GALÉRIA
        </p>
        <h2
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--text)", lineHeight: 1.1, margin: 0 }}
        >
          Pillanatok a{" "}
          <strong className="serif" style={{ color: "var(--gold)", fontWeight: 400 }}>
            helyszínekről.
          </strong>
        </h2>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1rem",
            lineHeight: 1.7,
            margin: "16px 0 0",
            fontWeight: 300,
          }}
        >
          Hamarosan: válogatás a legutóbbi rendezvényeink fotó- és videóanyagából. Új tartalmakkal folyamatosan
          frissül.
        </p>
      </div>

      <div className="media-grid">
        {tiles.map((tile, i) => {
          const spanClass =
            tile.span === "wide" ? " media-tile-wide" : tile.span === "tall" ? " media-tile-tall" : "";
          const hasImage = Boolean(tile.src);
          return (
            <div
              key={`${tile.label}-${i}`}
              ref={(el) => {
                tilesRef.current[i] = el;
              }}
              className={`media-tile${spanClass}${hasImage ? "" : " media-tile-empty"}`}
            >
              {hasImage ? (
                <>
                  <Image
                    src={tile.src as string}
                    alt={`${tile.label} ,  ${tile.caption}`}
                    fill
                    sizes="(max-width: 900px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="media-tile-overlay">
                    <span className="media-tile-badge">
                      {tile.type === "video" ? "▶ Videó" : "✦ Fotó"} · {tile.label}
                    </span>
                    <span style={{ fontSize: "0.92rem", lineHeight: 1.4 }}>{tile.caption}</span>
                  </div>
                </>
              ) : (
                <>
                  <span className="media-tile-badge">
                    {tile.type === "video" ? "▶ Videó" : "✦ Fotó"} · hamarosan
                  </span>
                  <span
                    className="serif"
                    style={{ color: "var(--text)", fontSize: "1.15rem", fontWeight: 400, marginTop: "4px" }}
                  >
                    {tile.label}
                  </span>
                  <span style={{ color: "var(--text-2)", fontSize: "0.82rem", lineHeight: 1.5 }}>
                    {tile.caption}
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
