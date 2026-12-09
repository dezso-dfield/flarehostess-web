import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import Script from "next/script";
import { SiteNavbar } from "./components/SiteNavbar";
import { FooterReviews } from "./components/FooterReviews";
import { AnalyticsTracker } from "./components/AnalyticsTracker";
import { legalNavigation, siteConfig, siteNavigation } from "@/lib/site";
import "./globals.css";

// The footer's main column: the seven routes a visitor might actually want,
// ordered buyer-first. "Cégeknek" leads for the same reason it sits second in
// the navbar — it's the only route that produces revenue.
const FOOTER_PRIMARY = [
  { href: "/cegeknek",        label: "Cégeknek" },
  { href: "/szolgaltatasok",  label: "Szolgáltatások" },
  { href: "/arak",            label: "Árak" },
  { href: "/esettanulmanyok", label: "Referenciák" },
  { href: "/velemenyek",      label: "Vélemények" },
  { href: "/jelentkezes",     label: "Jelentkezés" },
  { href: "/rolunk",          label: "Rólunk" },
] as const;

// Secondary routes. Kept out of the main column so the footer stays short;
// they sit in a quiet inline row above the copyright instead.
const FOOTER_UTILITY = [
  { href: "/kapcsolat",              label: "Kapcsolat" },
  { href: "/munkaink",               label: "Munkáink" },
  { href: "/blog",                   label: "Blog" },
  { href: "/gyik",                   label: "GYIK" },
  { href: "/partnerek",              label: "Partnereknek" },
  { href: "/kepzes",                 label: "Képzés" },
  { href: "/en",                     label: "English" },
  { href: "/de",                     label: "Deutsch" },
] as const;

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
  preload: true
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-DFF5KTS145";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-59BHTQZ2";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1307665980544231";
const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const BING_VERIFICATION = process.env.NEXT_PUBLIC_BING_VERIFICATION;

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  icons: {
    icon: [
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico" },
    ],
    shortcut: [{ url: "/favicon-32x32.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode; }>) {
  return (
    <html
      lang="hu"
      className={`${inter.variable}`}
      style={{ backgroundColor: "#FFFFFF", scrollBehavior: "smooth" }}
    >
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="msapplication-TileColor" content="#FFFFFF" />
        <meta name="msapplication-TileImage" content="/mstile-150x150.png" />
        {/* LCP preload. This is the hero's poster frame — it paints on every
            device, and on mobile (and under reduced-motion) it's the only hero
            image there is, since the video doesn't mount. */}
        <link rel="preload" href="/media/hero-poster.jpg" as="image" type="image/jpeg" fetchPriority="high" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://connect.facebook.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.facebook.com" />
        {GTM_ID ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || []; window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });`
            }}
          />
        ) : null}
        {GTM_ID ? (
          <Script
            src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
            strategy="afterInteractive"
          />
        ) : null}
      </head>
      <body style={{ margin: 0, fontFamily: "var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif", color: "var(--bg)", backgroundColor: "#FFFFFF", display: "flex", flexDirection: "column", minHeight: "100vh", WebkitFontSmoothing: "antialiased" }}>
        {GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              title="Google Tag Manager"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { anonymize_ip: true });
          `}
        </Script>
        <Script id="meta-pixel" strategy="lazyOnload">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>

        <div className="site-shell" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", width: "100%", boxSizing: "border-box" }}>

          <header className="site-header" style={{ position: "sticky", top: "24px", zIndex: 50, marginBottom: "48px" }}>
            <SiteNavbar navigation={siteNavigation} />
          </header>

          <main className="site-main" style={{ flex: 1 }}>{children}</main>

          <footer className="site-footer" aria-label="Lábléc" style={{ marginTop: "100px", marginBottom: "32px", padding: "56px 48px 28px 48px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)" }}>

            <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "40px", borderBottom: "1px solid var(--border)", paddingBottom: "40px" }}>

              <div className="footer-block" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <Image src="/logo.png" alt="" width={383} height={577} style={{ height: 30, width: "auto", objectFit: "contain" }} />
                  <p className="footer-title" style={{ color: "var(--text)", fontSize: "15px", fontWeight: 650, letterSpacing: "-0.02em", margin: 0 }}>Flare Hostess</p>
                </div>
                <p style={{ color: "var(--text-2)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0, maxWidth: "280px" }}>Prémium hostess szolgáltatás Budapest és környéke rendezvényeihez.</p>
              </div>

              <div className="footer-block" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="footer-title" style={{ color: "var(--text-3)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", margin: 0, fontWeight: 500 }}>Navigáció</p>
                <nav aria-label="Lábléc navigáció" className="footer-links" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {FOOTER_PRIMARY.map((item) => (
                    <Link key={item.href} href={item.href} style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="footer-block" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="footer-title" style={{ color: "var(--text-3)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", margin: 0, fontWeight: 500 }}>Kapcsolat</p>
                <address className="footer-links" style={{ display: "flex", flexDirection: "column", gap: "10px", fontStyle: "normal" }}>
                  <a href={`mailto:${siteConfig.email}`} style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>{siteConfig.email}</a>
                  <a href={`tel:${siteConfig.phone}`} style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>{siteConfig.phoneFormatted}</a>
                  <span style={{ color: "var(--text-2)", fontSize: "0.84rem", lineHeight: 1.5 }}>{siteConfig.address.streetAddress}<br />{siteConfig.address.postalCode} {siteConfig.address.locality}</span>
                </address>
              </div>

              <div className="footer-block" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="footer-title" style={{ color: "var(--text-3)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", margin: 0, fontWeight: 500 }}>Kövess minket</p>
                <nav aria-label="Social links" className="footer-links" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noreferrer" style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>Instagram</a>
                  <a href={siteConfig.socialLinks.facebook} target="_blank" rel="noreferrer" style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>Facebook</a>
                  <a href={siteConfig.socialLinks.facebookGroup} target="_blank" rel="noreferrer" style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>Facebook Csoport</a>
                  <a href={siteConfig.socialLinks.tiktok} target="_blank" rel="noreferrer" style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>TikTok</a>
                  <a href={siteConfig.socialLinks.googleBusinessProfile} target="_blank" rel="noreferrer" style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>Google Profil</a>
                </nav>
              </div>

              <div className="footer-block" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="footer-title" style={{ color: "var(--text-3)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", margin: 0, fontWeight: 500 }}>Jogi</p>
                <nav aria-label="Jogi navigáció" className="footer-links" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {legalNavigation.map((item) => (
                    <Link key={item.href} href={item.href} prefetch={false} style={{ color: "var(--text-2)", textDecoration: "none", fontSize: "0.88rem" }}>
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

            </div>

            {/* Google reviews preview */}
            <FooterReviews />

            {/* Google Maps Embed + GBP Review CTA */}
            <div className="footer-map-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", padding: "32px 0", borderBottom: "1px solid var(--border)" }}>
              <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid var(--border)", minHeight: "180px" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d672!2d19.0554752!3d47.4979237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741d700699eb43f%3A0x6076ed60202b886b!2sFlare%20Hostess%20%C3%9Cgyn%C3%B6ks%C3%A9g!5e0!3m2!1shu!2shu!4v1"
                  width="100%"
                  height="180"
                  style={{ border: 0, display: "block", filter: "grayscale(0.2)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Flare Hostess iroda ,  Anker köz 1., 1061 Budapest"
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "14px" }}>
                <p style={{ color: "var(--text)", fontSize: "15px", fontWeight: 600, margin: 0 }}>Flare Hostess Ügynökség</p>
                <p style={{ color: "var(--text-2)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0 }}>
                  {siteConfig.address.streetAddress}, {siteConfig.address.postalCode} {siteConfig.address.locality}<br />
                  Nyitva: 0-24, hétfőtől vasárnapig
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "4px" }}>
                  <a href={siteConfig.googleMapsUrl} target="_blank" rel="noreferrer" style={{ color: "var(--text)", fontSize: "13px", textDecoration: "none", padding: "7px 14px", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)" }}>
                    Útvonaltervezés
                  </a>
                  <a href={siteConfig.socialLinks.googleBusinessProfile} target="_blank" rel="noreferrer" style={{ color: "var(--text)", fontSize: "13px", textDecoration: "none", padding: "7px 14px", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)" }}>
                    Értékelés írása
                  </a>
                </div>
              </div>
            </div>

            <nav aria-label="További oldalak" className="footer-utility" style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", paddingTop: "24px" }}>
              {FOOTER_UTILITY.map((item) => (
                <Link key={item.href} href={item.href} prefetch={false} style={{ color: "var(--text-3)", textDecoration: "none", fontSize: "0.78rem" }}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "20px", marginTop: "20px", borderTop: "1px solid var(--border)", flexWrap: "wrap", gap: "16px" }}>
              <p style={{ margin: 0, color: "var(--text-3)", fontSize: "0.8rem" }}>© 2026 Flare Hostess</p>
              <p style={{ margin: 0, color: "var(--text-3)", fontSize: "0.8rem" }}>
                <a href="https://dfieldsolutions.com" target="_blank" rel="noreferrer" style={{ color: "var(--text-2)", textDecoration: "none" }}>
                  dfieldsolutions.com
                </a>
              </p>
            </div>
          </footer>
        </div>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <Analytics />
        {/* Behavioral telemetry piped to the CRM's activity_logs ,  useSearchParams
            requires a Suspense boundary in Next.js 15. */}
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
      </body>
    </html>
  );
}
