import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Gyakran ismételt kérdések ,  hostess szolgáltatás GYIK",
  description:
    "Gyakran ismételt kérdések a Flare Hostess szolgáltatásairól: árak, foglalás, jelentkezés, nyelvtudás, formaruha és garancia. Minden, amit tudni kell egy helyen.",
};

const faqCategories = [
  {
    title: "Szolgáltatásról általában",
    faqs: [
      {
        question: "Milyen rendezvényekre biztosítotok hostess csapatot?",
        answer:
          "Céges eseményekre, kiállításokra, konferenciákra, VIP fogadásokra, termékbemutatókra, promóciós aktivációkra, gálákra, esküvőkre és egyedi projektekre egyaránt biztosítunk prémium hostess csapatot Budapest és Pest megye területén."
      },
      {
        question: "Milyen területeken dolgoztok?",
        answer:
          "Elsősorban Budapest és Pest megye területén szolgálunk, de egyedi megállapodás alapján az ország bármely pontján is vállalunk munkát. Központunk a Budapest belvárosában, a Anker köz 1. szám alatt található."
      },
      {
        question: "Beszélnek a hostessek idegen nyelveket?",
        answer:
          "Igen, csapatunk tagjai magabiztosan kommunikálnak angolul, és több kolléga beszél német, olasz vagy francia nyelven is nemzetközi rendezvényekhez."
      },
      {
        question: "Biztosítanak formaruhát?",
        answer:
          "Igen, kérésre az Ön arculatához illeszkedő egységes megjelenést biztosítunk a teljes csapatnak. Alapértelmezetten elegáns fekete üzleti öltözetben dolgozunk."
      }
    ]
  },
  {
    title: "Foglalás és árazás",
    faqs: [
      {
        question: "Mennyi idő előtt érdemes ajánlatot kérni?",
        answer:
          "Lehetőség szerint a rendezvény előtt legalább 7-14 nappal, de sürgős esetben 24-48 órán belül is tudunk megoldást ajánlani a szabad kapacitásaink függvényében."
      },
      {
        question: "Mennyibe kerül a hostess szolgáltatás?",
        answer:
          "Az árazás az esemény jellegétől, időtartamától és a szükséges létszámtól függ. Promóciós munkáknál egyedi ajánlat alapján, konferenciáknál egyedi ajánlat alapján, VIP szolgáltatásoknál egyedi ajánlat alapján az általános tartomány. Kérjen egyedi ajánlatot a pontos árakért!"
      },
      {
        question: "Hogyan kérhetek ajánlatot?",
        answer:
          "Töltse ki az ajánlatkérő űrlapot a Cégeknek oldalon, vagy írjon e-mailt a hello@flarehostess.hu címre. 24 órán belül válaszolunk dedikált projektmenedzserrel."
      },
      {
        question: "Mi történik, ha módosítani kell a létszámot?",
        answer:
          "Rugalmasan alkalmazkodunk a változó igényekhez. Létszámnövelés esetén a szabad kapacitás függvényében bővítjük a csapatot, csökkentés esetén pedig a megállapodás feltételei szerint járunk el."
      }
    ]
  },
  {
    title: "Garanciák és minőség",
    faqs: [
      {
        question: "Mi történik, ha egy hostess megbetegszik az esemény előtt?",
        answer:
          "Mindig biztosítunk tartalék személyzetet, így váratlan helyzetben is garantáljuk a teljes létszámot. Ez az egyik legnagyobb különbség egy professzionális ügynökség és az alkalmi megoldások között."
      },
      {
        question: "Milyen felkészítést kapnak a hostessek az esemény előtt?",
        answer:
          "Minden projekt előtt részletes briefinget tartunk: a márkaértékek, a feladatok, a helyszín és a protokoll ismertetésével. Nagyobb eseményeknél személyes tréninget is szervezünk."
      },
      {
        question: "Van dedikált koordinátor a helyszínen?",
        answer:
          "Igen, nagyobb létszámú (4+ fő) projektekhez dedikált helyszíni koordinátort biztosítunk, aki a háttérből irányítja a csapatot és közvetlen kapcsolatot tart az ügyféllel."
      }
    ]
  },
  {
    title: "Hostess munka és jelentkezés",
    faqs: [
      {
        question: "Hogyan jelentkezhetek hostess munkára?",
        answer:
          "Töltsd ki az online jelentkezési űrlapot a Jelentkezés oldalon, és csapatunk hamarosan felveszi veled a kapcsolatot. Csatlakozz a Facebook csoportunkhoz is, hogy elsőként értesülj az új lehetőségekről!"
      },
      {
        question: "Kell-e tapasztalat a jelentkezéshez?",
        answer:
          "Nem szükséges előzetes hostess tapasztalat. A Flare Hostess felkészíti az új csapattagokat, és fokozatosan vezeti be őket egyre összetettebb projektekbe."
      },
      {
        question: "Milyen fizetésre számíthatok?",
        answer:
          "Budapesten az órabér általában egyedi ajánlat alapján között mozog a feladat jellegétől függően. A fizetés óra- vagy napidíj alapú, és az esemény után rövid időn belül érkezik."
      },
      {
        question: "Lehet diákmunkásként is dolgozni?",
        answer:
          "Igen, diákmunkásokat is fogadunk. A rugalmas beosztás és az alkalmi jelleg kiválóan alkalmas tanulmányok melletti munkavégzésre."
      }
    ]
  }
];

