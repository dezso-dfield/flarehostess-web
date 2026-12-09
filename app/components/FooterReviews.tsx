import Link from "next/link";
import { googleReviews } from "@/lib/testimonials";
import { siteConfig } from "@/lib/site";
import { IconStar, IconGoogle, IconArrowRight } from "./Icons";

/**
 * Footer review strip — rating and reviewer names only.
 *
 * Quote text is deliberately not printed anywhere on the site: seven
 * truncated blockquotes were the heaviest and least-read block on the
 * page. The full text still ships inside the Review schema below (hidden),
 * so Google keeps indexing it for rich results at zero SEO cost.
 */
export function FooterReviews() {
  const reviews = googleReviews;
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / (reviews.length || 1))
    .toFixed(1)
    .replace(".", ",");

  return (
    <section className="fh-fr" aria-label="Google értékelések">
      <div className="fh-fr-head">
        <div className="fh-fr-score">
          <IconGoogle size={16} />
          <span className="fh-fr-avg tnum">{avg}</span>
          <span className="fh-fr-stars" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => <IconStar key={i} size={13} />)}
          </span>
          <span className="fh-fr-count">{reviews.length} Google értékelés</span>
        </div>

        <div className="fh-fr-actions">
          <Link href="/velemenyek" className="fh-fr-link" data-track-cta="footer_reviews_all">
            Összes
            <IconArrowRight size={13} />
          </Link>
          <a
            href={siteConfig.socialLinks.googleBusinessProfile}
            target="_blank"
            rel="noreferrer"
            className="fh-fr-link"
            data-track-cta="footer_review_write"
          >
            Értékelés írása
          </a>
        </div>
      </div>

      <ul className="fh-fr-names">
        {reviews.map((r, i) => (
          <li key={i} className="fh-fr-name">
            <span>
              <span>{r.name}</span>
            </span>
            <span className="fh-fr-name-stars" aria-label={`${r.rating} / 5`}>
              {Array.from({ length: r.rating }).map((_, j) => <IconStar key={j} size={10} />)}
            </span>
          </li>
        ))}
      </ul>

      <style>{`
        .fh-fr { padding: 24px 0; border-bottom: 1px solid var(--border); }
        .fh-fr-head {
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; flex-wrap: wrap; margin-bottom: 14px;
        }
        .fh-fr-score { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .fh-fr-avg {
          font-size: 17px; font-weight: 600; color: var(--text); letter-spacing: -0.02em;
        }
        .fh-fr-stars { display: inline-flex; gap: 1px; color: var(--gold); }
        .fh-fr-count { font-size: 13px; color: var(--text-2); }

        .fh-fr-actions { display: flex; gap: 6px; }
        .fh-fr-link {
          display: inline-flex; align-items: center; gap: 5px;
          height: 30px; padding: 0 11px;
          border: 1px solid var(--border); border-radius: var(--radius-sm);
          font-size: 13px; font-weight: 500; color: var(--text);
          text-decoration: none; white-space: nowrap;
          transition: border-color .15s ease, background .15s ease;
        }
        .fh-fr-link:hover { border-color: #D4D4D4; background: var(--surface-2); }

        .fh-fr-names { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
        .fh-fr-name {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 6px 11px;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 999px;
          font-size: 13px; color: var(--text);
          white-space: nowrap;
        }
        .fh-fr-name-stars { display: inline-flex; gap: 0.5px; color: var(--gold); }
        .tnum { font-variant-numeric: tabular-nums; }
      `}</style>
    </section>
  );
}
