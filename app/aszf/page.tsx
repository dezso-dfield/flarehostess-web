import type { Metadata } from "next";
import { LegalPage } from "@/app/components/LegalPage";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "ÁSZF",
  description: "A Flare Hostess weboldal általános szerződési feltételei.",
};

export default function AszfPage() {
  return (
    <LegalPage
      path="/aszf"
      eyebrow="Jogi dokumentum"
      title="Általános szerződési feltételek"
      lead="Jelen ÁSZF a Flare Hostess weboldal használatának, a kapcsolatfelvételnek, valamint az ajánlatkéréssel és jelentkezéssel kapcsolatos általános szabályokat rögzíti."
      updatedAt="2026. március 18."
      sections={[
        {
          title: "1. Az ÁSZF hatálya",
          paragraphs: [
            `A jelen ÁSZF a ${siteConfig.url} weboldal látogatóira, a kapcsolatfelvételi űrlapot használó érdeklődőkre, valamint a hostess jelentkezési folyamatban részt vevő felhasználókra terjed ki.`,
            "A weboldalon elérhető szolgáltatási információk tájékoztató jellegűek. A tényleges szolgáltatásnyújtás minden esetben egyedi egyeztetés és külön megállapodás alapján történik."
          ]
        },
        {
          title: "2. A szolgáltatás jellege",
          paragraphs: [
            "A Flare Hostess rendezvény-, promóciós és kiállítási hostess szolgáltatásokat, valamint ehhez kapcsolódó humánerőforrás-közvetítő és szervezési tevékenységet mutat be a weboldalon.",
            "A weboldalon található leírások nem minősülnek automatikus szerződéskötésre irányuló ajánlatnak."
          ]
        },
        {
          title: "3. Kapcsolatfelvétel és ajánlatkérés",
          list: [
            "Az ajánlatkérés vagy kapcsolatfelvétel nem eredményez automatikusan szerződéskötést.",
            "Az adatközlés során a felhasználó köteles valós és pontos adatokat megadni.",
            "Az adatkezelő jogosult a hiányos vagy nyilvánvalóan valótlan megkereséseket figyelmen kívül hagyni."
          ]
        },
        {
          title: "4. Jelentkezés hostess munkára",
          list: [
            "A weboldalon leadott jelentkezés érdeklődésnek, illetve előzetes pályázati szándéknak minősül.",
            "A jelentkezés elküldése nem garantál kiválasztást, szerződéskötést vagy konkrét munkalehetőséget.",
            "A kiválasztási folyamat eredményéről az adatkezelő saját döntése szerint, az elérhető kapacitások és projektek függvényében ad visszajelzést."
          ]
        },
        {
          title: "5. Felelősségkorlátozás",
          paragraphs: [
            "Az üzemeltető törekszik arra, hogy a weboldalon szereplő információk pontosak és naprakészek legyenek, ugyanakkor nem vállal felelősséget a technikai hibákból, átmeneti elérhetetlenségből vagy harmadik fél szolgáltatásainak hibájából eredő károkért.",
            "Az üzemeltető nem felel az olyan külső oldalak tartalmáért, amelyekre a weboldal linket tartalmaz."
          ]
        },
        {
          title: "6. Szerzői jogok",
          paragraphs: [
            "A weboldalon elérhető arculati elemek, képek, szövegek, logók és egyéb tartalmak szerzői jogi vagy egyéb védelem alatt állhatnak. Ezek felhasználása az üzemeltető előzetes írásbeli engedélye nélkül nem megengedett."
          ]
        },
        {
          title: "7. Adatvédelem",
          paragraphs: [
            "A weboldal használatával kapcsolatos adatkezelés szabályait az Adatkezelési tájékoztató és az Adatvédelmi nyilatkozat tartalmazza, amelyek a jelen ÁSZF elválaszthatatlan kiegészítő dokumentumai."
          ]
        },
        {
          title: "8. Irányadó jog és viták rendezése",
          paragraphs: [
            "A jelen ÁSZF-re a magyar jog irányadó. A felek a vitás kérdéseket elsősorban békés úton törekednek rendezni."
          ]
        }
      ]}
      footer={
        <p style={{ margin: 0, color: "var(--text-2)", lineHeight: 1.7 }}>
          Ha a szolgáltatásnyújtás üzletszerű, szerződéses vagy munkajogi szempontból részletesebb szabályozást igényel, külön szerződés vagy részletes vállalási feltételek alkalmazása javasolt.
        </p>
      }
    />
  );
}