const allFaqs = faqCategories.flatMap((c) => c.faqs);

export default function FaqPage() {
  return (
    <div
      className="page-grid inner-page"
      style={{
        padding: "80px 24px",
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "64px"
      }}
    >

      {/* Header */}
      <section
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px"
        }}
      >
        <p
          style={{
            color: "var(--gold)",
            letterSpacing: "0.2em",
            fontSize: "0.72rem",
            textTransform: "uppercase",
            margin: 0
          }}
        >
          GYIK
        </p>
        <h1
          className="serif"
          style={{
            fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
            fontWeight: 400,
            color: "var(--text)",
            lineHeight: 1.1,
            margin: 0
          }}
        >
          Gyakran ismételt{" "}
          <span style={{ color: "var(--gold)" }}>kérdések.</span>
        </h1>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1.05rem",
            lineHeight: 1.6,
            maxWidth: "600px",
            margin: 0
          }}
        >
          Válaszok a leggyakoribb kérdésekre a szolgáltatásainkról, az
          árazásról, a foglalásról és a hostess munka jelentkezésről.
        </p>
      </section>

      {/* FAQ Categories */}
      {faqCategories.map((category, ci) => (
        <section
          key={ci}
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          <h2
            className="serif"
            style={{
              fontSize: "1.6rem",
              fontWeight: 400,
              color: "var(--gold)",
              margin: 0
            }}
          >
            {category.title}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {category.faqs.map((faq, fi) => (
              <div
                key={fi}
                style={{
                  padding: "24px 28px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px"
                }}
              >
                <h3
                  style={{
                    fontSize: "1rem",
                    color: "var(--text)",
                    fontWeight: 500,
                    margin: 0,
                    lineHeight: 1.4
                  }}
                >
                  {faq.question}
                </h3>
                <p
                  style={{
                    color: "var(--text-2)",
                    fontSize: "0.92rem",
                    lineHeight: 1.7,
                    margin: 0
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* CTA */}
      <section
        style={{
          textAlign: "center",
          padding: "48px 32px",
          background: "var(--gold-soft)",
          border: "1px solid var(--border)",
          borderRadius: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px"
        }}
      >
        <h2
          className="serif"
          style={{ fontSize: "1.6rem", color: "var(--text)", fontWeight: 400, margin: 0 }}
        >
          Nem találta a választ?
        </h2>
        <p style={{ color: "var(--text-2)", margin: 0, maxWidth: "500px" }}>
          Keressen minket bátran ,  szívesen válaszolunk minden kérdésére
          személyesen is.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            href="/kapcsolat"
            style={{
              background: "var(--accent)",
              color: "var(--bg)",
              padding: "0 32px",
              height: "48px",
              display: "inline-flex",
              alignItems: "center",
              borderRadius: "99px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              fontSize: "0.82rem",
              textDecoration: "none"
            }}
          >
            Írjon Nekünk
          </Link>
          <Link
            href="/jelentkezes"
            style={{
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              padding: "0 32px",
              height: "48px",
              display: "inline-flex",
              alignItems: "center",
              borderRadius: "99px",
              fontWeight: 500,
              fontSize: "0.82rem",
              textDecoration: "none"
            }}
          >
            Jelentkezés Hostessnek
          </Link>
        </div>
      </section>
    </div>
  );
}
