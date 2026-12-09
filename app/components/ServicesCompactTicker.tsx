"use client";

import { useMemo } from "react";

type ServiceItem = {
  icon: string;
  title: string;
};

const services: ServiceItem[] = [
  { icon: "✧", title: "Protokoll & VIP" },
  { icon: "□", title: "Kiállítások & Expók" },
  { icon: "△", title: "Márkapromóciók" },
  { icon: "○", title: "Konferenciák" },
  { icon: "♢", title: "Modell & Fotózás" },
  { icon: "◈", title: "Exklúzív Felszolgálás" },
  { icon: "＋", title: "Egyedi Események" },
];

export default function ServicesCompactTicker() {
  const duplicated = useMemo(() => [...services, ...services], []);

  return (
    <section
      style={{
        marginBottom: "72px",
        position: "relative",
        overflow: "hidden",
        width: "100%",
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .services-ticker-wrap {
              position: relative;
              overflow: hidden;
              width: 100%;
              mask-image: var(--surface);
              -webkit-mask-image: var(--surface);
            }

            .services-ticker-track {
              width: max-content;
              display: flex;
              align-items: center;
              gap: 14px;
              animation: flareTicker 28s linear infinite;
              will-change: transform;
            }

            .services-ticker-wrap:hover .services-ticker-track {
              animation-play-state: paused;
            }

            .services-ticker-chip {
              flex: 0 0 auto;
              display: inline-flex;
              align-items: center;
              gap: 10px;
              padding: 12px 16px;
              border-radius: 999px;
              background: var(--surface);
              border: 1px solid var(--border);
              box-shadow: none;
              backdrop-filter: blur(10px);
              -webkit-backdrop-filter: blur(10px);
            }

            .services-ticker-icon {
              width: 26px;
              height: 26px;
              border-radius: 999px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              color: var(--gold);
              border: 1px solid var(--border);
              background: var(--gold-soft);
              font-size: 0.82rem;
              line-height: 1;
              flex-shrink: 0;
            }

            .services-ticker-text {
              color: var(--text);
              font-size: 0.84rem;
              letter-spacing: 0.04em;
              white-space: nowrap;
            }

            @keyframes flareTicker {
              from {
                transform: translateX(0);
              }
              to {
                transform: translateX(-50%);
              }
            }

            @media (max-width: 768px) {
              .services-ticker-track {
                gap: 10px;
                animation-duration: 22s;
              }

              .services-ticker-chip {
                padding: 10px 14px;
              }

              .services-ticker-text {
                font-size: 0.78rem;
              }
            }
          `,
        }}
      />

      <div className="services-ticker-wrap">
        <div className="services-ticker-track">
          {duplicated.map((service, index) => (
            <div className="services-ticker-chip" key={`${service.title}-${index}`}>
              <span className="services-ticker-icon">{service.icon}</span>
              <span className="services-ticker-text">{service.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
