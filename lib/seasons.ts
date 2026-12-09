export type Season = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  hero: string;
  description: string;
  eventTypes: string[];
  peakMonths: string[];
  tips: { title: string; text: string }[];
  relatedServices: { title: string; slug: string }[];
  relatedBlogTags: string[];
  faqs: { question: string; answer: string }[];
};

export const seasons: Season[] = [
  {
    slug: "oszi-konferencia-szezon",
    name: "Őszi konferencia szezon",
    metaTitle: "Őszi konferencia hostess szolgáltatás Budapest ,  szeptember-november",
    metaDescription:
      "Őszi konferencia szezon Budapesten: tapasztalt hostess csapat szeptember-novemberi konferenciákhoz, kiállításokhoz és kongresszusokhoz. 24 órán belüli ajánlat.",
    keywords: ["őszi konferencia hostess", "szeptember konferencia Budapest", "októberi kongresszus hostess", "novemberi kiállítás hostess"],
    eyebrow: "SZEPTEMBER - NOVEMBER",
    hero: "Az őszi konferencia szezon Magyarország legforgalmasabb üzleti rendezvény időszaka.",
    description:
      "Szeptembertől novemberig zajlik a legtöbb szakmai konferencia, orvosi kongresszus, IT fórum és ipari kiállítás Budapesten. A Flare Hostess csapata az őszi szezonra külön készül ,  kapacitás bővítés, többnyelvű csapatok és előrefoglalási kedvezmények.",
    eventTypes: [
      "Nemzetközi szakmai konferenciák",
      "Orvosi és gyógyszeripari kongresszusok",
      "IT és tech fórumok",
      "Hungexpo kiállítások",
      "Üzleti évértékelő rendezvények"
    ],
    peakMonths: ["Szeptember", "Október", "November"],
    tips: [
      {
        title: "Foglalj legalább 6 héttel előre",
        text: "Szeptember-november között a hostess ügynökségek kapacitása gyorsan betelik. A legjobb időpontokhoz (hétközepi napok, nagy helyszínek) 6-8 héttel előre érdemes foglalni."
      },
      {
        title: "Többnyelvű csapat kötelező",
        text: "Az őszi kongresszusok 60-70%-ban nemzetközi résztvevőkkel futnak. Magyar, angol és német nyelvű hostessek biztosítása alapelvárás."
      },
      {
        title: "Párhuzamos szekciók koordinációja",
        text: "Tipikus őszi konferencia 4-6 párhuzamos szekcióval fut. Szekciónként dedikált hostesst delegáljunk, plusz 1 helyszíni koordinátort."
      },
      {
        title: "Időjárásra felkészült logisztika",
        text: "Őszi eső és szél miatt a vendégfogadásnál esernyő-tartó, ruhatár és csomagmegőrző kiemelten fontos."
      }
    ],
    relatedServices: [
      { title: "Konferencia Hostess", slug: "konferencia-hostess" },
      { title: "Kiállítás & Expó Hostess", slug: "kiallitas-expo-hostess" },
      { title: "VIP & Protokoll Hostess", slug: "protokoll-vip-hostess" }
    ],
    relatedBlogTags: ["konferencia", "regisztracio", "kiallitas"],
    faqs: [
      {
        question: "Mikor kezdődik az őszi konferencia szezon Budapesten?",
        answer: "Hivatalosan szeptember első hetével. A legintenzívebb időszak szeptember közepétől október végéig tart, majd novemberben folytatódik a Hungexpo és a nagy konferenciaközpontok programja."
      },
      {
        question: "Van-e kedvezmény előrefoglalás esetén?",
        answer: "Igen, 6+ héttel előre foglalt projektek esetén 5-10% kedvezményt tudunk biztosítani, különösen hosszabb (3-5 napos) kongresszusokra."
      }
    ]
  },
  {
    slug: "karacsonyi-ceges-rendezveny",
    name: "Karácsonyi céges rendezvények",
    metaTitle: "Karácsonyi céges rendezvény hostess ,  december Budapest",
    metaDescription:
      "Karácsonyi céges rendezvény hostess szolgáltatás Budapesten decemberben: év végi gálák, céges vacsorák, karácsonyi partik. Elegáns és ünnepi megjelenés.",
    keywords: ["karácsonyi céges rendezvény hostess", "december céges gála", "év végi céges vacsora hostess", "karácsonyi parti hostess Budapest"],
    eyebrow: "DECEMBER",
    hero: "A karácsonyi szezon a legünnepélyesebb céges rendezvények időszaka.",
    description:
      "December Budapest számára az év végi gálák, karácsonyi céges vacsorák, díjátadók és új évet váró rendezvények hónapja. A Flare Hostess csapata ünnepi, elegáns megjelenéssel érkezik ,  kiemelten figyelve a díszlet, a dress code és az atmoszféra összhangjára.",
    eventTypes: [
      "Év végi céges gálák",
      "Karácsonyi vacsorák és partik",
      "Díjátadó ceremóniák",
      "Kollégák köszöntése rendezvényei",
      "Új évet váró exkluzív események"
    ],
    peakMonths: ["November vége", "December"],
    tips: [
      {
        title: "Foglalj már novemberben",
        text: "A decemberi szombati és csütörtöki estéket már október végére lefoglalják a népszerű hostess ügynökségek. November első hetéig érdemes véglegesíteni."
      },
      {
        title: "Ünnepi dress code",
        text: "Karácsonyi eseményekre elegáns estélyi vagy üzleti öltözet, de kérésre ünnepi kiegészítőkkel (piros-arany, fehér-ezüst) is dolgozunk."
      },
      {
        title: "Hosszú esték, váltásos rendszer",
        text: "A céges karácsonyi vacsorák gyakran 6-10 órásak. Nagyobb csapatoknál (8+ hostess) javasolt a váltásos rendszer, hogy a csapat végig energikus maradjon."
      },
      {
        title: "Ruhatár kiemelten fontos",
        text: "Télen a kabátok, sálak, ajándékok kezelése jelentős logisztikai kihívás. Dedikált ruhatár hostess minden 80+ fős rendezvényhez."
      }
    ],
    relatedServices: [
      { title: "VIP & Protokoll Hostess", slug: "protokoll-vip-hostess" },
      { title: "Exkluzív Felszolgálás", slug: "exkluziv-felszolgalas" },
      { title: "Konferencia Hostess", slug: "konferencia-hostess" }
    ],
    relatedBlogTags: ["vip", "checklist", "etikett"],
    faqs: [
      {
        question: "Decemberben van-e még szabad kapacitás?",
        answer: "November első hetéig szinte bármilyen időpontra tudunk csapatot biztosítani. November végétől a hétvégéken és a péntek estéken kezdődik a kapacitás szűkülése."
      },
      {
        question: "Biztosítotok ünnepi öltözetet is?",
        answer: "Igen, kérésre ünnepi árnyalatú kiegészítőket (piros-arany, fehér-ezüst sál, bross) biztosítunk az elegáns alapöltözet mellé."
      }
    ]
  },
  {
    slug: "nyari-fesztival-szezon",
    name: "Nyári fesztivál és szabadtéri szezon",
    metaTitle: "Nyári fesztivál hostess Budapest ,  június-augusztus szabadtéri rendezvények",
    metaDescription:
      "Nyári fesztivál és szabadtéri rendezvény hostess szolgáltatás Budapesten június-augusztus között. Energikus csapat fesztiválokra, kerti partikra és utcai promóciókra.",
    keywords: ["nyári fesztivál hostess", "szabadtéri rendezvény hostess", "kerti parti hostess Budapest", "promóciós hostess nyáron"],
    eyebrow: "JÚNIUS - AUGUSZTUS",
    hero: "A nyári szezon a fesztiválok, kerti partik és szabadtéri promóciók ideje.",
    description:
      "Júniustól augusztusig zajlanak Budapest legnagyobb fesztiváljai (Sziget, VOLT külső), kerti partik, szabadtéri promóciók és utcai márkaaktiváció kampányok. A Flare Hostess csapata a nyárra könnyű, légáteresztő öltözékkel, bővített kapacitással és szabadtéri tapasztalattal készül.",
    eventTypes: [
      "Fesztiválok és szabadtéri koncertek",
      "Kerti partik és outdoor céges rendezvények",
      "Utcai márkaaktiváció",
      "Strand- és pláza promóciók",
      "Nyári sport- és family események"
    ],
    peakMonths: ["Június", "Július", "Augusztus"],
    tips: [
      {
        title: "Könnyű, légáteresztő öltözék",
        text: "30+ fokos kánikulában a fekete üzleti öltöny nem praktikus. Rövid ujjú márkapóló, szabadtéri cipő és napvédő kiegészítők a megoldás."
      },
      {
        title: "Rövidebb, 3-4 órás műszakok",
        text: "Hőségben a hostess csapatot gyakori váltással tartjuk energikus szinten. Árnyékos pihenőhely és elegendő víz kötelező."
      },
      {
        title: "Időjárás B-terv",
        text: "Nyári vihar bármikor érkezhet. Minden szabadtéri projekthez legyen fedett alternatíva vagy sátor, és a csapat tudja, hova vonul vissza."
      },
      {
        title: "SPF és napvédelem",
        text: "Hostesseink profi megjelenése a napon is tartós ,  mi biztosítjuk az SPF alapot és a napvédő kiegészítőket."
      }
    ],
    relatedServices: [
      { title: "Márkapromóciós Hostess", slug: "markapromocio-hostess" },
      { title: "Egyedi Események", slug: "egyedi-esemenyek" },
      { title: "Kiállítás & Expó Hostess", slug: "kiallitas-expo-hostess" }
    ],
    relatedBlogTags: ["szabadteri", "promocio", "budapest"],
    faqs: [
      {
        question: "Tudtok fesztiválra is csapatot biztosítani?",
        answer: "Igen, többnapos fesztiválokra (3-5 nap) váltásos rendszerben 4-12 fős csapatot biztosítunk. Szállást és étkezést az ügyfél szervezi, mi az érkezést és a munkamenetet."
      },
      {
        question: "Hőségben is működik a szolgáltatás?",
        answer: "Igen. 30+ fokban a csapat rövidebb műszakokban dolgozik, árnyékos pihenőhely és víz biztosításával. Ez mind szerepel az ajánlatunkban."
      }
    ]
  },
  {
    slug: "tavaszi-kiallitas-szezon",
    name: "Tavaszi kiállítás és promóciós szezon",
    metaTitle: "Tavaszi kiállítás hostess Budapest ,  március-május expók és promóciók",
    metaDescription:
      "Tavaszi kiállítás és promóciós hostess szolgáltatás Budapesten március-május között. Hungexpo vásárok, autókiállítások, esküvői kiállítások, tavaszi márkaaktivációk.",
    keywords: ["tavaszi kiállítás hostess", "márciusi Hungexpo hostess", "májusi promóció Budapest", "tavaszi vásár hostess"],
    eyebrow: "MÁRCIUS - MÁJUS",
    hero: "A tavaszi szezon a kiállítások és márkaaktivációk legforgalmasabb időszaka.",
    description:
      "Márciustól májusig zajlanak Budapest legnagyobb fogyasztói vásárai, autókiállításai, esküvői expók és tavaszi promóciós kampányok. A Hungexpo ebben az időszakban szinte hetente új kiállítást rendez ,  a Flare Hostess csapata rugalmasan reagál a keresletre.",
    eventTypes: [
      "Hungexpo fogyasztói és szakkiállítások",
      "Autó- és motorkiállítások",
      "Esküvői és otthon expók",
      "Tavaszi FMCG márkaaktiváció",
      "Turisztikai és ingatlan vásárok"
    ],
    peakMonths: ["Március", "Április", "Május"],
    tips: [
      {
        title: "Foglalj legalább 4 héttel előre",
        text: "A Hungexpo kiállítási hostesseket 4-6 héttel előre érdemes foglalni. Tavaszi csúcsidőben (április közepe) még hamarabb."
      },
      {
        title: "Többnapos váltásos csapat",
        text: "A tavaszi kiállítások jellemzően 3-5 naposak. Váltásos rendszerrel tartjuk friss és energikus szinten a csapatot."
      },
      {
        title: "Lead-gyűjtés kulcs",
        text: "A tavaszi vásárokon a B2B érdeklődő-szerzés a cél. Tablet alapú lead-gyűjtés + 24 órán belüli utánkövetés 3-5x növeli a konverziót."
      },
      {
        title: "Márka-specifikus öltözet",
        text: "Tavaszi promóciós kampányokhoz világos, frissebb tónusú márkaöltözet ,  pasztell, fehér, barack ,  jól működik."
      }
    ],
    relatedServices: [
      { title: "Kiállítás & Expó Hostess", slug: "kiallitas-expo-hostess" },
      { title: "Márkapromóciós Hostess", slug: "markapromocio-hostess" },
      { title: "Modell & Fotózás", slug: "modell-fotozas" }
    ],
    relatedBlogTags: ["kiallitas", "promocio", "helyszinek"],
    faqs: [
      {
        question: "Tavasszal van-e szabad kapacitás a Hungexpóra?",
        answer: "Március elején még bőven, de április közepére a hétközi és hétvégi kiállítások szinte betelnek. A legjobb, ha február végére foglalod le a csapatot."
      },
      {
        question: "Esküvői expóra is tudtok dedikált csapatot?",
        answer: "Igen, esküvői expókra kifejezetten elegáns, esküvő-stílusú öltözetű csapatot biztosítunk, akik otthonosan mozognak a témában."
      }
    ]
  }
];

export function getSeasonBySlug(slug: string): Season | undefined {
  return seasons.find((s) => s.slug === slug);
}

export function getAllSeasonSlugs(): string[] {
  return seasons.map((s) => s.slug);
}
