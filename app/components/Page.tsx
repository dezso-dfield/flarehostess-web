"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { IconArrowRight, IconPhone } from "./Icons";

/**
 * Shared page primitives.
 *
 * Every inner page was hand-rolling its own hero, card grid and CTA, which
 * is why the dark→light migration broke 53 files at once. These give the
 * whole site one spacing scale, one border weight and one motion curve, so
 * the next theme change is a token edit rather than a sweep.
 */

/** Page header: eyebrow → h1 → lede. Optional inline actions. */
export function PageHead({
  eyebrow,
  title,
  lede,
  actions,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <Reveal>
      <header className="fh-ph">
        {eyebrow ? <p className="fh-ph-eyebrow">{eyebrow}</p> : null}
        <h1 className="fh-ph-title">{title}</h1>
        {lede ? <p className="fh-ph-lede">{lede}</p> : null}
        {actions ? <div className="fh-ph-actions">{actions}</div> : null}
      </header>

      <style>{`
        .fh-ph {
          padding: 56px 0 40px;
          border-bottom: 1px solid var(--border);
          margin-bottom: 48px;
        }
        .fh-ph-eyebrow {
          margin: 0 0 12px;
          font-size: 12.5px; font-weight: 500;
          color: var(--gold);
          letter-spacing: 0.02em;
        }
        .fh-ph-title {
          margin: 0;
          font-size: clamp(1.9rem, 3.6vw, 3rem);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.08;
          color: var(--text);
          max-width: 19ch;
          text-wrap: balance;
        }
        .fh-ph-lede {
          margin: 16px 0 0;
          font-size: 16.5px; line-height: 1.6;
          color: var(--text-2);
          max-width: 58ch;
        }
        .fh-ph-actions { display: flex; gap: 10px; margin-top: 24px; flex-wrap: wrap; }
        @media (max-width: 900px) {
          .fh-ph { padding: 36px 0 28px; margin-bottom: 32px; }
        }
      `}</style>
    </Reveal>
  );
}

/** Section with an optional heading + trailing link. */
export function Section({
  title,
  sub,
  link,
  children,
}: {
  title?: string;
  sub?: string;
  link?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section className="fh-sec">
      {(title || link) && (
        <Reveal>
          <div className="fh-sec-head">
            <div>
              {title ? <h2 className="fh-sec-title">{title}</h2> : null}
              {sub ? <p className="fh-sec-sub">{sub}</p> : null}
            </div>
            {link ? (
              <Link href={link.href} className="fh-sec-link">
                {link.label}
                <IconArrowRight size={14} />
              </Link>
            ) : null}
          </div>
        </Reveal>
      )}
      {children}

      <style>{`
        .fh-sec { padding-bottom: 64px; }
        .fh-sec-head {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 20px; margin-bottom: 24px; flex-wrap: wrap;
        }
        .fh-sec-title {
          margin: 0 0 5px;
          font-size: clamp(1.3rem, 2.2vw, 1.7rem);
          font-weight: 620; letter-spacing: -0.024em; color: var(--text);
        }
        .fh-sec-sub { margin: 0; font-size: 14.5px; color: var(--text-2); max-width: 58ch; }
        .fh-sec-link {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 14px; font-weight: 500; color: var(--text);
          text-decoration: none; white-space: nowrap;
          transition: color .15s ease;
        }
        .fh-sec-link:hover { color: var(--gold); }
        @media (max-width: 900px) { .fh-sec { padding-bottom: 44px; } }
      `}</style>
    </section>
  );
}

/**
 * Hairline card grid. Cards share 1px gaps against a border-coloured
 * background, so the "borders" are the gaps — one rule instead of N.
 */
export function CardGrid({ min = 280, children }: { min?: number; children: ReactNode }) {
  return (
    <Reveal stagger className="fh-grid">
      {children}
      <style>{`
        .fh-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(${min}px, 1fr));
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
        }
      `}</style>
    </Reveal>
  );
}

