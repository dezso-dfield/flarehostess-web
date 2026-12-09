import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Partneri program ,  keress jutalékot hostess közvetítéssel",
  description:
    "Flare Hostess partneri program: keress 5-15% jutalékot minden közvetített hostess projektért. Rendezvényszervezőknek, helyszíneknek, ügynökségeknek és freelancereknek.",
};

export default function PartnerekLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      {children}
    </>
  );
}
