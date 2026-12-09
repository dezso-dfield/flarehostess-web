"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { IconPhone, IconArrowRight, IconMapPin } from "./Icons";
import { siteConfig } from "@/lib/site";

/**
 * Closing CTA — the last thing a scroller sees, so it should land, not fade.
 *
 * It used to be a grey bordered box, which read as a footnote. It's now
 * photo-backed navy: the strongest visual moment on the page after the hero,
 * which is what the final ask deserves.
 *
 * Two paths, deliberately unequal: calling is primary (a real human answers),
 * the form is the fallback. The address stays because a physical office in the
 * V. kerület is a genuine trust signal for a staffing agency, and it feeds the
 * LocalBusiness schema.
 */
export function CtaSection() {
  return (
    <Reveal as="section" className="fh-cta">
      <div className="fh-cta-inner" data-track-section="closing_cta">
        <div className="fh-cta-media" aria-hidden="true">
          <Image
            src="/media/corporate-event.jpg"
            alt=""
            width={1600}
            height={900}
            className="fh-cta-img"
            sizes="100vw"
          />
          <div className="fh-cta-scrim" />
        </div>

        <div className="fh-cta-body">
          <div className="fh-cta-copy">
            <h2 className="fh-cta-title">Személyzetre van szüksége?</h2>
            <p className="fh-cta-sub">
              Hívjon, és pár órán belül konkrét árat és elérhető embereket küldünk.
              Nincs űrlap, nincs regisztráció.
            </p>
            <p className="fh-cta-addr">
              <IconMapPin size={14} />
              <span>
                {siteConfig.address.streetAddress}, {siteConfig.address.postalCode}{" "}
                {siteConfig.address.locality} · 0-24 elérhető
              </span>
            </p>
          </div>

          <div className="fh-cta-actions">
            <a href="tel:+36302336882" className="fh-cta-primary" data-track-cta="closing_phone">
              <IconPhone size={17} />
              <span className="tnum">+36 30 233 6882</span>
            </a>
            <Link href="/kapcsolat" className="fh-cta-secondary" data-track-cta="closing_quote">
              Ajánlatkérés
              <IconArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .fh-cta { padding: 8px 0 72px; }

        .fh-cta-inner {
          position: relative;
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--navy);
        }

        .fh-cta-media { position: absolute; inset: 0; z-index: 0; }
        .fh-cta-img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center 40%;
        }
        .fh-cta-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(100deg,
            rgba(16,26,46,0.95) 0%,
            rgba(16,26,46,0.88) 45%,
            rgba(16,26,46,0.62) 100%);
        }

        .fh-cta-body {
          position: relative; z-index: 1;
          display: flex; align-items: center; justify-content: space-between;
          gap: 40px; flex-wrap: wrap;
          padding: 52px 48px;
        }

        .fh-cta-copy { min-width: 0; }
        .fh-cta-title {
          margin: 0 0 10px;
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          font-weight: 640; letter-spacing: -0.028em;
          color: var(--on-navy); text-wrap: balance;
        }
        .fh-cta-sub {
          margin: 0 0 14px;
          font-size: 15.5px; line-height: 1.6;
          color: var(--on-navy-2); max-width: 46ch;
        }
        .fh-cta-addr {
          margin: 0;
          display: flex; align-items: center; gap: 7px;
          font-size: 13px; color: var(--on-navy-3);
        }

        .fh-cta-actions { display: flex; gap: 10px; flex-wrap: wrap; }
        .fh-cta-primary, .fh-cta-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          height: 48px; padding: 0 22px;
          border-radius: var(--radius-sm);
          font-size: 14.5px; font-weight: 550;
          text-decoration: none;
          transition: background var(--dur-fast) var(--ease),
                      border-color var(--dur-fast) var(--ease),
                      transform var(--dur-fast) var(--ease);
        }
        .fh-cta-primary {
          background: var(--gold-on-navy); color: var(--navy);
          border: 1px solid var(--gold-on-navy);
        }
        .fh-cta-primary:hover { background: #D6B457; }
        .fh-cta-primary:active { transform: scale(0.985); }
        .fh-cta-secondary {
          background: rgba(255,255,255,0.07); color: var(--on-navy);
          border: 1px solid var(--navy-line);
        }
        .fh-cta-secondary:hover { background: rgba(255,255,255,0.14); }

        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) {
          .fh-cta-body { padding: 34px 20px; gap: 26px; }
          .fh-cta-scrim {
            background: linear-gradient(180deg,
              rgba(16,26,46,0.90) 0%, rgba(16,26,46,0.95) 100%);
          }
          .fh-cta-actions { width: 100%; }
          .fh-cta-primary, .fh-cta-secondary { flex: 1; justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-cta-primary, .fh-cta-secondary { transition: none; }
        }
      `}</style>
    </Reveal>
  );
}
