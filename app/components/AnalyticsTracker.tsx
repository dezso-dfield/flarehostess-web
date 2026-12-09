"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Client-side behavior tracker that pipes events to the CRM's
 * /api/analytics/track endpoint, which mirrors them onto the lead's
 * activity_logs timeline (when ?lead=<id> is present) and always stores
 * the raw event in kv_store for pool-level rollups.
 *
 * Events emitted:
 *   page_view       ,  mount / route change
 *   section_view    ,  first time a [data-track-section="..."] enters viewport
 *   cta_click       ,  click on any [data-track-cta="..."]
 *   scroll_depth    ,  first time crossing 25 / 50 / 75 / 100 % of the doc
 *   heartbeat       ,  every 30s while the tab is visible
 *   page_exit       ,  visibilitychange→hidden OR beforeunload, with time_on_site_sec
 *
 * Delivery is BATCHED: events are queued and shipped as { events: [...] } —
 * first flush 5s after mount (page_view + above-the-fold sections), then at
 * most once per 60s while there is something queued, plus an immediate
 * keepalive flush on tab hide / pagehide / route change. Form events flush
 * immediately. Each event carries its own client `ts`. Unsent heartbeats are
 * coalesced (active_sec is cumulative, so the newest one supersedes the rest).
 * Previously every event was its own request (≈10–20 CRM function
 * invocations per visit, plus one every 30s while a tab sat open).
 *
 * Endpoint URL: NEXT_PUBLIC_ANALYTICS_ENDPOINT, falls back to the CRM's prod URL.
 * Session id: crypto.randomUUID() cached in sessionStorage per tab.
 * Lead id:    read from ?lead=<id> in URL (from tracked email links).
 */

// The CRM's stable production URL. NOT flarehostess.vercel.app — that alias
// serves THIS marketing site, so every call to it was hitting a Next.js app with
// no such route and failing CORS. Analytics recorded nothing and quote-form
// submissions returned 200 while silently saving nowhere.
const ENDPOINT =
  process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT ||
  "https://flarerobocall.vercel.app/api/analytics/track";

const SESSION_KEY = "flare_sid";

const FIRST_FLUSH_MS = 5_000;
const FLUSH_INTERVAL_MS = 60_000;
const MAX_QUEUE = 25;
// Conversion events: don't sit in the queue.
const URGENT_EVENTS = new Set(["form_submitted", "form_success", "form_error"]);

type QueuedEvent = {
  event: string;
  sessionId: string;
  leadId: string | null;
  meta: Record<string, unknown>;
  ts: number;
};

function getSessionId(): string {
  try {
    let sid = sessionStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = (globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);
      sessionStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  } catch {
    // Storage blocked (private mode etc.) → per-mount id.
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function post(payload: Record<string, unknown>, opts?: { keepalive?: boolean }) {
  try {
    fetch(ENDPOINT, {
      method: "POST",
      // text/plain avoids the CORS preflight; the endpoint parses JSON anyway.
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload),
      keepalive: !!opts?.keepalive,
      credentials: "omit",
    }).catch(() => { /* fire and forget */ });
  } catch { /* ignore */ }
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const search = useSearchParams();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const sessionId = getSessionId();
    const leadId = search?.get("lead") || null;

    // Wire UTM parameters into the page_view meta for attribution rollups.
    const utm: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
      const v = search?.get(k);
      if (v) utm[k] = v;
    }

    const startTs = Date.now();

    // ── batching queue ──
    let queue: QueuedEvent[] = [];
    const flush = (keepalive = false) => {
      if (!queue.length) return;
      const batch = queue;
      queue = [];
      post({ events: batch }, { keepalive });
    };
    const send = (event: string, meta: Record<string, unknown> = {}) => {
      if (event === "heartbeat") queue = queue.filter((q) => q.event !== "heartbeat");
      queue.push({ event, sessionId, leadId, meta: { path: pathname, ...meta }, ts: Date.now() });
      if (URGENT_EVENTS.has(event) || queue.length >= MAX_QUEUE) flush();
    };
    const firstFlush = window.setTimeout(() => flush(), FIRST_FLUSH_MS);
    const flushTimer = window.setInterval(() => flush(), FLUSH_INTERVAL_MS);

    send("page_view", {
      referrer: document.referrer || null,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      lang: document.documentElement.lang || null,
      ...utm,
    });

    // ── section views ──
    const seenSections = new Set<string>();
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const name = (e.target as HTMLElement).dataset.trackSection || "";
          if (!name || seenSections.has(name)) continue;
          seenSections.add(name);
          send("section_view", { section: name });
          sectionObserver.unobserve(e.target);
        }
      },
      { threshold: 0.35 }
    );
    document.querySelectorAll<HTMLElement>("[data-track-section]").forEach((el) => sectionObserver.observe(el));

    // ── CTA clicks (delegated so late-mounted CTAs still get tracked) ──
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const btn = t.closest<HTMLElement>("[data-track-cta]");
      if (!btn) return;
      send("cta_click", {
        cta: btn.dataset.trackCta,
        href: (btn as HTMLAnchorElement).href || null,
        text: btn.innerText?.slice(0, 60) || null,
      });
    };
    document.addEventListener("click", onClick, { capture: true });

    // ── scroll depth ──
    const depths = [25, 50, 75, 100];
    const hitDepths = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      const pct = Math.min(100, Math.round(((window.scrollY || doc.scrollTop) / total) * 100));
      for (const d of depths) {
        if (pct >= d && !hitDepths.has(d)) {
          hitDepths.add(d);
          send("scroll_depth", { pct: d });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── heartbeat: only tick while tab is actually visible ──
    let activeSecs = 0;
    const heartbeat = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      activeSecs += 30;
      send("heartbeat", { active_sec: activeSecs });
    }, 30_000);

    // ── custom-event bridge: any component in the tree can fire tracking
    //    events with  window.dispatchEvent(new CustomEvent("flare:track",
    //    { detail: { event, meta } }))  and it lands in the CRM without
    //    that component having to know the endpoint or session id.
    interface FlareTrackDetail { event: string; meta?: Record<string, unknown> }
    const onCustom = (ev: Event) => {
      const detail = (ev as CustomEvent<FlareTrackDetail>).detail;
      if (!detail?.event) return;
      send(detail.event, detail.meta || {});
    };
    window.addEventListener("flare:track", onCustom as EventListener);

    // ── exit: fire once, and only once ──
    let exited = false;
    const sendExit = (reason: string) => {
      if (exited) return;
      exited = true;
      const totalSec = Math.round((Date.now() - startTs) / 1000);
      queue.push({ event: "page_exit", sessionId, leadId, meta: { path: pathname, reason, time_on_site_sec: totalSec, active_sec: activeSecs }, ts: Date.now() });
    };
    // Tab hidden / page going away: ship whatever is queued (keepalive so it
    // survives the unload), including the exit event on first hide.
    const onVisibility = () => {
      if (document.visibilityState !== "hidden") return;
      sendExit("visibility_hidden");
      flush(true);
    };
    const onPageHide = () => { sendExit("pagehide"); flush(true); };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);

    return () => {
      sectionObserver.disconnect();
      document.removeEventListener("click", onClick, { capture: true } as unknown as EventListenerOptions);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("flare:track", onCustom as EventListener);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      window.clearInterval(heartbeat);
      window.clearTimeout(firstFlush);
      window.clearInterval(flushTimer);
      // Route change without tab close still deserves an exit event so time-on-site
      // remains attributable per pathname.
      sendExit("route_change");
      flush(true);
    };
  }, [pathname, search]);

  return null;
}
