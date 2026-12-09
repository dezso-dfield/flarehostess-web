export type ServicePage = {
  slug: string;
  icon: string;
  title: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroDescription: string;
  details: string[];
  idealFor: string[];
  faqs: { question: string; answer: string }[];
};

export const services: ServicePage[] = [
  {
    slug: "protokoll-vip-hostess",
    icon: "✧",
    title: "Protokoll & VIP Hostess",
    tagline: "A legmagasabb szintű vendégfogadás.",
    metaTitle: "VIP hostess és protokoll hostess szolgáltatás Budapest",
    metaDescription:
      "VIP hostess és protokoll hostess szolgáltatás Budapesten ,  kiemelt vendégfogadás, regisztráció, VIP kíséret diplomaták, üzleti vezetők és céges események számára. Kérjen ajánlatot!",
    keywords: [
      "VIP hostess",
      "protokoll hostess",
      "VIP hostess Budapest",
      "vendégfogadás",
      "regisztrációs hostess",
      "diplomáciai rendezvény hostess",
      "céges fogadás hostess"
    ],
    heroDescription:
      "Kiemelt vendégfogadás, regisztráció és VIP kíséret a legmagasabb protokolláris elvárásoknak megfelelően. Diplomaták, üzleti vezetők és nemzetközi delegációk számára biztosítunk elegáns, többnyelvű hostess csapatot.",
    details: [
      "Személyre szabott vendégfogadás és regisztrációs folyamat",
      "VIP kíséret és helyszíni navigáció",
      "Többnyelvű kommunikáció (magyar, angol, német)",
      "Elegáns megjelenés az esemény arculatához igazítva",
      "Diszkrét és figyelmes vendégkezelés",
      "Dedikált koordinátor a helyszínen"
    ],
    idealFor: [
      "Diplomáciai fogadások és állami események",
      "Céges gálák és díjátadók",
      "Exkluzív üzleti vacsorák",
      "Nagyköveti rendezvények",
      "Prémium márkaesemények"
    ],
    faqs: [
      {
        question: "Milyen nyelveken beszélnek a VIP hostessek?",
        answer:
          "Csapatunk magabiztosan kommunikál magyarul, angolul és németül. Igény esetén olasz és francia nyelvű kollégákat is tudunk biztosítani."
      },
      {
        question: "Milyen öltözékben érkeznek a VIP hostessek?",
        answer:
          "Alapértelmezetten elegáns fekete üzleti öltözetben dolgozunk, de kérésre az Ön arculatához illeszkedő formaruhát is biztosítunk."
      },
      {
        question: "Hány nappal előtte kell foglalni VIP hostesst?",
        answer:
          "Ideális esetben legalább 7-10 munkanappal a rendezvény előtt, de sürgős esetben 48 órán belül is tudunk megoldást kínálni."
      }
    ]
  },
  {
    slug: "kiallitas-expo-hostess",
    icon: "□",
    title: "Kiállítás & Expó Hostess",
    tagline: "Professzionális stand jelenlét, nemzetközi szinten.",
    metaTitle: "Kiállítás hostess és expó hostess Budapest ,  stand személyzet",
    metaDescription:
      "Kiállítás és expó hostess szolgáltatás Budapesten ,  többnyelvű stand asszisztencia, leadgyűjtés, látogatófogadás Hungexpón, BOK csarnokban és minden kiállítási helyszínen.",
    keywords: [
      "kiállítás hostess",
      "expó hostess Budapest",
      "stand hostess",
      "Hungexpo hostess",
      "kiállítási személyzet",
      "stand asszisztens",
      "trade show hostess Budapest"
    ],
    heroDescription:
      "Többnyelvű stand asszisztencia, proaktív leadgyűjtés és professzionális információszolgáltatás hazai és nemzetközi kiállításokon. Tapasztalt csapatunk segít maximalizálni a stand forgalmát és a látogatói élményt.",
    details: [
      "Stand asszisztencia és látogatófogadás",
      "Proaktív leadgyűjtés és kapcsolatépítés",
      "Termékbemutatás és információszolgáltatás",
      "Többnyelvű kommunikáció nemzetközi kiállítókon",
      "Szóróanyag és mintaosztás",
      "Napi összefoglaló és visszajelzés a kiállítónak"
    ],
    idealFor: [
      "Hungexpo kiállítások és vásárok",
      "Nemzetközi trade show-k",
      "Technológiai és ipari szakkiállítások",
      "Autó- és gépjárműkiállítások",
      "Egészségügyi és gyógyszeripari kongresszusok"
    ],
    faqs: [
      {
        question: "Tudnak többnapos kiállításra is csapatot biztosítani?",
        answer:
          "Igen, rutinosan szervezünk 2-5 napos kiállításokra csapatot, szükség esetén váltásban, hogy a csapat mindig friss és energikus legyen."
      },
      {
        question: "A hostessek kapnak előzetes tréninget a termékről?",
        answer:
          "Igen, minden kiállítás előtt egyeztetünk a kiállítóval, és a hostessek előzetes briefinget kapnak a termékekről, márkaüzenetről és a stand működéséről."
      },
      {
        question: "Milyen kiállítási helyszíneken dolgoztok?",
        answer:
          "Elsősorban a Hungexpo, BOK csarnok, Millenáris és budapesti szállodai konferenciaközpontok, de bármely helyszínen vállalunk munkát."
      }
    ]
  },
  {
    slug: "markapromocio-hostess",
    icon: "△",
    title: "Márkapromóciós Hostess",
    tagline: "Hiteles márkaképviselet, aktív értékesítés-ösztönzés.",
    metaTitle: "Promóciós hostess szolgáltatás Budapest ,  márkapromóció és aktiváció",
    metaDescription:
      "Promóciós hostess Budapesten ,  kóstoltatás, szórólaposztás, márkaaktivációk és termékbemutatók. Energikus, megbízható promóciós csapat plázákba, bevásárlóközpontokba és utcai akciókhoz.",
    keywords: [
      "promóciós hostess",
      "promóciós hostess Budapest",
      "márkaaktivácó hostess",
      "kóstoltatós hostess",
      "szórólaposztás",
      "termékbemutató hostess",
      "pláza promóció Budapest"
    ],
    heroDescription:
      "Hiteles márkaképviselet, kóstoltatás, szórólaposztás és energikus eladásösztönző aktivációk. Promóciós csapatunk életre kelti a márkáját bevásárlóközpontokban, fesztiválokon és utcai akciókban.",
    details: [
      "Kóstoltatás és termékismertetés",
      "Szóróanyag és kuponosztás",
      "Érdeklődők megszólítása és adatgyűjtés",
      "Márkaüzenet hiteles közvetítése",
      "Pláza és bevásárlóközponti promóciók",
      "Utcai és fesztivál aktivációk"
    ],
    idealFor: [
      "FMCG márkák és élelmiszergyártók",
      "Kozmetikai és szépségipari cégek",
      "Telekommunikációs szolgáltatók",
      "Új termékek piaci bevezetése",
      "Szezonális kampányok és akciók"
    ],
    faqs: [
      {
        question: "Hány fős promóciós csapatot tudtok biztosítani?",
        answer:
          "Egy alkalomra 2-20 fős csapatot tudunk biztosítani, és több helyszínen párhuzamosan is tudunk dolgozni Budapest-szerte."
      },
      {
        question: "Biztosítotok promóciós ruházatot?",
        answer:
          "Igen, az ügyfél arculatához illeszkedő pólókat, sapkákat és kiegészítőket is biztosítunk, vagy az ügyfél saját anyagait használjuk."
      },
      {
        question: "Mennyi az órabér promóciós munkákra?",
        answer:
          "Az órabér a projekt jellegétől és időtartamától függ. Kérjen egyedi ajánlatot az aktuális árakért!"
      }
    ]
  },
  {
    slug: "konferencia-hostess",
    icon: "○",
    title: "Konferencia Hostess",
    tagline: "Zökkenőmentes lebonyolítás, profi háttérszemélyzet.",
    metaTitle: "Konferencia hostess Budapest ,  regisztráció és személyzet rendezvényekre",
    metaDescription:
      "Konferencia hostess Budapesten ,  regisztrációs személyzet, teremfelügyelet, ruhatár kezelés és vendégnavigáció. Professzionális személyzet 50-5000 fős konferenciákhoz.",
    keywords: [
      "konferencia hostess",
      "konferencia hostess Budapest",
      "regisztrációs hostess",
      "rendezvény személyzet",
      "konferencia személyzet bérlés",
      "teremfelügyelet",
      "üzleti fórum hostess"
    ],
    heroDescription:
      "Zökkenőmentes helyszíni koordináció, regisztráció, ruhatár kezelés, teremfelügyelet és útbaigazítás nagy létszámú konferenciákon és üzleti eseményeken. Biztosítjuk a hátteret, hogy az előadókra és a tartalomra fókuszálhasson.",
    details: [
      "Vendégregisztráció és beléptetés",
      "Teremfelügyelet és ültetés koordináció",
      "Ruhatár és csomagmegőrző kezelés",
      "Vendégnavigáció és útbaigazítás",
      "Kávészünet és catering koordináció",
      "Technikai háttértámogatás az előadóknak"
    ],
    idealFor: [
      "Szakmai konferenciák és szemináriumok",
      "Üzleti fórumok és kerekasztal-beszélgetések",
      "Céges évzáró és találkozó események",
      "Orvosi és tudományos kongresszusok",
      "IT és technológiai meetup-ok"
    ],
    faqs: [
      {
        question: "Mekkora konferenciákra tudtok csapatot biztosítani?",
        answer:
          "50 fős szemináriumtól 5000 fős nagyszabású konferenciáig bármilyen méretű eseményre tudunk felkészült csapatot biztosítani."
      },
      {
        question: "A hostessek kezelik a technikai berendezéseket is?",
        answer:
          "Alap AV-feladatokat (mikrofon átadás, prezentáció váltás) ellátnak, de komplex technikai feladatokhoz technikus biztosítását javasoljuk."
      },
      {
        question: "Hogyan történik a regisztrációs folyamat kezelése?",
        answer:
          "A rendezvény előtt egyeztetjük a résztvevők listáját és a regisztrációs rendszert. Csapatunk tapasztalt a legtöbb online regisztrációs platform használatában."
      }
    ]
  },
  {
    slug: "modell-fotozas",
    icon: "♢",
    title: "Modell & Fotózás",
    tagline: "Vizuális kampányok arcai, profi tapasztalattal.",
    metaTitle: "Modell és fotózás hostess Budapest ,  kampány, katalógus, reklámfilm",
    metaDescription:
      "Modell és fotózás hostess szolgáltatás Budapesten ,  katalógus fotózás, reklámfilm, lookbook és vizuális kampányok. Professzionális modelltapasztalattal rendelkező hostessek.",
    keywords: [
      "modell hostess Budapest",
      "fotózás modell",
      "kampány modell Budapest",
      "reklámfilm modell",
      "katalógus fotózás modell",
      "lookbook modell",
      "hostess modell ügynökség"
    ],
    heroDescription:
      "Katalógus fotózások, reklámfilmek és vizuális kampányok arcai, professzionális modelltapasztalattal. Csapatunkból a legjobban illő arcokat választjuk ki a márka vizuális igényeihez.",
    details: [
      "Katalógus és lookbook fotózások",
      "Reklámfilm és videó produkció",
      "Social media kampány fotózás",
      "Divatbemutató és runway munka",
      "Termékfotózás modellel",
      "Arculati és branding fotózás"
    ],
    idealFor: [
      "Divat- és szépségipari márkák",
      "E-commerce webshopok",
      "Reklámügynökségek és kreatív stúdiók",
      "Social media kampányok",
      "Éttermek és lifestyle márkák"
    ],
    faqs: [
      {
        question: "Hogyan történik a modell kiválasztás?",
        answer:
          "A brief alapján előválogatott portfoliókat küldünk, amiből az ügyfél kiválaszthatja a projekthez legjobban illő arcokat."
      },
      {
        question: "Van tapasztalatuk reklámfilmes munkában?",
        answer:
          "Igen, csapatunk tagjai rendszeresen dolgoznak reklámfilmekben, social media videókban és promóciós klipekben."
      },
      {
        question: "Kell-e saját sminkest és stylistot biztosítanom?",
        answer:
          "Hostesseink profi megjelenéssel érkeznek, de professzionális fotózáshoz és reklámfilmhez javasoljuk saját sminkes és stylist biztosítását."
      }
    ]
  },
  {
    slug: "exkluziv-felszolgalas",
    icon: "◈",
    title: "Exkluzív Felszolgálás",
    tagline: "Elegáns kiszolgálás, prémium szinten.",
    metaTitle: "Exkluzív felszolgálás Budapest ,  prémium felszolgáló személyzet rendezvényekre",
    metaDescription:
      "Exkluzív felszolgáló személyzet Budapesten ,  prémium felszolgálás gálákra, céges vacsorákra, esküvőkre és különleges eseményekre. Elegáns megjelenés, kifinomult vendégkezelés.",
    keywords: [
      "felszolgáló személyzet Budapest",
      "exkluzív felszolgálás",
      "prémium felszolgáló bérlés",
      "gála felszolgálás",
      "céges vacsora személyzet",
      "esküvő felszolgáló",
      "rendezvény felszolgáló Budapest"
    ],
    heroDescription:
      "Prémium felszolgálás különleges eseményeken, elegáns megjelenéssel, kifinomult vendégkezeléssel és a rendezvény színvonalához méltó professzionális jelenléttel. A háttérből gondoskodunk, hogy a vendégek tökéletes kiszolgálást kapjanak.",
    details: [
      "Pezsgő és koktél fogadás kiszolgálás",
      "Ültetett vacsora felszolgálás",
      "Büfé és állófogadás kezelés",
      "Bor- és italszervírozás",
      "Diszkrét és figyelmes vendégkezelés",
      "Profi megjelenés fekete-fehér vagy egyedi öltözetben"
    ],
    idealFor: [
      "Gálák és díjátadó ceremóniák",
      "Exkluzív céges vacsorák",
      "Esküvők és eljegyzések",
      "Borkóstolók és gasztro események",
      "Privát partigk és szalonestek"
    ],
    faqs: [
      {
        question: "Rendelkeznek élelmiszer-higiéniai bizonyítvánnyal?",
        answer:
          "Igen, felszolgáló csapatunk tagjai rendelkeznek a szükséges egészségügyi és élelmiszer-higiéniai képesítésekkel."
      },
      {
        question: "Mekkora létszámú felszolgáló csapatot tudtok biztosítani?",
        answer:
          "2 fős intim vacsorától 30+ fős nagyszabású gálákig rugalmasan biztosítunk felszolgáló személyzetet."
      },
      {
        question: "Milyen öltözetben érkeznek a felszolgálók?",
        answer:
          "Alapértelmezetten elegáns fekete-fehér felszolgáló öltözetben, de az esemény arculatához igazodó egyedi ruházatot is biztosítunk."
      }
    ]
  },
  {
    slug: "egyedi-esemenyek",
    icon: "＋",
    title: "Egyedi Események",
    tagline: "Rugalmasan alkalmazkodunk minden projekthez.",
    metaTitle: "Egyedi rendezvény hostess Budapest ,  személyzet bármilyen eseményre",
    metaDescription:
      "Egyedi rendezvény hostess szolgáltatás Budapesten ,  személyre szabott megoldás bármilyen eseményhez. Filmforgatás, sportesemény, autóbemutatás, nyílt nap és minden speciális projekt.",
    keywords: [
      "rendezvény hostess Budapest",
      "egyedi esemény személyzet",
      "hostess bérlés Budapest",
      "filmforgatás hostess",
      "sportesemény hostess",
      "autóbemutatás hostess",
      "nyílt nap személyzet"
    ],
    heroDescription:
      "Rugalmasan alkalmazkodunk minden projekthez. Legyen szó filmforgatásról, sporteseményről, autóbemutatásról vagy bármilyen egyedi rendezvényről ,  biztosítjuk a reprezentatív, megbízható személyzetet.",
    details: [
      "Személyre szabott csapatösszeállítás",
      "Rugalmas létszám és időbeosztás",
      "Speciális feladatok vállalása",
      "Helyszíni koordinátor biztosítása",
      "Többnapos és turnés projektek",
      "Vidéki kiszállás egyedi megállapodással"
    ],
    idealFor: [
      "Film- és reklámforgatások",
      "Sportesemények és futóversenyek",
      "Autóbemutatók és szalonok",
      "Nyílt napok és toborzó események",
      "Fesztiválok és koncertek",
      "Építészeti és ingatlan bemutatók"
    ],
    faqs: [
      {
        question: "Vállaltok vidéki eseményeket is?",
        answer:
          "Igen, egyedi megállapodás alapján az ország bármely pontján tudunk csapatot biztosítani. A Budapesttől távoli helyszínekre utazási költség felmerülhet."
      },
      {
        question: "Mennyi az átfutási idő egyedi projektekre?",
        answer:
          "Az ideális átfutási idő 7-14 munkanap, de sürgős esetben 48 órán belül is tudunk megoldást kínálni a szabad kapacitástól függően."
      },
      {
        question: "Hogyan számolódik az ár egyedi eseményeknél?",
        answer:
          "Egyedi árajánlatot készítünk a projekt jellegének, időtartamának és létszámigényének megfelelően. Kérjen ajánlatot a pontos árazásért!"
      }
    ]
  }
];

export function getServiceBySlug(slug: string): ServicePage | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
