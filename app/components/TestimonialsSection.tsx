"use client";

import Link from "next/link";
import { googleReviews } from "@/lib/testimonials";
import { siteConfig } from "@/lib/site";
import { IconStar, IconGoogle, IconArrowRight } from "./Icons";
import { Reveal } from "./Reveal";

/**
 * Reviews — an auto-scrolling marquee of real Google reviewers.
 *
 * The 7 invented "Direct" testimonials were deleted. Everything here is a
 * real, externally-verifiable review linked back to the GBP listing.
 *
 * Quote text is not printed: seven blockquotes were the heaviest and
 * least-read block on the page. The full reviewBody still ships inside the
 * Review schema (hidden), so Google keeps indexing it for rich results at
 * zero SEO cost.
 *
 * The marquee is a pure-CSS translateX loop over a doubled list. It pauses
 * on hover so a visitor can actually read a name, and stops entirely under
 * prefers-reduced-motion (where it degrades to a normal scrollable row).
 *
 * Avatars are initials rather than photos: we don't have rights to these
 * people's faces, and pasting stock images of strangers onto real names
 * would be the exact fabrication this redesign removed.
 */

const TINTS = ["#F2F2F2", "#F2F0EA", "#EEF0F2", "#F2EFEF", "#EFF2F0"];
function tintFor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return TINTS[Math.abs(h) % TINTS.length];
}
function initials(name: string): string {
  const p = name.trim().split(/\s+/).filter(Boolean);
  if (!p.length) return "?";
  if (p.length === 1) return p[0].slice(0, 2).toUpperCase();
  return (p[0][0] + p[p.length - 1][0]).toUpperCase();
}

export function TestimonialsSection() {
  const reviews = googleReviews;
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / (reviews.length || 1))
    .toFixed(1)
    .replace(".", ",");

  // Doubled so the translateX(-50%) loop is seamless.
  const track = [...reviews, ...reviews];

  return (
    <section className="fh-reviews" data-track-section="testimonials">
      <Reveal>
        <header className="fh-reviews-head">
          <div className="fh-reviews-score">
            <span className="fh-score-n tnum">{avg}</span>
            <span className="fh-score-stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => <IconStar key={i} size={15} />)}
            </span>
            <span className="fh-score-meta">
              <IconGoogle size={13} />
              {reviews.length} Google értékelés
            </span>
          </div>
          <Link href="/velemenyek" className="fh-reviews-link" data-track-cta="reviews_all">
            Megnézem
            <IconArrowRight size={14} />
          </Link>
        </header>
      </Reveal>

      <div className="fh-marquee" role="list" aria-label="Google értékelések">
        <div className="fh-marquee-track">
          {track.map((r, i) => (
            <div
              key={i}
              className="fh-rv"
              role="listitem"
              aria-hidden={i >= reviews.length}
            >
              <span className="fh-rv-avatar" style={{ background: tintFor(r.name) }} aria-hidden="true">
                {initials(r.name)}
              </span>

              <span className="fh-rv-body">
                <span
                  className="fh-rv-name"
                >
                  <span>{r.name}</span>
                </span>
                <span className="fh-rv-stars" aria-label={`${r.rating} / 5`}>
                  {Array.from({ length: r.rating }).map((_, j) => <IconStar key={j} size={11} />)}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .fh-reviews { padding: 64px 0; }

        .fh-reviews-head {
          display: flex; align-items: center; justify-content: space-between;
          gap: 20px; margin-bottom: 22px; flex-wrap: wrap;
        }
        .fh-reviews-score { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .fh-score-n {
          font-size: 30px; font-weight: 600; letter-spacing: -0.03em;
          color: var(--text); line-height: 1;
        }
        .fh-score-stars { display: inline-flex; gap: 1px; color: var(--gold); }
        .fh-score-meta {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 13.5px; color: var(--text-2);
          padding-left: 10px; border-left: 1px solid var(--border);
        }
        .fh-reviews-link {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 14px; font-weight: 500; color: var(--text);
          text-decoration: none; white-space: nowrap;
          transition: color .15s ease;
        }
        .fh-reviews-link:hover { color: var(--gold); }

        /* Marquee. Masked at both edges so cards fade out rather than
           being clipped hard against the container. */
        .fh-marquee {
          position: relative;
          overflow: hidden;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 14px 0;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
                  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
        }
        .fh-marquee-track {
          display: flex;
          gap: 10px;
          width: max-content;
          animation: fh-scroll 42s linear infinite;
        }
        .fh-marquee:hover .fh-marquee-track { animation-play-state: paused; }
        @keyframes fh-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        .fh-rv {
          flex: 0 0 auto;
          display: flex; align-items: center; gap: 10px;
          padding: 12px 16px;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 999px;
          transition: border-color .18s ease, background .18s ease;
        }
        .fh-rv:hover { border-color: #D8D8D8; background: var(--surface); }

        .fh-rv-avatar {
          width: 30px; height: 30px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 600; color: var(--text-2);
          letter-spacing: 0.02em; flex-shrink: 0;
        }
        .fh-rv-body { display: flex; align-items: center; gap: 9px; white-space: nowrap; }
        .fh-rv-name {
          font-size: 14px; font-weight: 500; color: var(--text);
          letter-spacing: -0.008em;
        }
        .fh-rv-stars { display: inline-flex; gap: 1px; color: var(--gold); flex-shrink: 0; }

        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) { .fh-reviews { padding: 44px 0; } }

        /* Reduced motion: stop the loop, let the user scroll it themselves. */
        @media (prefers-reduced-motion: reduce) {
          .fh-marquee { overflow-x: auto; -webkit-mask-image: none; mask-image: none; }
          .fh-marquee-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
