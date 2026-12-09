"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";
import { IconShield, IconUsers, IconClock, IconArrowRight } from "./Icons";

/**
 * Risk reversal.
 *
 * The buyer's actual fear isn't price, it's the morning of the event with two
 * people missing and a room filling up. Nothing else on the page speaks to
 * that, so this does.
 *
 * Every line here restates a commitment the site already makes elsewhere
 * (24h response, named coordinator, backup cover, vetted staff). I have not
 * invented a guarantee — no money-back promise, no penalty clause — because
 * that's the business's call to make, not mine. If you want a harder promise
 * here ("we don't invoice the no-show"), say so and I'll add it.
 *
 * Gold-tinted ground rather than navy: the page already alternates white and
 * navy, and a third surface keeps this from reading as just another block.
 */

const COMMITMENTS = [
  {
    Icon: IconUsers,
    title: "Tartalék a padon",
    body:
      "Minden rendezvényre tartalék embert tervezünk. Ha valaki lemondja, nem önnek kell hajnalban telefonálnia.",
  },
  {
    Icon: IconShield,
    title: "Nem küldünk ismeretlent",
    body:
      "Csak olyan munkatársat osztunk be, akivel már dolgoztunk, és aki átesett a felvételi próbán. Nem adatbázisból válogatunk.",
  },
  {
    Icon: IconClock,
    title: "Egy ember, akit hívhat",
    body:
      "Dedikált koordinátor a helyszínen, a rendezvény teljes ideje alatt. Nem egy diszpécserközponttal beszél.",
  },
];

export function GuaranteeSection() {
  return (
    <section className="fh-gtee" data-track-section="guarantee">
      <Reveal>
        <div className="fh-gtee-head">
          <p className="fh-gtee-eyebrow">Amit vállalunk</p>
          <h2 className="fh-gtee-title">
            A rendezvény reggelén már késő megoldást keresni
          </h2>
        </div>
      </Reveal>

      <Reveal stagger className="fh-gtee-grid">
        {COMMITMENTS.map(({ Icon, title, body }) => (
          <div key={title} className="fh-gtee-card">
            <span className="fh-gtee-icon" aria-hidden="true">
              <Icon size={18} />
            </span>
            <h3 className="fh-gtee-name">{title}</h3>
            <p className="fh-gtee-body">{body}</p>
          </div>
        ))}
      </Reveal>

      <Reveal>
        <div className="fh-gtee-foot">
          <p className="fh-gtee-note">
            Írásos ajánlatot adunk, tételesen. Ha nem stimmel, nincs
            kötelezettsége.
          </p>
          <Link href="/kapcsolat" className="fh-gtee-cta" data-track-cta="guarantee_quote">
            Ajánlatkérés
            <IconArrowRight size={15} />
          </Link>
        </div>
      </Reveal>

      <style>{`
        .fh-gtee {
          background: var(--gold-soft);
          border: 1px solid color-mix(in srgb, var(--gold) 18%, transparent);
          border-radius: var(--radius);
          padding: 56px 48px;
          margin: 88px 0;
        }

        .fh-gtee-head { max-width: 48ch; margin-bottom: 36px; }
        .fh-gtee-eyebrow {
          margin: 0 0 12px;
          font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em;
          color: var(--gold);
        }
        .fh-gtee-title {
          margin: 0;
          font-size: clamp(1.55rem, 2.6vw, 2.1rem);
          line-height: 1.16; letter-spacing: -0.028em; font-weight: 640;
          color: var(--navy); text-wrap: balance;
        }

        .fh-gtee-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
        }
        .fh-gtee-card {
          background: var(--bg);
          border: 1px solid color-mix(in srgb, var(--gold) 15%, transparent);
          border-radius: var(--radius-sm);
          padding: 22px;
        }
        .fh-gtee-icon {
          display: inline-flex; align-items: center; justify-content: center;
          width: 34px; height: 34px;
          border-radius: 8px;
          background: var(--gold-soft);
          color: var(--gold);
          margin-bottom: 14px;
        }
        .fh-gtee-name {
          margin: 0 0 7px;
          font-size: 15.5px; font-weight: 600;
          letter-spacing: -0.015em; color: var(--text);
        }
        .fh-gtee-body {
          margin: 0; font-size: 13.5px; line-height: 1.62; color: var(--text-2);
        }

        .fh-gtee-foot {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 16px;
          margin-top: 28px;
          padding-top: 24px;
          border-top: 1px solid color-mix(in srgb, var(--gold) 18%, transparent);
        }
        .fh-gtee-note { margin: 0; font-size: 14px; color: var(--text-2); }
        .fh-gtee-cta {
          display: inline-flex; align-items: center; gap: 8px;
          height: 44px; padding: 0 20px;
          border-radius: var(--radius-sm);
          background: var(--navy); color: var(--on-navy);
          border: 1px solid var(--navy);
          font-size: 14.5px; font-weight: 550; text-decoration: none;
          transition: background .16s ease, transform .1s ease;
        }
        .fh-gtee-cta:hover { background: var(--navy-2); }
        .fh-gtee-cta:active { transform: scale(0.985); }

        @media (max-width: 900px) {
          .fh-gtee { padding: 36px 20px; margin: 56px 0; }
          .fh-gtee-grid { grid-template-columns: 1fr; }
          .fh-gtee-foot { flex-direction: column; align-items: stretch; }
          .fh-gtee-cta { justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-gtee-cta { transition: none; }
        }
      `}</style>
    </section>
  );
}
