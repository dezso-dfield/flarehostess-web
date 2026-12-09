"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconMenu, IconClose, IconPhone } from "./Icons";

type NavItem = { href: string; label: string };

/**
 * Navbar — white, hairline, sticky.
 *
 * Follows the pattern Vercel and Linear use: near-transparent at rest,
 * a hairline border and stronger backdrop blur only once the page has
 * scrolled. The active route gets a sliding underline rather than a
 * filled pill — quieter, and it animates from nothing on route change.
 *
 * "Cégeknek" sits second in lib/site.ts because it's the only route that
 * produces revenue, so it also gets the solid CTA treatment on the right.
 */
export function SiteNavbar({ navigation }: { navigation: readonly NavItem[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const links = navigation.filter((i) => i.href !== "/kapcsolat");

  return (
    <nav className={`fh-nav ${scrolled ? "is-scrolled" : ""}`} aria-label="Fő navigáció">
      <div className="fh-nav-inner">
        <Link href="/" className="fh-brand" aria-label="Flare Hostess kezdőlap">
          <Image src="/logo.png" alt="" width={383} height={577} priority className="fh-brand-logo" />
          <span className="fh-brand-name">Flare Hostess</span>
        </Link>

        <ul className="fh-nav-links">
          {links.map((item) => {
            const path = pathname ?? "/";
            const active = item.href === "/" ? path === "/" : path.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`fh-nav-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="fh-nav-actions">
          <a href="tel:+36302336882" className="fh-nav-phone" data-track-cta="nav_phone">
            <IconPhone size={15} />
            <span className="tnum">+36 30 233 6882</span>
          </a>
          <Link href="/kapcsolat" className="fh-nav-cta" data-track-cta="nav_quote">
            Cégeknek
          </Link>
          <button
            type="button"
            className="fh-nav-burger"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
          >
            {open ? <IconClose size={19} /> : <IconMenu size={19} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="fh-sheet">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="fh-sheet-link">{item.label}</Link>
              </li>
            ))}
          </ul>
          <a href="tel:+36302336882" className="fh-sheet-cta" data-track-cta="nav_phone_mobile">
            <IconPhone size={16} />
            <span className="tnum">+36 30 233 6882</span>
          </a>
        </div>
      ) : null}

      <style>{`
        .fh-nav {
          position: sticky; top: 0; z-index: 60;
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: saturate(180%) blur(12px);
          -webkit-backdrop-filter: saturate(180%) blur(12px);
          border-bottom: 1px solid transparent;
          transition: border-color .2s ease, background .2s ease;
        }
        .fh-nav.is-scrolled {
          border-bottom-color: var(--border);
          background: rgba(255, 255, 255, 0.88);
        }
        .fh-nav-inner {
          max-width: var(--maxw); margin: 0 auto;
          padding: 0 24px; height: 66px;
          display: flex; align-items: center; gap: 26px;
        }

        .fh-brand { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; flex-shrink: 0; }
        /* The mark is 2:3 portrait, not square. Pinning both axes to 34px and
           relying on object-fit just letterboxed it into 23px of visible width.
           Fix the height, let the width follow. */
        .fh-brand-logo {
          height: 36px; width: auto;
          object-fit: contain;
        }
        .fh-brand-name { font-size: 16px; font-weight: 650; letter-spacing: -0.02em; color: var(--text); }

        .fh-nav-links { display: flex; gap: 2px; list-style: none; margin: 0 auto 0 0; padding: 0; }
        .fh-nav-link {
          position: relative;
          display: inline-flex; align-items: center; height: 32px;
          padding: 0 10px; border-radius: var(--radius-sm);
          font-size: 14px; color: var(--text-2); text-decoration: none;
          transition: color .15s ease, background .15s ease;
        }
        .fh-nav-link:hover { color: var(--text); background: var(--surface-2); }
        .fh-nav-link.is-active { color: var(--text); font-weight: 550; }
        .fh-nav-link.is-active::after {
          content: ""; position: absolute; left: 10px; right: 10px; bottom: -1px;
          height: 1.5px; background: var(--text); border-radius: 2px;
          transform-origin: left;
          animation: fh-underline .24s cubic-bezier(.16,1,.3,1);
        }
        @keyframes fh-underline {
          from { transform: scaleX(0); opacity: 0; }
          to   { transform: scaleX(1); opacity: 1; }
        }

        .fh-nav-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .fh-nav-phone {
          display: inline-flex; align-items: center; gap: 6px;
          height: 32px; padding: 0 9px; border-radius: var(--radius-sm);
          font-size: 13.5px; font-weight: 500; color: var(--text-2); text-decoration: none;
          transition: color .15s ease, background .15s ease;
        }
        .fh-nav-phone:hover { color: var(--text); background: var(--surface-2); }
        .fh-nav-cta {
          display: inline-flex; align-items: center; height: 32px; padding: 0 13px;
          background: var(--accent); color: #fff; border-radius: var(--radius-sm);
          font-size: 13.5px; font-weight: 500; text-decoration: none;
          transition: background .15s ease, transform .1s ease;
        }
        .fh-nav-cta:hover { background: var(--accent-hover); }
        .fh-nav-cta:active { transform: scale(0.98); }

        .fh-nav-burger {
          display: none; align-items: center; justify-content: center;
          width: 34px; height: 34px; padding: 0; cursor: pointer;
          background: transparent; border: 1px solid var(--border);
          border-radius: var(--radius-sm); color: var(--text);
        }

        .fh-sheet {
          border-top: 1px solid var(--border); background: var(--bg);
          padding: 10px 24px 16px;
          animation: fh-sheet-in .22s cubic-bezier(.16,1,.3,1);
        }
        @keyframes fh-sheet-in {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fh-sheet ul { list-style: none; margin: 0 0 10px; padding: 0; }
        .fh-sheet-link {
          display: block; padding: 11px 0; font-size: 15px;
          color: var(--text); text-decoration: none;
          border-bottom: 1px solid var(--border-soft);
        }
        .fh-sheet-cta {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          height: 44px; margin-top: 6px;
          background: var(--accent); color: #fff; border-radius: var(--radius-sm);
          font-size: 15px; font-weight: 500; text-decoration: none;
        }

        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) {
          .fh-nav-links, .fh-nav-phone, .fh-nav-cta { display: none; }
          .fh-nav-burger { display: inline-flex; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-nav-link.is-active::after, .fh-sheet { animation: none; }
        }
      `}</style>
    </nav>
  );
}
