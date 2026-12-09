"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll reveal wrapper.
 *
 * One IntersectionObserver per element, unobserved after it fires — the
 * animation is a first-impression device, not a scroll-linked effect, so
 * re-triggering on scroll-up would just be noise.
 *
 * `stagger` cascades the direct children (see .fh-reveal[data-stagger]
 * in globals.css). Motion is disabled entirely under prefers-reduced-motion.
 */
export function Reveal({
  children,
  stagger = false,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  stagger?: boolean;
  className?: string;
  as?: "div" | "section";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already in view on mount (above the fold) — show immediately rather
    // than waiting for a scroll event that may never come.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLElement>}
      className={`fh-reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      {...(stagger ? { "data-stagger": "" } : {})}
    >
      {children}
    </Tag>
  );
}
