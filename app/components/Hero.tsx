"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QuickQuoteForm } from "./QuickQuoteForm";
import { IconPhone, IconStar, IconArrowRight, IconCheck } from "./Icons";

/**
 * Hero — video ground, white card, navy proof band.
 *
 * Researched against the market leaders. Premier Staff (navy + gold) and
 * Eleven8 (black + white) both run disciplined monochrome UIs and let event
 * footage carry the colour and energy. We do the same: the video is the only
 * source of colour above the fold, and the UI stays out of its way.
 *
 * Structure is still driven by the analytics: 95% of visits used to end
 * inside 15 seconds without scrolling, so proof → claim → action → substance
 * all sits above the fold, and the form is never more than one glance away.
 */

const PROOF = [
  { n: "300+",   l: "ellenőrzött munkatárs" },
  { n: "200+",   l: "lebonyolított rendezvény" },
  { n: "24 óra", l: "garantált válaszidő" },
  { n: "5,0",    l: "Google értékelés" },
];

// Kept short on purpose. Three sentence-length bullets pushed the fold down
// and nobody reads a list under a headline anyway — these are reassurance
// tokens, so they work better as a compact inline row.
const INCLUDED = ["Dedikált koordinátor", "Tartalék személyzet", "Angolul beszélő csapat"];

