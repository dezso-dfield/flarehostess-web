"use client";

import { Reveal } from "./Reveal";
import { IconMail, IconUsers, IconCheck } from "./Icons";

/**
 * How it works — three steps.
 *
 * The numbering is real information here (it's a genuine sequence: you
 * brief us, we assemble, we run it), so numbered markers earn their place
 * rather than being decoration.
 */
const STEPS = [
  {
    n: "01",
    Icon: IconMail,
    title: "Ajánlatkérés",
    text: "Megírja mikorra, hány fő és milyen pozícióra. Két mező elég a kezdéshez.",
  },
  {
    n: "02",
    Icon: IconUsers,
    title: "Csapatösszeállítás",
    text: "24 órán belül összeállítjuk az eseményhez illő csapatot, egységes briefinggel.",
  },
  {
    n: "03",
    Icon: IconCheck,
    title: "Helyszíni lebonyolítás",
    text: "Pontos érkezés, dedikált koordinátor, tartalék személyzet lemondás esetén.",
  },
];

export function ProcessSection() {
  return (
    <section className="fh-process" data-track-section="process">
      <Reveal>
        <header className="fh-process-head">
          <h2 className="fh-process-title">Három lépés</h2>
          <p className="fh-process-sub">
            Egy ajánlatkérés, egy kapcsolattartó. A brieftől a leszerelésig.
          </p>
        </header>
      </Reveal>

      <Reveal stagger className="fh-process-grid">
        {STEPS.map(({ n, Icon, title, text }) => (
          <article key={n} className="fh-step">
            <div className="fh-step-top">
              <span className="fh-step-icon"><Icon size={17} /></span>
              <span className="fh-step-n tnum">{n}</span>
            </div>
            <h3 className="fh-step-title">{title}</h3>
            <p className="fh-step-text">{text}</p>
          </article>
        ))}
      </Reveal>

      <style>{`
        .fh-process { padding: 72px 0; }
        .fh-process-head { margin-bottom: 28px; }
        .fh-process-title {
          margin: 0 0 5px;
          font-size: clamp(1.4rem, 2.4vw, 1.85rem);
          font-weight: 600; letter-spacing: -0.022em; color: var(--text);
        }
        .fh-process-sub { margin: 0; font-size: 14.5px; color: var(--text-2); }

        .fh-process-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
        }
        .fh-step {
          background: var(--bg);
          padding: 24px 24px 26px;
          display: flex; flex-direction: column; gap: 10px;
          transition: background .18s ease;
        }
        .fh-step:hover { background: var(--surface); }

        .fh-step-top {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 4px;
        }
        .fh-step-icon {
          display: inline-flex; align-items: center; justify-content: center;
          width: 34px; height: 34px;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          color: var(--gold);
          background: var(--bg);
        }
        .fh-step-n {
          font-size: 12px; font-weight: 600; color: var(--text-3);
          letter-spacing: 0.04em;
        }
        .fh-step-title {
          margin: 0; font-size: 15.5px; font-weight: 600;
          letter-spacing: -0.012em; color: var(--text);
        }
        .fh-step-text {
          margin: 0; font-size: 14px; line-height: 1.6; color: var(--text-2);
        }
        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) { .fh-process { padding: 48px 0; } }
      `}</style>
    </section>
  );
}
