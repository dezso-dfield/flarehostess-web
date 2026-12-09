import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Karrier, jutalék-alapú értékesítői pozíció | Flare Hostess",
  description:
    "Csatlakozz a Flare Hostess értékesítői csapatához jutalék-alapú szerződéssel. Még a meleg leadek után is fizetünk, lezárt megbízásnál pedig a teljes commission a tied.",
};

export default function KarrierLayout({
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
