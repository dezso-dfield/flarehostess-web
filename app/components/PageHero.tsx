"use client";

import Link from "next/link";
import Image from "next/image";
import { IconPhone, IconArrowRight } from "./Icons";

/**
 * Photo-backed page header.
 *
 * The interior pages all opened with a bare heading on white, so they read as
 * documents while the homepage read as a product. This is the fix — and it's
 * deliberately one shared component rather than three bespoke headers, because
 * the thing that makes a site feel designed is that its pages open the same
 * way, not that each one is individually clever.
 *
 * Same navy + scrim + gold-accent language as the homepage hero, so the
 * transition between them is continuous.
 */

export type Stat = { n: string; l: string };

export function PageHero({
  eyebrow,
  title,
  sub,
  image,
  stats,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  image: string;
  stats?: Stat[];
  primary?: { href: string; label: string; phone?: boolean };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="fh-phero" data-track-section="page_hero">
      <div className="fh-phero-media" aria-hidden="true">
        <Image
          src={image}
          alt=""
          width={1600}
          height={900}
          priority
          className="fh-phero-img"
          sizes="100vw"
        />
        <div className="fh-phero-scrim" />
      </div>

      <div className="fh-phero-body">
        <p className="fh-phero-eyebrow">{eyebrow}</p>
        <h1 className="fh-phero-title">{title}</h1>
        <p className="fh-phero-sub">{sub}</p>

        {(primary || secondary) && (
          <div className="fh-phero-actions">
            {primary &&
              (primary.phone ? (
                <a href={primary.href} className="fh-phero-primary" data-track-cta="pagehero_phone">
                  <IconPhone size={16} />
                  <span className="tnum">{primary.label}</span>
                </a>
              ) : (
                <Link href={primary.href} className="fh-phero-primary" data-track-cta="pagehero_primary">
                  {primary.label}
                  <IconArrowRight size={15} />
                </Link>
              ))}
            {secondary && (
              <Link href={secondary.href} className="fh-phero-secondary" data-track-cta="pagehero_secondary">
                {secondary.label}
                <IconArrowRight size={15} />
              </Link>
            )}
          </div>
        )}
      </div>

      {stats && stats.length > 0 && (
        <div className="fh-phero-stats">
          {stats.map((s) => (
            <div key={s.l} className="fh-phero-stat">
              <span className="fh-phero-n tnum">{s.n}</span>
              <span className="fh-phero-l">{s.l}</span>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .fh-phero {
          position: relative;
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--navy);
          margin-bottom: 72px;
        }
        .fh-phero-media { position: absolute; inset: 0; z-index: 0; }
        .fh-phero-img { width: 100%; height: 100%; object-fit: cover; object-position: center 38%; }
        .fh-phero-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(100deg,
            rgba(16,26,46,0.95) 0%, rgba(16,26,46,0.87) 46%, rgba(16,26,46,0.55) 100%);
        }

        .fh-phero-body {
          position: relative; z-index: 1;
          padding: 68px 48px 60px;
          max-width: 60ch;
        }
        .fh-phero-eyebrow {
          margin: 0 0 14px;
          font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em;
          color: var(--gold-on-navy);
        }
        .fh-phero-title {
          margin: 0 0 14px;
          font-size: clamp(1.9rem, 3.2vw, 2.9rem);
          line-height: 1.08; letter-spacing: -0.03em; font-weight: 650;
          color: var(--on-navy);
          text-wrap: balance;
          hyphens: auto; overflow-wrap: break-word;
        }
        .fh-phero-sub {
          margin: 0;
          font-size: 16px; line-height: 1.62;
          color: var(--on-navy-2);
          max-width: 48ch;
        }

        .fh-phero-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 24px; }
        .fh-phero-primary, .fh-phero-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          height: 46px; padding: 0 20px;
          border-radius: var(--radius-sm);
          font-size: 14.5px; font-weight: 550; text-decoration: none;
          transition: background var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
        }
        .fh-phero-primary {
          background: var(--gold-on-navy); color: var(--navy);
          border: 1px solid var(--gold-on-navy);
        }
        .fh-phero-primary:hover { background: #D6B457; }
        .fh-phero-primary:active { transform: scale(0.985); }
        .fh-phero-secondary {
          background: rgba(255,255,255,0.07); color: var(--on-navy);
          border: 1px solid var(--navy-line);
        }
        .fh-phero-secondary:hover { background: rgba(255,255,255,0.14); }

        .fh-phero-stats {
          position: relative; z-index: 1;
          display: grid; grid-template-columns: repeat(4, 1fr);
          background: var(--navy-2);
          border-top: 1px solid var(--navy-line);
        }
        .fh-phero-stat { padding: 18px 24px; display: flex; flex-direction: column; gap: 3px; }
        .fh-phero-stat + .fh-phero-stat { border-left: 1px solid var(--navy-line); }
        .fh-phero-n {
          font-size: 21px; font-weight: 650;
          letter-spacing: -0.02em; color: var(--gold-on-navy);
        }
        .fh-phero-l { font-size: 12.5px; color: var(--on-navy-3); }

        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) {
          .fh-phero { margin-bottom: 48px; }
          .fh-phero-body { padding: 40px 20px 36px; }
          .fh-phero-scrim {
            background: linear-gradient(180deg,
              rgba(16,26,46,0.90) 0%, rgba(16,26,46,0.95) 100%);
          }
          .fh-phero-stats { grid-template-columns: 1fr 1fr; }
          .fh-phero-stat:nth-child(3) { border-left: none; }
          .fh-phero-stat:nth-child(n+3) { border-top: 1px solid var(--navy-line); }
          .fh-phero-actions { width: 100%; }
          .fh-phero-primary, .fh-phero-secondary { flex: 1; justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-phero-primary, .fh-phero-secondary { transition: none; }
        }
      `}</style>
    </section>
  );
}
