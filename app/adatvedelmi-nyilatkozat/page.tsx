import type { Metadata } from "next";
import { LegalPage } from "@/app/components/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Adatvédelmi nyilatkozat",
  description: "A Flare Hostess adatvédelmi nyilatkozata arról, hogyan védi és kezeli a személyes adatokat.",
};

export default function AdatvedelmiNyilatkozatPage() {
  return (
    <LegalPage
      path="/adatvedelmi-nyilatkozat"
      eyebrow="Jogi dokumentum"
      title="Adatvédelmi nyilatkozat"
      lead="A Flare Hostess elkötelezett amellett, hogy a weboldal használata során megismert személyes adatokat jogszerűen, tisztességesen és átláthatóan kezelje."
      updatedAt="2026. március 18."
      sections={[
        {
          title: "1. Alapelveink",
          list: [
            "Csak meghatározott, egyértelmű és jogszerű célból kezelünk személyes adatokat.",
            "Csak annyi adatot kérünk és őrzünk meg, amennyi az adott célhoz szükséges.",
            "Törekszünk arra, hogy az adatok pontosak, naprakészek és biztonságosak legyenek.",
            "A személyes adatokat nem értékesítjük, és nem adjuk át illetéktelen harmadik feleknek."
          ]
        },
        {
          title: "2. Milyen esetekben kerülhet sor adatkezelésre",
          paragraphs: [
            "Adatkezelésre akkor kerülhet sor, amikor valaki kapcsolatfelvételi űrlapot tölt ki, hostess jelentkezést küld be, e-mailben vagy telefonon érdeklődik, illetve amikor a weboldal használata során technikai vagy analitikai adatok keletkeznek."
          ]
        },
        {
          title: "3. Biztonsági intézkedések",
          list: [
            "Az adatokhoz csak azok férhetnek hozzá, akiknek ez a feladataik ellátásához szükséges.",
            "Az adatkezelő törekszik a jogosulatlan hozzáférés, módosítás, nyilvánosságra hozatal vagy törlés megelőzésére.",
            "A technikai infrastruktúra karbantartása során figyelmet fordítunk a naprakészségi és biztonsági szempontokra.",
            "Az adatkezelésben használt külső szolgáltatók kiválasztásánál is fontos szempont az adatvédelmi megfelelés."
          ]
        },
        {
          title: "4. Érintetti kérelmek kezelése",
          paragraphs: [
            `Az érintettek az ${siteConfig.email} e-mail-címen vagy a weboldalon megadott egyéb elérhetőségeken kérhetnek tájékoztatást, helyesbítést, törlést vagy egyéb adatvédelmi intézkedést.`,
            "Az adatkezelő indokolatlan késedelem nélkül, de főszabály szerint legfeljebb egy hónapon belül válaszol az érintetti kérelmekre."
          ]
        },
        {
          title: "5. Adattovábbítás és nemzetközi szolgáltatók",
          paragraphs: [
            "Bizonyos technikai és kommunikációs szolgáltatások használata együtt járhat azzal, hogy az adatok felhőalapú infrastruktúrákban vagy nemzetközi szolgáltatók rendszereiben kerülnek feldolgozásra. Ilyen esetben az adatkezelő arra törekszik, hogy csak megfelelő garanciákkal rendelkező szolgáltatókat vegyen igénybe."
          ]
        },
        {
          title: "6. A nyilatkozat módosítása",
          paragraphs: [
            "Fenntartjuk a jogot arra, hogy ezt az adatvédelmi nyilatkozatot a jogszabályi környezet, a szolgáltatások vagy az adatkezelési gyakorlat változásához igazítva frissítsük. A mindenkor hatályos változat a weboldalon érhető el."
          ]
        }
      ]}
    />
  );
}
