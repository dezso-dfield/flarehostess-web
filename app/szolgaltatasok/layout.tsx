import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Hostess szolgáltatások rendezvényekhez, promóciókhoz és kiállításokhoz",
  description:
    "Hostess szolgáltatások Budapest belvárosából: VIP protokoll, kiállítási stand hostess, konferencia személyzet, márkapromóció, exkluzív felszolgálás és modell munka. Kérjen ajánlatot!",
};

const services = [
  {
    name: "Protokoll & VIP hostess",
    description:
      "Kiemelt vendégfogadás, regisztráció és VIP kíséret a legmagasabb protokolláris elvárásoknak megfelelően."
  },
  {
    name: "Kiállítás & Expó hostess",
    description:
      "Többnyelvű stand asszisztencia, proaktív leadgyűjtés és információszolgáltatás hazai és nemzetközi kiállításokon."
  },
  {
    name: "Márkapromóciós hostess",
    description:
      "Hiteles márkaképviselet, kóstoltatás, szórólaposztás és energikus eladásösztönző aktivációk."
  },
  {
    name: "Konferencia hostess",
    description:
      "Regisztráció, terelés és protokoll támogatás konferenciákon és céges eseményeken."
  }
];

export default function SzolgaltatasokLayout({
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
