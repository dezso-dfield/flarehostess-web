"use client";

import { Reveal } from "./Reveal";
import { IconCheck, IconClose } from "./Icons";

/**
 * Comparison table.
 *
 * Every serious staffing site runs one, because the buyer's real question is
 * never "are you good" — it's "why not just post it in a Facebook group or
 * call the big agency". This answers that in one glance.
 *
 * Claims are restricted to what we actually commit to and could be held to:
 * response time, a named coordinator, backup cover, one contract across
 * roles. No invented facts about named competitors, and no pricing claims —
 * we'd only have to defend them.
 */

type Cell = boolean | string;

const COLS = ["Flare Hostess", "Saját toborzás", "Általános munkaerő-közvetítő"];

const ROWS: { label: string; cells: [Cell, Cell, Cell] }[] = [
  {
    label: "Válasz ajánlatkérésre",
    cells: ["24 órán belül", "Napok, ahogy jönnek a válaszok", "2–5 munkanap"],
  },
  {
    label: "Dedikált koordinátor a helyszínen",
    cells: [true, false, "Felár ellenében"],
  },
  {
    label: "Tartalék személyzet lemondás esetén",
    cells: [true, false, "Nem jellemző"],
  },
  {
    label: "Rendezvényre kiválasztott, próbán átesett csapat",
    cells: [true, "Ahogy sikerül", "Általános adatbázisból"],
  },
  {
    label: "Hostess, felszolgáló, bartender és promóter egy szerződésből",
    cells: [true, false, "Ritkán"],
  },
  {
    label: "Angolul beszélő személyzet",
    cells: [true, "Esetleges", "Kérésre"],
  },
];

function Mark({ v, lead }: { v: Cell; lead: boolean }) {
  if (v === true) {
    return (
      <span className={lead ? "fh-yes fh-yes-lead" : "fh-yes"}>
        <IconCheck size={15} />
        <span className="fh-sr">Igen</span>
      </span>
    );
  }
  if (v === false) {
    return (
      <span className="fh-no">
        <IconClose size={14} />
        <span className="fh-sr">Nem</span>
      </span>
    );
  }
  return <span className={lead ? "fh-txt fh-txt-lead" : "fh-txt"}>{v}</span>;
}

export function ComparisonSection() {
  return (
    <section className="fh-cmp" data-track-section="comparison">
      <Reveal>
        <div className="fh-cmp-head">
          <p className="fh-cmp-eyebrow">Összehasonlítás</p>
          <h2 className="fh-cmp-title">Miért nem éri meg magának intézni</h2>
          <p className="fh-cmp-sub">
            A rendezvény napján nem az a kérdés, hogy megvolt-e az önéletrajz,
            hanem hogy mindenki ott van-e és tudja-e a dolgát.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="fh-cmp-scroll">
          <table className="fh-cmp-table">
            <caption className="fh-sr">
              Flare Hostess összehasonlítása saját toborzással és általános
              munkaerő-közvetítővel
            </caption>
            <thead>
              <tr>
                <th scope="col" className="fh-cmp-rowhead" />
                {COLS.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={i === 0 ? "fh-cmp-col fh-cmp-col-lead" : "fh-cmp-col"}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="fh-cmp-rowhead">{r.label}</th>
                  {r.cells.map((cell, i) => (
                    <td
                      key={i}
                      className={i === 0 ? "fh-cmp-cell fh-cmp-cell-lead" : "fh-cmp-cell"}
                    >
                      <Mark v={cell} lead={i === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <style>{`
        .fh-cmp { margin: 88px 0; }
        .fh-cmp-head { max-width: 54ch; margin-bottom: 32px; }
        .fh-cmp-eyebrow {
          margin: 0 0 12px;
          font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em;
          color: var(--gold);
        }
        .fh-cmp-title {
          margin: 0 0 12px;
          font-size: clamp(1.6rem, 2.8vw, 2.2rem);
          line-height: 1.15; letter-spacing: -0.028em; font-weight: 640;
          color: var(--text); text-wrap: balance;
        }
        .fh-cmp-sub {
          margin: 0; font-size: 15.5px; line-height: 1.62; color: var(--text-2);
        }

        /* Table must never push the page sideways on mobile. */
        .fh-cmp-scroll {
          overflow-x: auto;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          -webkit-overflow-scrolling: touch;
        }

        .fh-cmp-table {
          width: 100%;
          min-width: 720px;
          border-collapse: collapse;
          background: var(--bg);
        }

        .fh-cmp-col, .fh-cmp-rowhead, .fh-cmp-cell {
          text-align: left;
          padding: 15px 18px;
          border-bottom: 1px solid var(--border-soft);
          font-size: 13.5px;
          vertical-align: middle;
        }
        tbody tr:last-child .fh-cmp-cell,
        tbody tr:last-child .fh-cmp-rowhead { border-bottom: none; }

        .fh-cmp-col {
          font-size: 12px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.07em;
          color: var(--text-3);
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          white-space: nowrap;
        }
        /* Our column is the one that should read as the answer. */
        .fh-cmp-col-lead {
          color: var(--navy);
          background: var(--gold-soft);
        }

        .fh-cmp-rowhead {
          font-weight: 500; color: var(--text);
          width: 34%;
        }
        .fh-cmp-cell { color: var(--text-2); }
        .fh-cmp-cell-lead { background: color-mix(in srgb, var(--gold-soft) 55%, white); }

        .fh-yes {
          display: inline-flex; align-items: center; justify-content: center;
          width: 22px; height: 22px; border-radius: 999px;
          background: var(--surface-2); color: var(--text-3);
        }
        .fh-yes-lead { background: var(--gold); color: #fff; }
        /* --text-3 on --surface-2 is the darkest light ground on the page and
           lands under AA; --text-2 clears it comfortably. */
        .fh-no {
          display: inline-flex; align-items: center; justify-content: center;
          width: 22px; height: 22px; border-radius: 999px;
          background: var(--surface-2); color: var(--text-2);
        }
        .fh-txt { color: var(--text-2); }
        .fh-txt-lead { color: var(--navy); font-weight: 550; }

        .fh-sr {
          position: absolute; width: 1px; height: 1px;
          padding: 0; margin: -1px; overflow: hidden;
          clip: rect(0 0 0 0); white-space: nowrap; border: 0;
        }

        @media (max-width: 900px) {
          .fh-cmp { margin: 56px 0; }
        }
      `}</style>
    </section>
  );
}
