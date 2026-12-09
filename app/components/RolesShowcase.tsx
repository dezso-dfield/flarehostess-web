"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { IconArrowRight } from "./Icons";

/**
 * Roles showcase — the site's photography block.
 *
 * The market leaders (Premier Staff, Eleven8) both sell staffing with big
 * event photography and almost no copy, and they're right to: nobody reads a
 * paragraph about what a bartender does. They look at the room and decide
 * whether it looks like their event.
 *
 * Photos are licensed venue/atmosphere shots — the rooms and the work, not
 * portraits. We don't have model releases for our own staff, and dressing
 * stock portraits up as "our team" would be a lie a client could catch.
 */

type Role = {
  slug: string;
  name: string;
  blurb: string;
  photo: string;
};

const ROLES: Role[] = [
  {
    slug: "hostess",
    name: "Hostess",
    blurb: "Regisztráció, vendégfogadás, standkísérés konferenciákon és kiállításokon.",
    photo: "/media/conference-hall.jpg",
  },
  {
    slug: "felszolgalo",
    name: "Felszolgáló",
    blurb: "Gálavacsora, állófogadás, céges rendezvény. Tapasztalt, egyenruhás csapat.",
    photo: "/media/gala-dinner.jpg",
  },
  {
    slug: "bartender",
    name: "Bartender",
    blurb: "Koktélbár, pultos kiszolgálás. Saját eszközzel vagy a helyszínével.",
    photo: "/media/cocktail-bar.jpg",
  },
  {
    slug: "promoter",
    name: "Promóter",
    blurb: "Termékbemutató, sampling, utcai és plázás aktivitás, kiállítási stand.",
    photo: "/media/exhibition-stand.jpg",
  },
];

export function RolesShowcase() {
  return (
    <section className="fh-roles" data-track-section="roles">
      <Reveal>
        <div className="fh-roles-head">
          <p className="fh-eyebrow">Pozíciók</p>
          <h2 className="fh-roles-title">Akit ki tud küldeni holnap</h2>
          <p className="fh-roles-sub">
            Négy pozíció, egy szerződés, egy koordinátor. Nem kell külön
            ügynökséget keresnie a pultra és a regisztrációs asztalra.
          </p>
        </div>
      </Reveal>

      <Reveal stagger className="fh-roles-grid">
        {ROLES.map((r) => (
          <Link
            key={r.slug}
            href={`/ajanlat/${r.slug}`}
            className="fh-role"
            data-track-cta={`role_${r.slug}`}
          >
            <div className="fh-role-media">
              <Image
                src={r.photo}
                alt=""
                width={800}
                height={600}
                className="fh-role-img"
                sizes="(max-width: 900px) 50vw, 25vw"
              />
              <div className="fh-role-veil" />
            </div>
            <div className="fh-role-body">
              <h3 className="fh-role-name">
                {r.name}
                <IconArrowRight size={15} className="fh-role-arrow" />
              </h3>
              <p className="fh-role-blurb">{r.blurb}</p>
            </div>
          </Link>
        ))}
      </Reveal>

      <style>{`
        .fh-roles {
          background: var(--navy);
          border-radius: var(--radius);
          padding: 64px 52px;
          margin: 88px 0;
        }

        .fh-roles-head { max-width: 52ch; margin-bottom: 40px; }
        .fh-eyebrow {
          margin: 0 0 12px;
          font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em;
          color: var(--gold-on-navy);
        }
        .fh-roles-title {
          margin: 0 0 12px;
          font-size: clamp(1.6rem, 2.8vw, 2.2rem);
          line-height: 1.15; letter-spacing: -0.028em; font-weight: 640;
          color: var(--on-navy); text-wrap: balance;
        }
        .fh-roles-sub {
          margin: 0; font-size: 15.5px; line-height: 1.62;
          color: var(--on-navy-2);
        }

        .fh-roles-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .fh-role {
          display: flex; flex-direction: column;
          border: 1px solid var(--navy-line);
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: var(--navy-2);
          text-decoration: none;
          transition: border-color .22s ease, transform .22s ease;
        }
        .fh-role:hover {
          border-color: var(--gold-on-navy);
          transform: translateY(-3px);
        }

        .fh-role-media { position: relative; aspect-ratio: 4 / 3; overflow: hidden; }
        .fh-role-img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform .5s cubic-bezier(.2,.6,.2,1);
        }
        .fh-role:hover .fh-role-img { transform: scale(1.05); }
        /* Navy veil keeps four unrelated photos reading as one set, and stops
           the grid turning into a colour clash. It lifts on hover. */
        .fh-role-veil {
          position: absolute; inset: 0;
          background: linear-gradient(180deg,
            rgba(16,26,46,0.34) 0%, rgba(16,26,46,0.72) 100%);
          transition: opacity .3s ease;
        }
        .fh-role:hover .fh-role-veil { opacity: 0.55; }

        .fh-role-body { padding: 16px 16px 18px; }
        .fh-role-name {
          margin: 0 0 6px;
          display: flex; align-items: center; gap: 6px;
          font-size: 15.5px; font-weight: 600;
          letter-spacing: -0.015em; color: var(--on-navy);
        }
        .fh-role-arrow {
          color: var(--gold-on-navy);
          opacity: 0; transform: translateX(-3px);
          transition: opacity .22s ease, transform .22s ease;
        }
        .fh-role:hover .fh-role-arrow { opacity: 1; transform: translateX(0); }
        .fh-role-blurb {
          margin: 0; font-size: 13px; line-height: 1.55;
          color: var(--on-navy-3);
        }

        @media (max-width: 900px) {
          .fh-roles { padding: 40px 20px; margin: 56px 0; border-radius: var(--radius); }
          .fh-roles-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
          .fh-roles-head { margin-bottom: 28px; }
        }
        @media (max-width: 520px) {
          .fh-roles-grid { grid-template-columns: 1fr; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-role, .fh-role-img { transition: none; }
          .fh-role:hover { transform: none; }
          .fh-role:hover .fh-role-img { transform: none; }
        }
      `}</style>
    </section>
  );
}
