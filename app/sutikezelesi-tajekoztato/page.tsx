import type { Metadata } from "next";
import { LegalPage } from "@/app/components/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Süti tájékoztató",
  description: "A Flare Hostess süti tájékoztatója a weboldalon használt cookie-król és analitikai eszközökről.",
};

export default function SutikezelesiTajekoztatoPage() {
  return (
    <LegalPage
      path="/sutikezelesi-tajekoztato"
      eyebrow="Jogi dokumentum"
      title="Süti tájékoztató"
      lead="A weboldal sütiket és ahhoz hasonló technológiákat használhat a megfelelő működés, a biztonság, valamint a látogatottság és teljesítmény mérésének biztosítására."
      updatedAt="2026. március 18."
      sections={[
        {
          title: "1. Mik azok a sütik?",
          paragraphs: [
            "A süti egy kis adatfájl, amely a böngészőben kerül tárolásra, és segíti a weboldal működését, a felhasználói beállítások megőrzését, valamint a használati minták elemzését."
          ]
        },
        {
          title: "2. Milyen sütiket használhatunk?",
          list: [
            "Elengedhetetlen sütik: a weboldal alapvető működéséhez szükségesek.",
            "Analitikai sütik: a látogatottság, oldalteljesítmény és felhasználói útvonalak mérését segíthetik.",
            "Marketing vagy mérési sütik: kampányhatékonyság és hirdetési teljesítmény mérésére szolgálhatnak."
          ]
        },
        {
          title: "3. Jelenleg használt kapcsolódó szolgáltatások",
          list: [
            "Google Analytics / Google tag (gtag.js) a látogatottság és események mérésére.",
            "Vercel Analytics a teljesítmény- és forgalmi adatok összesített elemzésére."
          ]
        },
        {
          title: "4. A sütik jogalapja",
          paragraphs: [
            "Az elengedhetetlen sütik használata a weboldal megfelelő működéséhez fűződő jogos érdekhez kapcsolódhat. Az analitikai vagy marketing célú sütik használata jellemzően az érintett hozzájárulásán alapul, amennyiben a vonatkozó szabályok ezt megkövetelik."
          ]
        },
        {
          title: "5. Süti beállítások kezelése",
          paragraphs: [
            "A sütik kezelése a böngésző beállításaiban bármikor módosítható. A felhasználó dönthet a sütik törléséről, blokkolásáról vagy a böngészési előzmények tisztításáról.",
            "Bizonyos sütik letiltása esetén előfordulhat, hogy a weboldal egyes funkciói nem működnek megfelelően."
          ]
        },
        {
          title: "6. Harmadik felek sütijei",
          paragraphs: [
            "A weboldalon megjelenő harmadik fél szolgáltatások saját sütiket helyezhetnek el vagy saját adatkezelést végezhetnek. Ezekre a szolgáltatók saját adatkezelési és süti szabályzatai vonatkoznak."
          ]
        },
        {
          title: "7. Kapcsolat",
          paragraphs: [
            `A sütikezeléssel kapcsolatos kérdések esetén elérhet minket a ${siteConfig.email} e-mail-címen.`
          ]
        }
      ]}
    />
  );
}
