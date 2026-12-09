import type { Metadata } from "next";
import { LegalPage } from "@/app/components/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Adatkezelési tájékoztató",
  description: "A Flare Hostess adatkezelési tájékoztatója a kapcsolatfelvételhez, jelentkezéshez és weboldalhasználathoz kapcsolódó adatkezelésekről.",
};

export default function AdatkezelesiTajekoztatoPage() {
  return (
    <LegalPage
      path="/adatkezelesi-tajekoztato"
      eyebrow="Jogi dokumentum"
      title="Adatkezelési tájékoztató"
      lead="Ez a tájékoztató bemutatja, hogy a Flare Hostess milyen személyes adatokat kezel a weboldal működtetése, a kapcsolatfelvétel, az ajánlatkérés, valamint a hostess jelentkezések kezelése során."
      updatedAt="2026. március 18."
      sections={[
        {
          title: "1. Az adatkezelő adatai",
          paragraphs: [
            `Adatkezelő: ${siteConfig.name}.`,
            `Weboldal: ${siteConfig.url}. Kapcsolattartási e-mail: ${siteConfig.email}. Telefonszám: ${siteConfig.phone}.`,
            "Az adatkezelő a weboldalon keresztül beérkező megkeresések és jelentkezések kezeléséért, valamint az azokhoz kapcsolódó kommunikációért felel."
          ]
        },
        {
          title: "2. Az adatkezelés jogszabályi háttere",
          paragraphs: [
            "Az adatkezelésre különösen az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR), az információs önrendelkezési jogról és az információszabadságról szóló magyar szabályozás, valamint az elektronikus kereskedelmi és elektronikus hírközlési tárgyú rendelkezések irányadók."
          ]
        },
        {
          title: "3. Kezelt adatok köre",
          list: [
            "Kapcsolatfelvételi űrlap esetén: név, e-mail-cím, telefonszám, üzenet tartalma.",
            "Jelentkezési űrlap esetén: név, e-mail-cím, telefonszám, közösségi média link vagy profil, valamint annak megjelölése, hogy a jelentkező hol hallott a szolgáltatásról.",
            "Technikai adatok: sütikhez kapcsolódó hozzájárulási adatok, analitikai események, valamint a szerveroldali működéshez szükséges technikai naplóadatok."
          ]
        },
        {
          title: "4. Az adatkezelés céljai és jogalapjai",
          list: [
            "Kapcsolatfelvétel és ajánlatkérés kezelése: a megkeresés megválaszolása és üzleti kapcsolat kialakítása. Jogalap: GDPR 6. cikk (1) bekezdés b) és f) pont.",
            "Hostess jelentkezések kezelése: a jelentkezések előszűrése, visszajelzés adása, kapcsolattartás és kiválasztási folyamat lebonyolítása. Jogalap: GDPR 6. cikk (1) bekezdés b) és f) pont.",
            "Weboldal működtetése és biztonsága: a szolgáltatás zavartalan biztosítása, hibakeresés és visszaélések megelőzése. Jogalap: GDPR 6. cikk (1) bekezdés f) pont.",
            "Analitikai és teljesítménymérési célok: a weboldal használatának mérése, a felhasználói élmény javítása, marketinghatékonyság mérése. Jogalap: hozzájárulás, illetve bizonyos esetekben jogos érdek."
          ]
        },
        {
          title: "5. Az adatkezelés folyamata",
          paragraphs: [
            "A weboldalon beküldött űrlapok adatai a rendszerben rögzítésre kerülnek, és a működés során helyi JSON-alapú adattárolás is történik. A megkeresések és jelentkezések a weboldal beállításaitól függően továbbításra kerülhetnek e-mailben, illetve Google Apps Script-alapú kapcsolaton keresztül Google Sheets környezetbe.",
            "Az adatkezelő az adatokat kizárólag a megjelölt célok eléréséhez szükséges mértékben kezeli, és törekszik arra, hogy illetéktelenek ne férhessenek hozzá."
          ]
        },
        {
          title: "6. Adatfeldolgozók és címzettek",
          list: [
            "Tárhely- és üzemeltetési szolgáltató: a weboldal technikai kiszolgálása és hosztolása.",
            "Google szolgáltatások: a Google Apps Script / Google Sheets használata esetén a beküldött adatok továbbítása és tárolása.",
            "E-mail szolgáltató / SMTP infrastruktúra: a kapcsolatfelvétellel és jelentkezéssel kapcsolatos visszaigazoló vagy adminisztratív e-mailek küldése.",
            "Vercel Analytics és Google Analytics: webanalitikai és teljesítménymérési adatok kezelése."
          ]
        },
        {
          title: "7. Adatmegőrzési idők",
          list: [
            "Kapcsolatfelvételi adatok: legfeljebb 12 hónapig, vagy az ügy lezárásáig, kivéve, ha jogi igény érvényesítéséhez ennél hosszabb megőrzés szükséges.",
            "Jelentkezési adatok: legfeljebb 12 hónapig, kivéve, ha a jelentkező törlést kér, vagy a további megőrzéshez külön hozzájárulást ad.",
            "Analitikai és sütiadatok: az adott szolgáltató beállításaitól és a felhasználó hozzájárulásától függő ideig."
          ]
        },
        {
          title: "8. Az érintettek jogai",
          list: [
            "Tájékoztatáshoz való jog.",
            "Hozzáféréshez való jog.",
            "Helyesbítéshez való jog.",
            "Törléshez való jog.",
            "Adatkezelés korlátozásához való jog.",
            "Tiltakozáshoz való jog.",
            "Adathordozhatósághoz való jog a GDPR szabályai szerint.",
            "Hozzájárulás bármikori visszavonásának joga az olyan adatkezeléseknél, amelyek hozzájáruláson alapulnak."
          ]
        },
        {
          title: "9. Jogorvoslat",
          paragraphs: [
            "Panasz esetén az érintett elsősorban az adatkezelőhöz fordulhat a fent megadott elérhetőségeken. Emellett jogosult panaszt benyújtani a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH), valamint bírósághoz fordulni."
          ]
        }
      ]}
      footer={
        <p style={{ margin: 0, color: "var(--text-2)", lineHeight: 1.7 }}>
          Ez a tájékoztató általános tájékoztatási célt szolgál. Ha az üzemeltető pontos cégadatai, székhelye vagy további adatfeldolgozói változnak, ezt a dokumentumot is frissíteni szükséges.
        </p>
      }
    />
  );
}
