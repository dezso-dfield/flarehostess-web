export type Venue = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  description: string;
  address: string;
  features: string[];
  eventTypes: string[];
  faqs: { question: string; answer: string }[];
};

export const venues: Venue[] = [
  {
    slug: "hungexpo",
    name: "Hungexpo Budapest",
    metaTitle: "Hostess szolgáltatás Hungexpo kiállításokra ,  stand hostess és személyzet",
    metaDescription:
      "Hostess szolgáltatás a Hungexpo kiállításaira és vásáraira ,  stand hostess, leadgyűjtés, regisztráció és többnyelvű asszisztencia. Tapasztalt csapat a legnagyobb budapesti kiállítási helyszínen.",
    keywords: [
      "Hungexpo hostess",
      "hostess Hungexpo kiállítás",
      "stand hostess Hungexpo",
      "kiállítás személyzet Hungexpo",
      "Hungexpo vásár hostess",
      "Budapest kiállítás hostess"
    ],
    description:
      "A Hungexpo Budapest legnagyobb és leglátogatottabb kiállítási központja. Évente több tucat szakkiállítás, vásár és expo zajlik itt, ahol a professzionális stand jelenlét kulcsfontosságú a sikerhez. A Flare Hostess csapata rendszeres résztvevője a Hungexpo rendezvényeinek ,  tapasztalt, többnyelvű hostesseink segítenek maximalizálni a stand forgalmát és a látogatói élményt.",
    address: "1101 Budapest, Albertirsai út 10.",
    features: [
      "Többnyelvű stand asszisztencia (magyar, angol, német)",
      "Proaktív leadgyűjtés tablet alapú rendszerrel",
      "Termékbemutató és információszolgáltatás",
      "Regisztráció és beléptetés kezelése",
      "Szóróanyag és mintaosztás",
      "Többnapos kiállításokra váltásos csapat biztosítása"
    ],
    eventTypes: [
      "Szakkiállítások és ipari expók",
      "Fogyasztói vásárok",
      "Nemzetközi trade show-k",
      "Autókiállítások",
      "Egészségügyi és gyógyszeripari kongresszusok",
      "Építőipari és ingatlan kiállítások"
    ],
    faqs: [
      {
        question: "Hány fős csapatot tudtok biztosítani a Hungexpóra?",
        answer:
          "2-30 fős csapatot tudunk biztosítani egy kiállításra. Nagyobb standoknál váltásos rendszerben dolgozunk, hogy a csapat egész nap energikus legyen."
      },
      {
        question: "Ismerik a hostessek a Hungexpo helyszínét?",
        answer:
          "Igen, csapatunk rendszeresen dolgozik a Hungexpón és ismeri a pavilonok elrendezését, a parkolási lehetőségeket és a logisztikai hátteret."
      },
      {
        question: "Mennyivel előbb kell foglalni Hungexpo kiállításra?",
        answer:
          "Nagy kiállítások esetén legalább 2-3 héttel előre érdemes foglalni, különösen ha nagyobb létszámú vagy speciális nyelvtudású csapatra van szükség."
      }
    ]
  },
  {
    slug: "bok-csarnok",
    name: "BOK Csarnok (Papp László Budapest Sportaréna környéke)",
    metaTitle: "Hostess szolgáltatás BOK Csarnok rendezvényekre ,  konferencia és esemény személyzet",
    metaDescription:
      "Hostess szolgáltatás a BOK Csarnok rendezvényeire ,  konferencia hostess, regisztráció, vendégfogadás és esemény személyzet a budapesti Sportaréna környékén.",
    keywords: [
      "BOK csarnok hostess",
      "hostess BOK csarnok",
      "konferencia hostess Sportaréna",
      "rendezvény személyzet BOK",
      "Budapest Sportaréna hostess"
    ],
    description:
      "A BOK Csarnok és a Papp László Budapest Sportaréna környéke Budapest egyik legforgalmasabb rendezvényhelyszíne. Konferenciák, céges események, sportesemények és nagyszabású gálák otthona. A Flare Hostess csapata tapasztalt a nagy létszámú események koordinálásában ezen a helyszínen.",
    address: "1143 Budapest, Stefánia út 2.",
    features: [
      "Nagy létszámú konferenciák regisztrációs személyzete",
      "Vendégfogadás és helyszíni navigáció",
      "VIP kíséret és protokoll szolgáltatás",
      "Ruhatár és csomagmegőrző kezelés",
      "Sportesemények kísérő személyzete",
      "Gála és díjátadó ceremónia hostess"
    ],
    eventTypes: [
      "Nagyszabású konferenciák (500+ fő)",
      "Céges gálák és díjátadók",
      "Sportesemények és bajnokságok",
      "Zenei és kulturális események",
      "Üzleti fórumok",
      "Termékbemutatók és launch eventek"
    ],
    faqs: [
      {
        question: "Tudtok sportesemény melletti hostess szolgáltatást?",
        answer: "Igen, sportesemények kísérő személyzetét is biztosítjuk: VIP fogadás, szponzori stand kezelés, regisztráció és vendégnavigáció."
      },
      {
        question: "Hogyan kezelihetek a nagy létszámú regisztrációt?",
        answer: "Tapasztalt csapatunk gyorsan és hatékonyan kezeli a regisztrációs folyamatot tablet vagy laptop alapú rendszerekkel, akár 2000+ résztvevőig."
      }
    ]
  },
  {
    slug: "millenaris",
    name: "Millenáris Park és Tehátrum",
    metaTitle: "Hostess szolgáltatás Millenáris rendezvényekre ,  esemény személyzet Budapest",
    metaDescription:
      "Hostess szolgáltatás a Millenáris Park és Teátrum rendezvényeire ,  kulturális események, kiállítások, fesztiválok és céges események személyzete Budapest szívében.",
    keywords: [
      "Millenáris hostess",
      "hostess Millenáris Park",
      "rendezvény személyzet Millenáris",
      "kiállítás hostess Millenáris",
      "Budapest II. kerület hostess"
    ],
    description:
      "A Millenáris Park és Teátrum Budapest egyik legkedveltebb kulturális és rendezvényhelyszíne a II. kerületben. Kiállítások, fesztiválok, kulturális események és céges rendezvények otthona modern, zöld környezetben. A Flare Hostess csapata kiválóan ismeri a helyszínt és rugalmasan alkalmazkodik mind beltéri, mind kültéri eseményekhez.",
    address: "1024 Budapest, Kis Rókus utca 16-20.",
    features: [
      "Beltéri és kültéri esemény támogatás",
      "Kulturális és művészeti rendezvény hostess",
      "Fesztivál és családi nap személyzet",
      "Kiállítás kísérő és tárlatvezetés támogatás",
      "Céges csapatépítő események koordináció",
      "Esti gála és fogadás hostess"
    ],
    eventTypes: [
      "Kulturális kiállítások és tárlatok",
      "Fesztiválok és családi napok",
      "Céges rendezvények és csapatépítők",
      "Könyvbemutatók és díjátadók",
      "Gasztronómiai események",
      "Nyári szabadtéri koncertek és események"
    ],
    faqs: [
      {
        question: "Vállaltok kültéri eseményeket is a Millenárisban?",
        answer: "Igen, mind a Millenáris Park kültéri területein, mind a Teátrum beltéri helyszínein tapasztalattal rendelkezünk."
      },
      {
        question: "Tudtok fesztiválokra is csapatot biztosítani?",
        answer: "Igen, fesztiválokra és többnapos szabadtéri eseményekre is biztosítunk csapatot, váltásos rendszerben a hosszabb műszakokhoz."
      }
    ]
  },
  {
    slug: "budapest-kongresszusi-kozpont",
    name: "Budapest Kongresszusi Központ",
    metaTitle: "Hostess szolgáltatás Budapest Kongresszusi Központ rendezvényeire",
    metaDescription:
      "Hostess szolgáltatás a Budapest Kongresszusi Központ rendezvényeire ,  konferencia regisztráció, VIP fogadás, teremfelügyelet és többnyelvű személyzet nemzetközi kongresszusokhoz.",
    keywords: [
      "Budapest Kongresszusi Központ hostess",
      "kongresszus hostess Budapest",
      "konferencia személyzet Budapest",
      "nemzetközi kongresszus hostess",
      "BKK hostess"
    ],
    description:
      "A Budapest Kongresszusi Központ az ország egyik legjelentősebb konferencia- és kongresszus-helyszíne, amely nemzetközi szintű eseményeknek ad otthont. A Flare Hostess csapata tapasztalt a nagyszabású, többnyelvű konferenciák kiszolgálásában ,  regisztrációtól a VIP fogadáson át a teremfelügyeletig.",
    address: "1123 Budapest, Jagelló út 1-3.",
    features: [
      "Nemzetközi kongresszusok többnyelvű személyzete",
      "Nagylétszámú regisztráció és beléptetés",
      "VIP és protokoll vendégfogadás",
      "Szekció- és teremfelügyelet",
      "Kávészünet és networking koordináció",
      "Tolmács-asszisztencia és fordítási támogatás"
    ],
    eventTypes: [
      "Nemzetközi orvosi kongresszusok",
      "IT és technológiai konferenciák",
      "Üzleti és pénzügyi szimpóziumok",
      "Tudományos konferenciák",
      "Kormányzati és diplomáciai események",
      "Nagyszabású céges évfordulók"
    ],
    faqs: [
      {
        question: "Tudtok nemzetközi kongresszusra többnyelvű csapatot biztosítani?",
        answer: "Igen, angol, német és igény esetén más nyelveken is kommunikáló hostesseket biztosítunk. Nemzetközi kongresszusoknál ez alapelvárás."
      },
      {
        question: "Hogyan kezelihetek a több szekciós konferenciákat?",
        answer: "Minden szekcióhoz dedikált hostesst rendelünk, aki ismeri az adott terem programját és a résztvevőket a megfelelő helyszínre irányítja."
      }
    ]
  },
  {
    slug: "corinthia-hotel-budapest",
    name: "Corinthia Hotel Budapest",
    metaTitle: "Hostess szolgáltatás Corinthia Hotel Budapest rendezvényeire ,  gála és VIP személyzet",
    metaDescription:
      "Hostess szolgáltatás a Corinthia Hotel Budapest rendezvényeire ,  gála hostess, VIP fogadás, céges vacsora személyzet és exkluzív esemény kiszolgálás az egyik legelegánsabb budapesti szállodában.",
    keywords: [
      "Corinthia Hotel hostess",
      "gála hostess Budapest",
      "szálloda rendezvény hostess",
      "VIP hostess Corinthia",
      "luxus hotel esemény személyzet Budapest"
    ],
    description:
      "A Corinthia Hotel Budapest az egyik legelegánsabb és legikonikusabb szálloda a városban, amely exkluzív gáláknak, céges vacsoráknak és VIP eseményeknek ad otthont. A Flare Hostess csapata kiválóan illeszkedik a Corinthia prémium környezetéhez ,  elegáns, diszkrét és professzionális kiszolgálást nyújtunk.",
    address: "1073 Budapest, Erzsébet körút 43-49.",
    features: [
      "Elegáns gála és fogadás hostess",
      "VIP vendégfogadás és kíséret",
      "Céges vacsora felszolgáló személyzet",
      "Bálterem és bankett koordináció",
      "Diszkrét és kifinomult megjelenés",
      "Többnyelvű vendégkezelés"
    ],
    eventTypes: [
      "Exkluzív gálák és bálok",
      "Céges vacsorák és fogadások",
      "Díjátadó ceremóniák",
      "Esküvők és eljegyzések",
      "VIP sajtóeseménye",
      "Luxus márkabemutatók"
    ],
    faqs: [
      {
        question: "Milyen öltözetben érkeznek a hostessek a Corinthiába?",
        answer: "Elegáns estélyi vagy üzleti öltözetben, a rendezvény dress code-jához igazodva. Kérésre az ügyfél arculatához illeszkedő öltözéket is biztosítunk."
      },
      {
        question: "Tudtok esküvői hostess szolgáltatást is?",
        answer: "Igen, esküvőkre és eljegyzésekre is biztosítunk elegáns hostess csapatot vendégfogadásra, koordinációra és kíséretre."
      }
    ]
  }
];

export function getVenueBySlug(slug: string): Venue | undefined {
  return venues.find((v) => v.slug === slug);
}

export function getAllVenueSlugs(): string[] {
  return venues.map((v) => v.slug);
}
