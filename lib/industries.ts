export type Industry = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroDescription: string;
  challenges: string[];
  solutions: string[];
  relatedServices: { title: string; slug: string }[];
  faqs: { question: string; answer: string }[];
};

export const industries: Industry[] = [
  {
    slug: "pharma-konferencia",
    name: "Gyógyszeripari és orvosi kongresszusok",
    metaTitle: "Hostess gyógyszeripari kongresszusra Budapest ,  orvosi konferencia személyzet",
    metaDescription:
      "Hostess szolgáltatás gyógyszeripari kongresszusokra és orvosi konferenciákra Budapesten ,  többnyelvű regisztrációs személyzet, szekció-felügyelet és VIP vendégfogadás.",
    keywords: ["pharma kongresszus hostess", "orvosi konferencia hostess", "gyógyszeripari esemény személyzet", "medical congress hostess Budapest"],
    heroDescription:
      "A gyógyszeripari és orvosi kongresszusok sajátos kihívásokat jelentenek: nemzetközi résztvevők, párhuzamos szekciók, szigorú időbeosztás és kiemelt vendégkezelés. A Flare Hostess csapata tapasztalt ezekben az eseményekben ,  többnyelvű, diszkrét és professzionális személyzetet biztosítunk.",
    challenges: [
      "Többnyelvű regisztráció 500-2000+ résztvevővel",
      "6-8 párhuzamos szekció koordinálása",
      "Orvosi és tudományos szakkifejezések ismerete",
      "VIP előadók és szponzorok kiemelt kezelése",
      "Szigorú időbeosztás és program betartása"
    ],
    solutions: [
      "Angol, német és francia nyelvű hostessek biztosítása",
      "Szekciónként dedikált hostess kijelölése",
      "Előzetes tréning a kongresszus programjáról és terminológiájáról",
      "VIP koordinátor az előadók és szponzorok számára",
      "Tablet alapú regisztrációs rendszer kezelése"
    ],
    relatedServices: [
      { title: "Konferencia Hostess", slug: "konferencia-hostess" },
      { title: "VIP & Protokoll Hostess", slug: "protokoll-vip-hostess" }
    ],
    faqs: [
      { question: "Ismerik a hostessek az orvosi szakkifejezéseket?", answer: "A kongresszus előtt részletes briefinget tartunk, ahol a hostessek megismerik a program struktúráját, a kulcs szakkifejezéseket és a résztvevők profilját." },
      { question: "Hány nyelvű személyzetet tudtok biztosítani?", answer: "Standardként magyar és angol, de igény szerint német, francia és olasz nyelven kommunikáló hostesseket is biztosítunk." }
    ]
  },
  {
    slug: "tech-kiallitas",
    name: "IT és technológiai kiállítások, konferenciák",
    metaTitle: "Hostess IT konferenciára és tech kiállításra Budapest",
    metaDescription:
      "Hostess szolgáltatás IT konferenciákra és technológiai kiállításokra Budapesten ,  stand személyzet, demo asszisztencia, leadgyűjtés és regisztráció tech eseményekre.",
    keywords: ["IT konferencia hostess", "tech kiállítás hostess Budapest", "tech esemény személyzet", "startup hostess", "IT meetup hostess"],
    heroDescription:
      "A tech ipar eseményei gyorsak, informálisabbak és technológia-központúak. A Flare Hostess csapata érti ezt a dinamikát ,  fiatalos, tech-savvy hostesseket biztosítunk, akik otthonosan mozognak app demók, QR-kódos regisztráció és interaktív standok világában.",
    challenges: [
      "Gyors tempójú, informális környezet kezelése",
      "Digitális regisztrációs rendszerek (Eventbrite, Meetup) ismerete",
      "Interaktív stand demók támogatása",
      "Startup pitch események koordinálása",
      "Nemzetközi résztvevők angol nyelvű kiszolgálása"
    ],
    solutions: [
      "Tech-savvy, fiatalos hostessek biztosítása",
      "Digitális eszközök (tablet, QR-kód, NFC) magabiztos kezelése",
      "Interaktív stand asszisztencia és demo támogatás",
      "Angol nyelvű kommunikáció alapértelmezettként",
      "Rugalmas, dinamikus munkavégzés"
    ],
    relatedServices: [
      { title: "Kiállítás & Expó Hostess", slug: "kiallitas-expo-hostess" },
      { title: "Konferencia Hostess", slug: "konferencia-hostess" }
    ],
    faqs: [
      { question: "A hostessek értenek a technikai berendezésekhez?", answer: "Csapatunk tagjai magabiztosan kezelik a tablet, laptop és QR-kód alapú rendszereket. Komplex technikai feladatokhoz technikust biztosítunk." },
      { question: "Tudtok meetup-okra is kisebb csapatot biztosítani?", answer: "Igen, 2-3 fős csapatot is szívesen biztosítunk kisebb tech meetup-okra és startup eseményekre." }
    ]
  },
  {
    slug: "eskuvo",
    name: "Esküvők és privát ünnepségek",
    metaTitle: "Esküvői hostess szolgáltatás Budapest ,  vendégfogadás és koordináció",
    metaDescription:
      "Esküvői hostess szolgáltatás Budapesten ,  elegáns vendégfogadás, ültetés koordináció, ceremónia asszisztencia és felszolgálás az esküvőjén. 2-10 fős csapat.",
    keywords: ["esküvői hostess Budapest", "esküvő hostess", "esküvői személyzet", "esküvő vendégfogadás", "esküvő koordinátor Budapest"],
    heroDescription:
      "Az esküvő az élet egyik legfontosabb napja ,  és a vendégfogadástól a vacsora felszolgálásáig minden pillanat számít. A Flare Hostess elegáns, diszkrét és figyelmes csapatot biztosít, hogy az ifjú pár és a család nyugodtan élvezhesse az ünnepet.",
    challenges: [
      "Személyre szabott, meghitt vendégfogadás",
      "Ültetési rend koordinálása változó vendéglétszámmal",
      "Ceremónia és fogadás közötti átvezetés",
      "Diszkrét, nem tolakodó jelenlét",
      "Hosszú nap (akár 12-14 óra) lefedése"
    ],
    solutions: [
      "Elegáns, az esküvő stílusához illeszkedő megjelenés",
      "Személyre szabott vendégfogadás névvel és ültetési útmutatással",
      "Folyamatos koordináció az esküvőszervezővel",
      "Váltásos rendszer a hosszú naphoz",
      "Ruhatár, ajándékasztal és gyerekfelügyelet támogatás"
    ],
    relatedServices: [
      { title: "Exkluzív Felszolgálás", slug: "exkluziv-felszolgalas" },
      { title: "VIP & Protokoll Hostess", slug: "protokoll-vip-hostess" }
    ],
    faqs: [
      { question: "Mennyivel az esküvő előtt kell foglalni?", answer: "Népszerű időszakban (május-október) legalább 2 hónappal, egyébként 3-4 héttel előre érdemes foglalni." },
      { question: "Milyen öltözetben érkeznek a hostessek?", answer: "Az esküvő stílusához igazodva ,  elegáns fehér, fekete vagy egyedi öltözetben, az ifjú pár kívánságának megfelelően." }
    ]
  },
  {
    slug: "auto-bemutato",
    name: "Autóbemutatók és járműipari események",
    metaTitle: "Hostess autóbemutatóra és autókiállításra Budapest",
    metaDescription:
      "Hostess szolgáltatás autóbemutatókra és járműipari kiállításokra Budapesten ,  modell hostess, stand személyzet és VIP vendégfogadás autószalonokba és autókiállításokra.",
    keywords: ["autó bemutató hostess", "autókiállítás hostess Budapest", "autószalon hostess", "járműipari esemény személyzet"],
    heroDescription:
      "Az autóipar eseményei a vizuális megjelenésre és a prémium élményre épülnek. A Flare Hostess modell-tapasztalatú, elegáns hostesseket biztosít autóbemutatókhoz, szalon megnyitókhoz és járműipari kiállításokhoz ,  ahol a megjelenés és a márkaképviselet egyaránt fontos.",
    challenges: [
      "Prémium márkaélmény biztosítása a standon",
      "Modell-szintű megjelenés elvárása",
      "Járműismeret és termékbemutató kompetencia",
      "VIP ügyfelek személyre szabott kezelése",
      "Több napos kiállítási jelenlét"
    ],
    solutions: [
      "Modell-tapasztalatú, reprezentatív megjelenésű hostessek",
      "Előzetes járműismeret tréning a márka specifikus modelljeivel",
      "VIP vendégfogadás és tesztvezetés koordináció",
      "Elegáns, márka-specifikus formaruha biztosítása",
      "Többnapos váltásos rendszer"
    ],
    relatedServices: [
      { title: "Kiállítás & Expó Hostess", slug: "kiallitas-expo-hostess" },
      { title: "Modell & Fotózás", slug: "modell-fotozas" }
    ],
    faqs: [
      { question: "A hostessek tudnak járművekről beszélni?", answer: "Igen, minden autóbemutató előtt részletes tréninget tartunk a kiállított modellekről, árlehetőségekről és kulcs jellemzőkről." },
      { question: "Tudtok szalon megnyitóra is csapatot biztosítani?", answer: "Igen, autószalon megnyitókra 2-6 fős elegáns hostess csapatot biztosítunk pezsgőfogadással és VIP vendégfogadással." }
    ]
  },
  {
    slug: "fmcg-promociok",
    name: "FMCG promóciók és élelmiszeripari aktivációk",
    metaTitle: "Promóciós hostess FMCG márkáknak Budapest ,  kóstoltatás és aktiváció",
    metaDescription:
      "Promóciós hostess FMCG márkáknak Budapesten ,  kóstoltatás, mintaosztás, plázapromóció és bolt-aktiváció. Energikus csapat élelmiszeripari és FMCG kampányokhoz.",
    keywords: ["FMCG promóció hostess", "kóstoltatás hostess Budapest", "élelmiszeripari promóció", "pláza promóció hostess", "bolt aktiváció személyzet"],
    heroDescription:
      "Az FMCG márkák promóciói gyors tempót, energiát és proaktív vendégmegszólítást igényelnek. A Flare Hostess csapata tapasztalt a kóstoltatásban, mintaosztásban és boltaktiváció lebonyolításában ,  maximalizáljuk a kontaktszámot és az eladást.",
    challenges: [
      "Magas kontaktszám elérése rövid idő alatt",
      "Élelmiszer-higiéniai szabályok betartása kóstoltatásnál",
      "Egységes márkaüzenet közvetítése több helyszínen",
      "Napi riportolás és eredmények mérése",
      "Több helyszín párhuzamos lefedése"
    ],
    solutions: [
      "Energikus, extrovertált promóciós csapat",
      "Élelmiszer-higiéniai képesítéssel rendelkező személyzet",
      "Előzetes márka-tréning és script kidolgozás",
      "Tablet alapú riportolás napi bontásban",
      "Budapest-szerte 6+ helyszín párhuzamos lefedése"
    ],
    relatedServices: [
      { title: "Márkapromóciós Hostess", slug: "markapromocio-hostess" },
      { title: "Egyedi Események", slug: "egyedi-esemenyek" }
    ],
    faqs: [
      { question: "Rendelkeznek élelmiszer-higiéniai képesítéssel?", answer: "Igen, kóstoltatásos promóciókra csak élelmiszer-higiéniai képesítéssel rendelkező hostesseket delegálunk." },
      { question: "Hány helyszínt tudtok párhuzamosan lefedni?", answer: "Budapest-szerte akár 6-8 helyszínen tudunk párhuzamosan promóciós csapatot biztosítani." }
    ]
  }
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return industries.map((i) => i.slug);
}
