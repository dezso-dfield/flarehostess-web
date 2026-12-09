"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { IconArrowRight } from "./Icons";

/**
 * Work gallery — an editorial bento rather than a uniform grid.
 *
 * A 4-up row of equal tiles reads as a product listing. Staffing is sold on
 * atmosphere, so the composition is deliberately uneven: one tall anchor image
 * carries the section, the rest support it. Unequal weight is what makes a
 * photo grid feel art-directed instead of templated.
 *
 * Captions name the kind of room, not a client — we're not claiming these are
 * our own shoots.
 */

type Shot = {
  src: string;
  label: string;
  meta: string;
  area: string;
};

const SHOTS: Shot[] = [
  { src: "/media/venue-night.jpg",     label: "Gálavacsora",      meta: "Felszolgálók · 12 fő", area: "a" },
  { src: "/media/reception-desk.jpg",  label: "Regisztráció",     meta: "Hostess · 4 fő",       area: "b" },
  { src: "/media/champagne-tray.jpg",  label: "Állófogadás",      meta: "Felszolgálók · 8 fő",  area: "c" },
  { src: "/media/product-sampling.jpg",label: "Termékbemutató",   meta: "Promóter · 6 fő",      area: "d" },
  { src: "/media/team-briefing.jpg",   label: "Eligazítás",       meta: "Koordinátor",          area: "e" },
];

export function WorkGallery() {
  return (
    <section className="fh-work" data-track-section="work">
      <Reveal>
        <div className="fh-work-head">
          <div>
            <p className="fh-work-eyebrow">Munkáink</p>
            <h2 className="fh-work-title">Ilyen termekben dolgozunk</h2>
          </div>
          <Link href="/munkaink" className="fh-work-all" data-track-cta="work_all">
            Összes referencia
            <IconArrowRight size={15} />
          </Link>
        </div>
      </Reveal>

      <Reveal stagger className="fh-work-grid">
        {SHOTS.map((s) => (
          <figure key={s.src} className="fh-shot" data-area={s.area}>
            <Image
              src={s.src}
              alt=""
              width={1200}
              height={900}
              className="fh-shot-img"
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <div className="fh-shot-veil" />
            <figcaption className="fh-shot-cap">
              <span className="fh-shot-label">{s.label}</span>
              <span className="fh-shot-meta">{s.meta}</span>
            </figcaption>
          </figure>
        ))}
      </Reveal>

      <style>{`
        .fh-work { margin: 88px 0; }

        .fh-work-head {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 20px; flex-wrap: wrap;
          margin-bottom: 28px;
        }
        .fh-work-eyebrow {
          margin: 0 0 10px;
          font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em;
          color: var(--gold);
        }
        .fh-work-title {
          margin: 0;
          font-size: clamp(1.55rem, 2.6vw, 2.1rem);
          line-height: 1.15; letter-spacing: -0.028em; font-weight: 640;
          color: var(--text); text-wrap: balance;
        }
        .fh-work-all {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 14px; font-weight: 550;
          color: var(--text-2); text-decoration: none;
          transition: color var(--dur-fast) var(--ease), gap var(--dur) var(--ease-out);
        }
        .fh-work-all:hover { color: var(--text); gap: 11px; }

        /* Deliberately uneven: 'a' is a tall anchor spanning both rows. */
        .fh-work-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: 220px 220px;
          grid-template-areas:
            "a a b c"
            "a a d e";
          gap: 12px;
        }
        .fh-shot[data-area="a"] { grid-area: a; }
        .fh-shot[data-area="b"] { grid-area: b; }
        .fh-shot[data-area="c"] { grid-area: c; }
        .fh-shot[data-area="d"] { grid-area: d; }
        .fh-shot[data-area="e"] { grid-area: e; }

        .fh-shot {
          position: relative;
          margin: 0;
          overflow: hidden;
          border-radius: var(--radius-sm);
          background: var(--navy);
        }
        .fh-shot-img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform var(--dur-slow) var(--ease-out);
        }
        .fh-shot:hover .fh-shot-img { transform: scale(1.06); }

        /* Navy-tinted veil: five unrelated photos need a common cast to read as
           one set, and it's what makes the caption legible over any frame. */
        .fh-shot-veil {
          position: absolute; inset: 0;
          background: linear-gradient(180deg,
            rgba(16,26,46,0.10) 40%, rgba(16,26,46,0.82) 100%);
          transition: opacity var(--dur) var(--ease);
        }
        .fh-shot:hover .fh-shot-veil { opacity: 0.8; }

        .fh-shot-cap {
          position: absolute; left: 0; right: 0; bottom: 0;
          padding: 14px 16px;
          display: flex; flex-direction: column; gap: 2px;
        }
        .fh-shot-label {
          font-size: 14.5px; font-weight: 600;
          letter-spacing: -0.012em; color: #fff;
        }
        .fh-shot-meta {
          font-size: 12px; color: var(--gold-on-navy);
          font-variant-numeric: tabular-nums;
        }
        .fh-shot[data-area="a"] .fh-shot-label { font-size: 18px; }

        @media (max-width: 900px) {
          .fh-work { margin: 56px 0; }
          .fh-work-grid {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: 200px 150px 150px;
            grid-template-areas:
              "a a"
              "b c"
              "d e";
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-shot-img, .fh-shot-veil, .fh-work-all { transition: none; }
          .fh-shot:hover .fh-shot-img { transform: none; }
        }
      `}</style>
    </section>
  );
}
