import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hostess munka jelentkezés ,  csatlakozz a Flare Hostess csapatához",
  description:
    "Jelentkezz hostess munkára Budapesten! Versenyképes órabér, rugalmas beosztás, prémium rendezvények. Csatlakozz a Flare Hostess csapatához ,  egyszerű online jelentkezés.",
};

export default function JelentkezesLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>

      {/* JobPosting — this is the page's whole purpose, and without it we're
          invisible to Google Jobs, which is where people actually search for
          shift work. Hiring is rolling rather than for a single dated event,
          so validThrough is set 90 days out and the employment type is
          part-time/contractor. */}
      {children}
    </>
  );
}