export function Card({
  icon,
  title,
  text,
  href,
  meta,
}: {
  icon?: ReactNode;
  title: string;
  text?: string;
  href?: string;
  meta?: string;
}) {
  const inner = (
    <>
      {(icon || meta) && (
        <div className="fh-card-top">
          {icon ? <span className="fh-card-icon">{icon}</span> : <span />}
          {meta ? <span className="fh-card-meta tnum">{meta}</span> : null}
        </div>
      )}
      <h3 className="fh-card-title">{title}</h3>
      {text ? <p className="fh-card-text">{text}</p> : null}
      {href ? (
        <span className="fh-card-cta">
          Részletek
          <IconArrowRight size={14} />
        </span>
      ) : null}

      <style>{`
        .fh-card, a.fh-card {
          background: var(--bg);
          padding: 22px 22px 24px;
          display: flex; flex-direction: column; gap: 9px;
          text-decoration: none;
          transition: background .18s ease;
        }
        .fh-card:hover, a.fh-card:hover { background: var(--surface); }
        .fh-card-top {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 4px;
        }
        .fh-card-icon {
          display: inline-flex; align-items: center; justify-content: center;
          width: 34px; height: 34px;
          border: 1px solid var(--border); border-radius: var(--radius-sm);
          color: var(--gold); background: var(--bg);
        }
        .fh-card-meta { font-size: 12px; font-weight: 600; color: var(--text-3); letter-spacing: 0.04em; }
        .fh-card-title {
          margin: 0; font-size: 15.5px; font-weight: 600;
          letter-spacing: -0.014em; color: var(--text);
        }
        .fh-card-text { margin: 0; font-size: 14px; line-height: 1.6; color: var(--text-2); }
        .fh-card-cta {
          display: inline-flex; align-items: center; gap: 5px;
          margin-top: auto; padding-top: 8px;
          font-size: 13.5px; font-weight: 500; color: var(--text);
          transition: gap .18s ease, color .18s ease;
        }
        a.fh-card:hover .fh-card-cta { gap: 8px; color: var(--gold); }
        .tnum { font-variant-numeric: tabular-nums; }
      `}</style>
    </>
  );

  return href ? (
    <Link href={href} className="fh-card">{inner}</Link>
  ) : (
    <div className="fh-card">{inner}</div>
  );
}

/** Closing call-to-action, reused across every inner page. */
export function PageCta({
  title = "Személyzetre van szüksége?",
  text = "Hívjon, és pár órán belül konkrét árat és elérhető embereket küldünk.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <Reveal>
      <div className="fh-pcta" data-track-section="page_cta">
        <div>
          <h2 className="fh-pcta-title">{title}</h2>
          <p className="fh-pcta-text">{text}</p>
        </div>
        <div className="fh-pcta-actions">
          <a href="tel:+36302336882" className="fh-pcta-primary" data-track-cta="page_cta_phone">
            <IconPhone size={16} />
            <span className="tnum">+36 30 233 6882</span>
          </a>
          <Link href="/kapcsolat" className="fh-pcta-secondary" data-track-cta="page_cta_quote">
            Ajánlatkérés
            <IconArrowRight size={15} />
          </Link>
        </div>
      </div>

      <style>{`
        .fh-pcta {
          border: 1px solid var(--border);
          border-radius: var(--radius);
          background: var(--surface);
          padding: 32px 34px;
          margin-bottom: 64px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 28px; flex-wrap: wrap;
        }
        .fh-pcta-title {
          margin: 0 0 5px; font-size: 1.35rem; font-weight: 620;
          letter-spacing: -0.024em; color: var(--text);
        }
        .fh-pcta-text { margin: 0; font-size: 14.5px; color: var(--text-2); max-width: 52ch; }
        .fh-pcta-actions { display: flex; gap: 10px; flex-wrap: wrap; flex-shrink: 0; }
        .fh-pcta-primary, .fh-pcta-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          height: 42px; padding: 0 17px; border-radius: var(--radius-sm);
          font-size: 14.5px; font-weight: 500; text-decoration: none;
          transition: background .15s ease, border-color .15s ease;
        }
        .fh-pcta-primary { background: var(--accent); color: #fff; border: 1px solid var(--accent); }
        .fh-pcta-primary:hover { background: var(--accent-hover); }
        .fh-pcta-secondary { background: var(--bg); color: var(--text); border: 1px solid var(--border); }
        .fh-pcta-secondary:hover { border-color: #D4D4D4; }
        .tnum { font-variant-numeric: tabular-nums; }
        @media (max-width: 900px) {
          .fh-pcta { padding: 24px 20px; margin-bottom: 44px; }
          .fh-pcta-actions { width: 100%; }
          .fh-pcta-primary, .fh-pcta-secondary { flex: 1; justify-content: center; }
        }
      `}</style>
    </Reveal>
  );
}
