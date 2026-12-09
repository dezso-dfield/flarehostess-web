"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { IconArrowRight } from "./Icons";

/**
 * Photo-led service cards.
 *
 * These were text-only cards in a uniform grid — seven near-identical boxes of
 * Hungarian prose, which is the single least persuasive way to sell a service
 * that's bought on atmosphere. Each one now leads with the room it happens in.
 *
 * The photo→service mapping is explicit rather than positional, so reordering
 * lib/services.ts can't silently pair a bartender with a conference hall.
 */

const PHOTO: Record<string, string> = {
  "protokoll-vip-hostess":  "/media/venue-night.jpg",
  "kiallitas-expo-hostess": "/media/exhibition-stand.jpg",
  "markapromocio-hostess":  "/media/product-sampling.jpg",
  "konferencia-hostess":    "/media/conference-hall.jpg",
  "modell-fotozas":         "/media/corporate-event.jpg",
  "exkluziv-felszolgalas":  "/media/champagne-tray.jpg",
  "egyedi-esemenyek":       "/media/gala-dinner.jpg",
};

const FALLBACK = "/media/corporate-event.jpg";

export type ServiceCard = {
  slug: string;
  title: string;
  summary: string;
};

export function ServiceCards({ services }: { services: ServiceCard[] }) {
  return (
    <Reveal stagger className="fh-svc-grid">
      {services.map((s) => (
        <Link
          key={s.slug}
          href={`/szolgaltatasok/${s.slug}`}
          className="fh-svc"
          data-track-cta={`service_${s.slug}`}
        >
          <div className="fh-svc-media">
            <Image
              src={PHOTO[s.slug] ?? FALLBACK}
              alt=""
              width={800}
              height={600}
              className="fh-svc-img"
              sizes="(max-width: 900px) 100vw, 33vw"
            />
            <div className="fh-svc-veil" />
          </div>
          <div className="fh-svc-body">
            <h3 className="fh-svc-title">
              {s.title}
              <IconArrowRight size={15} className="fh-svc-arrow" />
            </h3>
            <p className="fh-svc-sum">{s.summary}</p>
          </div>
        </Link>
      ))}

      <style>{`
        .fh-svc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
          gap: 16px;
        }

        .fh-svc {
          display: flex; flex-direction: column;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          background: var(--bg);
          text-decoration: none;
          transition: border-color var(--dur) var(--ease),
                      transform var(--dur) var(--ease-out),
                      box-shadow var(--dur) var(--ease);
        }
        .fh-svc:hover {
          border-color: var(--gold);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px -12px rgba(16,26,46,0.18);
        }

        .fh-svc-media { position: relative; aspect-ratio: 16 / 10; overflow: hidden; }
        .fh-svc-img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform var(--dur-slow) var(--ease-out);
        }
        .fh-svc:hover .fh-svc-img { transform: scale(1.05); }
        .fh-svc-veil {
          position: absolute; inset: 0;
          background: linear-gradient(180deg,
            rgba(16,26,46,0.18) 0%, rgba(16,26,46,0.42) 100%);
          transition: opacity var(--dur) var(--ease);
        }
        .fh-svc:hover .fh-svc-veil { opacity: 0.6; }

        .fh-svc-body { padding: 18px 18px 20px; }
        .fh-svc-title {
          margin: 0 0 7px;
          display: flex; align-items: center; gap: 6px;
          font-size: 16px; font-weight: 620;
          letter-spacing: -0.018em; color: var(--text);
        }
        .fh-svc-arrow {
          color: var(--gold);
          opacity: 0; transform: translateX(-3px);
          transition: opacity var(--dur) var(--ease), transform var(--dur) var(--ease-out);
        }
        .fh-svc:hover .fh-svc-arrow { opacity: 1; transform: translateX(0); }
        .fh-svc-sum {
          margin: 0; font-size: 13.5px; line-height: 1.6; color: var(--text-2);
        }

        @media (prefers-reduced-motion: reduce) {
          .fh-svc, .fh-svc-img, .fh-svc-veil, .fh-svc-arrow { transition: none; }
          .fh-svc:hover { transform: none; }
          .fh-svc:hover .fh-svc-img { transform: none; }
        }
      `}</style>
    </Reveal>
  );
}