export function Hero() {
  // The video is decorative: it sits under a ~90% navy scrim as ambient
  // texture. On mobile the scrim is near-opaque, so the clip would be a
  // half-megabyte download nobody can see — we mount it only on a wide
  // viewport with motion allowed. Everything else gets the poster, which is
  // frame one of the same clip, so there's no visual jump either way.
  const [showVideo, setShowVideo] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 900px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setShowVideo(wide.matches && !still.matches);
    sync();
    wide.addEventListener("change", sync);
    still.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      still.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section data-track-section="hero" className="fh-hero">
      <div className="fh-hero-media" aria-hidden="true">
        {showVideo ? (
          <video
            className="fh-hero-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/media/hero-poster.jpg"
          >
            {/* Source order matters: WebM first for Chrome/Firefox, MP4 as the
                universal fallback. The original was H.264 in a .MOV container,
                which Chrome and Firefox refuse to play at all. */}
            <source src="/media/hero.webm" type="video/webm" />
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>
        ) : (
          <img className="fh-hero-video" src="/media/hero-poster.jpg" alt="" />
        )}
        <div className="fh-hero-scrim" />
      </div>

      <div className="fh-hero-inner">
        {/* Copy sits on the video, in navy ink on a translucent white card. */}
        <div className="fh-hero-copy">
          <Link href="/velemenyek" className="fh-rating" data-track-cta="hero_rating">
            <span className="fh-stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => <IconStar key={i} size={13} />)}
            </span>
            <span className="fh-rating-text">5,0 · 7 Google értékelés</span>
            <IconArrowRight size={13} className="fh-rating-arrow" />
          </Link>

          {/* Headline leads with the SEO keyword ("Rendezvényszemélyzet
              Budapesten") but spends the gold accent on the one thing that
              actually converts a cold visitor in the 23 seconds the analytics
              say we get: the concrete speed promise. "egy kézből" (from one
              source) was vague and gave a first-time visitor no reason to stay.
              No hard <br>: the compound is unbreakable and forcing the line
              clipped it under overflow:hidden — let it wrap. */}
          <h1 className="fh-h1">
            Rendezvényszemélyzet Budapesten,{" "}
            <span className="fh-h1-accent">ajánlat 24 órán belül.</span>
          </h1>

          <p className="fh-sub">
            Hostess, felszolgáló, bartender és promóter céges eseményekre,
            kiállításokra és konferenciákra. Dedikált koordinátor, tartalék
            személyzet, fix órabér.
          </p>

          {/* Three tiers of commitment, low to high: browse prices (no ask),
              fill the 2-field form on the right, or call. The old secondary
              button was "Ajánlatkérés → /kapcsolat", which duplicated the form
              beside it and pushed a cold visitor straight to the hardest ask.
              Swapped for a genuine no-commitment path — the funnel showed 77%
              reach the form and won't fill it, so give them a reason to stay. */}
          <div className="fh-actions">
            <a href="tel:+36302336882" className="fh-btn-primary" data-track-cta="hero_phone">
              <IconPhone size={17} />
              <span className="tnum">+36 30 233 6882</span>
            </a>
            <Link href="/szolgaltatasok" className="fh-btn-secondary" data-track-cta="hero_services">
              Szolgáltatásaink
              <IconArrowRight size={15} />
            </Link>
          </div>

          <ul className="fh-included">
            {INCLUDED.map((t) => (
              <li key={t}>
                <IconCheck size={13} className="fh-check" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="fh-panel" data-track-section="hero_form">
          <div className="fh-panel-head">
            <h2 className="fh-panel-title">Kérjen ajánlatot</h2>
            <p className="fh-panel-sub">Két mező. 24 órán belül válaszolunk.</p>
          </div>
          <QuickQuoteForm />
        </aside>
      </div>

      {/* Navy proof band — the anchor that stops the hero floating, and the
          site's first taste of the brand colour. */}
      <div className="fh-proof">
        {PROOF.map((p) => (
          <div key={p.n} className="fh-proof-item">
            <span className="fh-proof-n tnum">{p.n}</span>
            <span className="fh-proof-l">{p.l}</span>
          </div>
        ))}
      </div>

      <style>{`
        .fh-hero {
          position: relative;
          border-radius: var(--radius);
          overflow: hidden;
          border: 1px solid var(--border);
          background: var(--navy);
        }

        .fh-hero-media { position: absolute; inset: 0; z-index: 0; }
        .fh-hero-video {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center 30%;
        }
        /* Scrim: navy-tinted, heavier on the left where the copy sits, so the
           type stays legible whatever frame the video is on. */
        .fh-hero-scrim {
          position: absolute; inset: 0;
          background:
            linear-gradient(100deg,
              rgba(16,26,46,0.94) 0%,
              rgba(16,26,46,0.86) 42%,
              rgba(16,26,46,0.58) 72%,
              rgba(16,26,46,0.45) 100%);
        }

        .fh-hero-inner {
          position: relative; z-index: 1;
          display: grid;
          /* Both tracks get minmax(0, …). Without the 0 floor a grid track's
             min size is auto — i.e. its longest unbreakable word — so the
             headline was forcing the column wider than the hero and getting
             clipped by overflow:hidden. */
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          gap: 44px;
          padding: 60px 48px;
          align-items: start;
        }

        .fh-hero-copy {
          display: flex; flex-direction: column; gap: 18px;
          min-width: 0;
        }

        .fh-rating {
          display: inline-flex; align-items: center; gap: 8px;
          width: fit-content;
          padding: 5px 11px 5px 9px;
          border: 1px solid var(--navy-line);
          border-radius: 999px;
          background: rgba(255,255,255,0.05);
          text-decoration: none;
          transition: background .18s ease, border-color .18s ease;
        }
        .fh-rating:hover { background: rgba(255,255,255,0.1); border-color: var(--gold-on-navy); }
        .fh-stars { display: inline-flex; gap: 1px; color: var(--gold-on-navy); }
        .fh-rating-text { font-size: 12.5px; color: var(--on-navy-2); }
        .fh-rating-arrow { color: var(--on-navy-3); }

        .fh-h1 {
          margin: 0;
          /* Ceiling pulled 3.5rem → 3rem. Hungarian compounds ("Rendezvény-
             személyzet") are long enough that the old max simply could not
             fit the column at 1200px. */
          font-size: clamp(1.85rem, 3.2vw, 3rem);
          line-height: 1.08;
          letter-spacing: -0.03em;
          font-weight: 650;
          color: var(--on-navy);
          text-wrap: balance;
          /* Last-resort guards: if a compound still can't fit, hyphenate or
             break it rather than letting it escape the box. */
          hyphens: auto;
          overflow-wrap: break-word;
        }
        .fh-h1-accent { color: var(--gold-on-navy); }

        .fh-sub {
          margin: 0;
          font-size: 16px; line-height: 1.6;
          color: var(--on-navy-2);
          max-width: 42ch;
        }

        .fh-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 2px; }
        .fh-btn-primary, .fh-btn-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          height: 46px; padding: 0 19px;
          border-radius: var(--radius-sm);
          font-size: 14.5px; font-weight: 550;
          text-decoration: none;
          transition: background .16s ease, border-color .16s ease, transform .1s ease;
        }
        .fh-btn-primary {
          background: var(--gold-on-navy); color: var(--navy);
          border: 1px solid var(--gold-on-navy);
        }
        .fh-btn-primary:hover { background: #E7C556; }
        .fh-btn-primary:active { transform: scale(0.985); }
        .fh-btn-secondary {
          background: rgba(255,255,255,0.06); color: var(--on-navy);
          border: 1px solid var(--navy-line);
        }
        .fh-btn-secondary:hover { background: rgba(255,255,255,0.12); }

        /* Inline row, not a stacked list — keeps the fold tight. */
        .fh-included {
          list-style: none; margin: 4px 0 0; padding: 0;
          display: flex; flex-wrap: wrap; gap: 8px 18px;
        }
        .fh-included li {
          display: flex; align-items: center; gap: 6px;
          font-size: 13px; color: var(--on-navy-3);
          white-space: nowrap;
        }
        .fh-check { color: var(--gold-on-navy); flex-shrink: 0; }

        /* The form is the one white object in the hero — it should read as
           the thing you act on. */
        .fh-panel {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 24px;
        }
        .fh-panel-head { margin-bottom: 16px; }
        .fh-panel-title {
          margin: 0 0 4px; font-size: 16.5px; font-weight: 620;
          letter-spacing: -0.018em; color: var(--text);
        }
        .fh-panel-sub { margin: 0; font-size: 13px; color: var(--text-2); }

        .fh-proof {
          position: relative; z-index: 1;
          display: grid; grid-template-columns: repeat(4, 1fr);
          background: var(--navy-2);
          border-top: 1px solid var(--navy-line);
        }
        .fh-proof-item {
          padding: 20px 24px;
          display: flex; flex-direction: column; gap: 3px;
        }
        .fh-proof-item + .fh-proof-item { border-left: 1px solid var(--navy-line); }
        .fh-proof-n {
          font-size: 22px; font-weight: 650;
          letter-spacing: -0.02em; color: var(--gold-on-navy);
        }
        .fh-proof-l { font-size: 12.5px; color: var(--on-navy-3); }

        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) {
          .fh-hero-inner {
            grid-template-columns: 1fr;
            gap: 28px;
            padding: 34px 20px;
          }
          .fh-hero-scrim {
            background: linear-gradient(180deg,
              rgba(16,26,46,0.90) 0%, rgba(16,26,46,0.94) 60%, rgba(16,26,46,0.97) 100%);
          }
          .fh-proof { grid-template-columns: 1fr 1fr; }
          .fh-proof-item:nth-child(3) { border-left: none; }
          .fh-proof-item:nth-child(n+3) { border-top: 1px solid var(--navy-line); }
          .fh-btn-primary, .fh-btn-secondary { flex: 1; justify-content: center; }
        }

        @media (prefers-reduced-motion: reduce) {
          .fh-hero-video { display: none; }
        }
      `}</style>
    </section>
  );
}
