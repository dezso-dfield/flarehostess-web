export type District = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  description: string;
  areas: string[];
  popularVenues: string[];
};

export const districts: District[] = [
  {
    slug: "budapest-belvaros",
    name: "Budapest Belváros (V., VI., VII. kerület)",
    metaTitle: "Hostess szolgáltatás Budapest Belváros ,  V., VI., VII. kerület",
    metaDescription:
      "Hostess szolgáltatás Budapest belvárosában ,  rendezvény hostess, VIP fogadás és céges esemény személyzet az V., VI. és VII. kerületben. Szent István tér 5. központi irodánk.",
    keywords: ["hostess Budapest belváros", "hostess V. kerület", "hostess VI. kerület", "hostess VII. kerület", "belváros rendezvény személyzet"],
    description:
      "Budapest belvárosában, az Anker köz 1. szám alatt található központi irodánk a VI. kerületben. Az V., VI. és VII. kerület a város rendezvényeinek központja ,  itt találhatók a legfontosabb konferencia helyszínek, szállodák és rendezvénytermek. Csapatunk percek alatt elérhető bármely belvárosi helyszínre.",
    areas: ["Lipótváros", "Terézváros", "Erzsébetváros", "Belváros", "Andrássy út környéke", "Váci utca és környéke"],
    popularVenues: ["Vigadó", "Sofitel Budapest", "Kempinski Hotel", "Bálna Budapest", "Akvárium Klub", "Budapest Music Center"]
  },
  {
    slug: "budapest-buda",
    name: "Budapest Buda (I., II., XI., XII. kerület)",
    metaTitle: "Hostess szolgáltatás Budapest Buda ,  I., II., XI., XII. kerület",
    metaDescription:
      "Hostess szolgáltatás Budapest budai oldalán ,  rendezvény személyzet a Várnegyedben, Millenárisban, MOM Parknál és a Gellért-hegy környékén.",
    keywords: ["hostess Buda", "hostess I. kerület", "hostess II. kerület", "hostess XI. kerület", "budai rendezvény hostess"],
    description:
      "Budapest budai oldala különleges atmoszférájú rendezvényhelyszíneket kínál ,  a Várnegyedtől a Millenáris Parkon át a Gellért Hotel elegáns terméig. A Flare Hostess csapata rendszeresen dolgozik budai helyszíneken, és kiválóan ismeri a terület logisztikai sajátosságait.",
    areas: ["Várnegyed", "Víziváros", "Rózsadomb", "Gellért-hegy", "Kelenföld", "Hegyvidék"],
    popularVenues: ["Millenáris Park és Teátrum", "MOM Kulturális Központ", "Hilton Budapest", "Gellért Hotel", "Várkert Bazár", "A38 Hajó"]
  },
  {
    slug: "pest-megye",
    name: "Pest megye és agglomeráció",
    metaTitle: "Hostess szolgáltatás Pest megye ,  agglomeráció, Budaörs, Gödöllő, Érd",
    metaDescription:
      "Hostess szolgáltatás Pest megyében és a budapesti agglomerációban ,  rendezvény személyzet Budaörsön, Gödöllőn, Érden, Dunakeszin és az egész Pest megyében.",
    keywords: ["hostess Pest megye", "hostess agglomeráció", "hostess Budaörs", "hostess Gödöllő", "vidéki hostess szolgáltatás"],
    description:
      "Budapest agglomerációja és Pest megye egyre több rendezvénynek ad otthont ,  ipari parkok konferenciái, gödöllői kastélyesemények, budaörsi kiállítások. A Flare Hostess csapata rugalmasan kiszáll a budapesti agglomeráció bármely pontjára.",
    areas: ["Budaörs", "Érd", "Gödöllő", "Dunakeszi", "Szentendre", "Vác", "Szigetszentmiklós", "Vecsés"],
    popularVenues: ["Gödöllői Királyi Kastély", "Budaörs Városi Sportcsarnok", "Aquaworld Resort", "Hungaroring", "Szentendrei Skanzen", "Érd Parkváros Rendezvényközpont"]
  }
];

export function getDistrictBySlug(slug: string): District | undefined {
  return districts.find((d) => d.slug === slug);
}

export function getAllDistrictSlugs(): string[] {
  return districts.map((d) => d.slug);
}
