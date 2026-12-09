import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ajánlatkérés cégeknek ,  hostess szolgáltatás rendezvényekre",
  description:
    "Kérjen egyedi ajánlatot prémium hostess szolgáltatásra céges rendezvényekhez, kiállításokhoz és konferenciákhoz. 24 órás válaszidő, dedikált projektmenedzser. Budapest, Anker köz 1.",
};

export default function KapcsolatLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      {children}
    </>
  );
}
