"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";
import { IconArrowRight } from "./Icons";

/**
 * FAQ — visible, and deliberately so.
 *
 * The homepage was already emitting FAQPage JSON-LD for these questions while
 * rendering none of them. Google requires structured data to reflect content
 * visible on the page; schema for invisible content is a spam signal and can
 * earn a manual action. Rendering it here fixes that, and it's also the
 * cheapest conversion work on the page — every question below is an objection
 * that otherwise ends the visit silently.
 *
 * Answers are supplied by the page so the markup and the schema can never
 * drift apart. If you edit one, you've edited both.
 */

export type Faq = { question: string; answer: string };

export function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="fh-faq" data-track-section="faq">
      <div className="fh-faq-grid">
        <Reveal>
          <div className="fh-faq-aside">
            <p className="fh-faq-eyebrow">Gyakori kérdések</p>
            <h2 className="fh-faq-title">Mielőtt ajánlatot kér</h2>
            <p className="fh-faq-sub">
              Amit a legtöbben megkérdeznek. Ha valami kimaradt, hívjon,
              és elmondjuk.
            </p>
            <a
              href="tel:+36302336882"
              className="fh-faq-call"
              data-track-cta="faq_phone"
            >
              <span className="tnum">+36 30 233 6882</span>
              <IconArrowRight size={14} />
            </a>
          </div>
        </Reveal>

        <Reveal stagger className="fh-faq-list">
          {faqs.map((f) => (
            <details key={f.question} className="fh-faq-item">
              <summary className="fh-faq-q">
                <span>{f.question}</span>
                <span className="fh-faq-mark" aria-hidden="true" />
              </summary>
              <div className="fh-faq-a">
                <p>{f.answer}</p>
              </div>
            </details>
          ))}
          <Link href="/gyik" className="fh-faq-more" data-track-cta="faq_all">
            Összes kérdés
            <IconArrowRight size={14} />
          </Link>
        </Reveal>
      </div>

      <style>{`
        .fh-faq { margin: 88px 0; }
        .fh-faq-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
          gap: 56px;
          align-items: start;
        }

        .fh-faq-aside { position: sticky; top: 100px; }
        .fh-faq-eyebrow {
          margin: 0 0 12px;
          font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em;
          color: var(--gold);
        }
        .fh-faq-title {
          margin: 0 0 12px;
          font-size: clamp(1.55rem, 2.6vw, 2.1rem);
          line-height: 1.15; letter-spacing: -0.028em; font-weight: 640;
          color: var(--text); text-wrap: balance;
        }
        .fh-faq-sub {
          margin: 0 0 20px; font-size: 15px; line-height: 1.62;
          color: var(--text-2);
        }
        .fh-faq-call {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 14.5px; font-weight: 600;
          color: var(--navy); text-decoration: none;
          padding-bottom: 2px;
          border-bottom: 1.5px solid var(--gold);
          transition: gap .18s ease;
        }
        .fh-faq-call:hover { gap: 11px; }

        .fh-faq-list {
          display: flex; flex-direction: column;
          border-top: 1px solid var(--border);
        }

        .fh-faq-item { border-bottom: 1px solid var(--border); }
        .fh-faq-q {
          display: flex; align-items: center; justify-content: space-between;
          gap: 20px;
          padding: 20px 2px;
          cursor: pointer;
          list-style: none;
          font-size: 15.5px; font-weight: 550;
          letter-spacing: -0.012em; color: var(--text);
          transition: color .16s ease;
        }
        .fh-faq-q::-webkit-details-marker { display: none; }
        .fh-faq-q:hover { color: var(--gold); }

        /* Plus → minus, drawn in CSS so there's no icon to swap on toggle. */
        .fh-faq-mark {
          position: relative;
          flex-shrink: 0; width: 13px; height: 13px;
        }
        .fh-faq-mark::before, .fh-faq-mark::after {
          content: ""; position: absolute;
          background: var(--text-3);
          transition: transform .22s ease, background .16s ease;
        }
        .fh-faq-mark::before { top: 6px; left: 0; width: 13px; height: 1.5px; }
        .fh-faq-mark::after  { left: 6px; top: 0; width: 1.5px; height: 13px; }
        .fh-faq-item[open] .fh-faq-mark::after { transform: rotate(90deg); }
        .fh-faq-item[open] .fh-faq-mark::before,
        .fh-faq-item[open] .fh-faq-mark::after { background: var(--gold); }

        .fh-faq-a {
          padding: 0 40px 20px 2px;
          font-size: 14.5px; line-height: 1.68; color: var(--text-2);
        }
        .fh-faq-a p { margin: 0; }

        .fh-faq-more {
          display: inline-flex; align-items: center; gap: 7px;
          margin-top: 22px;
          font-size: 14px; font-weight: 550;
          color: var(--text-2); text-decoration: none;
          transition: color .16s ease, gap .18s ease;
        }
        .fh-faq-more:hover { color: var(--text); gap: 11px; }

        @media (max-width: 900px) {
          .fh-faq { margin: 56px 0; }
          .fh-faq-grid { grid-template-columns: 1fr; gap: 28px; }
          .fh-faq-aside { position: static; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-faq-mark::before, .fh-faq-mark::after,
          .fh-faq-call, .fh-faq-more { transition: none; }
        }
      `}</style>
    </section>
  );
}
