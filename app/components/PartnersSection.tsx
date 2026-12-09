"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "./Reveal";

/**
 * Partner logo band.
 *
 * The supplied set is wildly inconsistent — Red Lemon is white, Lárifári bright
 * yellow, Essence magenta, Floating Lotus navy, alkalmimunkaero.hu a green
 * gradient. There is no single background on which all six are both legible and
 * harmonious, which is the whole design problem here.
 *
 * Solution: a navy band, with every logo flattened to a white silhouette
 * (`brightness(0) invert(1)` maps any opaque pixel to white regardless of its
 * source colour). Six mismatched marks become one coherent row, white-on-white
 * is solved, and the band gives the logos room to be genuinely large.
 *
 * On hover the card flips to white and the logo returns to full colour — which
 * is also the only treatment that works for the navy logo, since restoring its
 * colour on a navy ground would make it vanish.
 */

type Partner = { slug: string; name: string; href?: string };

const PARTNERS: Partner[] = [
  { slug: "event-csoport",  name: "Event Csoport" },
  { slug: "larifari",       name: "Lárifári" },
  { slug: "essence",        name: "Essence Cosmetics" },
  { slug: "red-lemon",      name: "Red Lemon" },
  { slug: "floating-lotus", name: "Floating Lotus" },
  { slug: "alkalmimunkaero", name: "alkalmimunkaero.hu", href: "https://alkalmimunkaero.hu" },
];

function Logo({ p }: { p: Partner }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="fh-partner-word">{p.name}</span>;
  return (
    <Image
      src={`/partners/${p.slug}.png`}
      alt={p.name}
      width={220}
      height={72}
      onError={() => setFailed(true)}
      className="fh-partner-img"
    />
  );
}

export function PartnersSection() {
  return (
    <section className="fh-partners" data-track-section="partners">
      <Reveal>
        <div className="fh-partners-head">
          <p className="fh-partners-eyebrow">Referenciák</p>
          <h2 className="fh-partners-title">Akikkel rendszeresen dolgozunk</h2>
        </div>
      </Reveal>

      <Reveal stagger className="fh-partners-row">
        {PARTNERS.map((p) =>
          p.href ? (
            <a
              key={p.slug}
              href={p.href}
              target="_blank"
              rel="noopener"
              className="fh-partner"
              title={p.name}
              data-track-cta={`partner_${p.slug}`}
            >
              <Logo p={p} />
            </a>
          ) : (
            <div key={p.slug} className="fh-partner" title={p.name}>
              <Logo p={p} />
            </div>
          ),
        )}
      </Reveal>

      <style>{`
        .fh-partners {
          background: var(--navy);
          border-radius: var(--radius);
          padding: 52px 48px 48px;
          margin: 88px 0;
        }

        .fh-partners-head { margin-bottom: 32px; }
        .fh-partners-eyebrow {
          margin: 0 0 10px;
          font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em;
          color: var(--gold-on-navy);
        }
        .fh-partners-title {
          margin: 0;
          font-size: clamp(1.4rem, 2.2vw, 1.8rem);
          line-height: 1.2; letter-spacing: -0.026em; font-weight: 620;
          color: var(--on-navy);
        }

        .fh-partners-row {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 12px;
        }

        .fh-partner {
          display: flex; align-items: center; justify-content: center;
          min-height: 128px;
          padding: 24px 20px;
          background: var(--navy-2);
          border: 1px solid var(--navy-line);
          border-radius: var(--radius-sm);
          transition: background .25s ease, border-color .25s ease, transform .25s ease;
        }
        .fh-partner:hover {
          background: #fff;
          border-color: #fff;
          transform: translateY(-4px);
        }

        /* Any opaque pixel → white, whatever colour it started as. This is what
           makes five clashing marks read as one set. */
        .fh-partner-img {
          max-width: 100%;
          width: auto; height: auto;
          max-height: 62px;
          object-fit: contain;
          filter: brightness(0) invert(1);
          opacity: 0.72;
          transition: filter .25s ease, opacity .25s ease;
        }
        .fh-partner:hover .fh-partner-img {
          filter: none;
          opacity: 1;
        }

        .fh-partner-word {
          font-size: 15px; font-weight: 550; color: var(--on-navy-2);
          letter-spacing: -0.01em; text-align: center;
          transition: color .25s ease;
        }
        .fh-partner:hover .fh-partner-word { color: var(--navy); }

        @media (max-width: 900px) {
          .fh-partners { padding: 36px 20px 32px; margin: 56px 0; }
          .fh-partners-row { grid-template-columns: repeat(3, 1fr); }
          .fh-partner { min-height: 104px; }
          .fh-partner-img { max-height: 48px; }
        }
        @media (max-width: 560px) {
          .fh-partners-row { grid-template-columns: repeat(2, 1fr); }
          .fh-partner { min-height: 92px; padding: 18px 14px; }
          .fh-partner-img { max-height: 42px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-partner { transition: background .25s ease, border-color .25s ease; }
          .fh-partner:hover { transform: none; }
        }
      `}</style>
    </section>
  );
}
