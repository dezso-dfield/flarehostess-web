export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  eventType: string;
  venue: string;
  date: string;
  teamSize: string;
  duration: string;
  challenge: string;
  solution: string;
  results: string[];
  serviceUsed: string;
  serviceSlug: string;
};

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getAllCaseStudySlugs(): string[] {
  return caseStudies.map((c) => c.slug);
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "technologiai-konferencia-300-fo",
    title: "300 fős technológiai konferencia",
    client: "",
    eventType: "Konferencia",
    venue: "Budapesti konferenciaközpont",
    date: "2026. február",
    teamSize: "12 hostess + 1 koordinátor",
    duration: "2 nap",
    challenge:
      "Egy kétnapos, 300 fős nemzetközi IT konferencián 4 párhuzamos szekció futott angol és magyar nyelven, és a regisztrációt 30 perc alatt le kellett bonyolítani.",
    solution:
      "12 fős, angolul és magyarul magabiztosan kommunikáló hostess csapatot biztosítottunk, dedikált helyszíni koordinátorral. A regisztrációs ponton 6 hostess dolgozott párhuzamosan tablet alapú rendszerrel, míg a többi kolléga a szekciók teremfelügyeletét, a VIP vendégfogadást és a kávészünet koordinációt látta el.",
    results: [
      "300 vendég regisztrációja 22 perc alatt befejeződött",
      "0 panasz a vendégektől a személyzet kommunikációjára",
      "A szervezők kiemelték a VIP vendégek kiemelt kezelését",
      "A következő évre is minket választottak"
    ],
    serviceUsed: "Konferencia Hostess",
    serviceSlug: "konferencia-hostess"
  },
  {
    slug: "autoipari-szakkiallitas-5-nap",
    title: "Autóipari szakkiállítás ,  5 napos stand személyzet",
    client: "",
    eventType: "Kiállítás",
    venue: "Budapesti kiállítási központ",
    date: "2026. január",
    teamSize: "6 hostess (váltásban)",
    duration: "5 nap",
    challenge:
      "Egy 80 négyzetméteres autóipari standon 5 napon át folyamatos jelenlétre volt szükség reggel 8-tól este 6-ig, angol és német nyelvtudással.",
    solution:
      "6 fős hostess csapatot biztosítottunk váltásos rendszerben, hogy a csapat mindig friss és energikus legyen. A hostessek előzetes tréninget kaptak a termékportfolióról és a lead-gyűjtési folyamatról. Tablet alapú contact formot használtunk az érdeklődők adatainak rögzítéséhez.",
    results: [
      "340+ lead összegyűjtése 5 nap alatt",
      "95% pozitív visszajelzés a stand látogatóktól",
      "3 új nagyvállalati szerződés a kiállításon szerzett kontaktokból",
      "Következő évre is együttműködés jött létre"
    ],
    serviceUsed: "Kiállítás & Expó Hostess",
    serviceSlug: "kiallitas-expo-hostess"
  },
  {
    slug: "fmcg-promociok-budapest",
    title: "Országos promóciós kampány ,  6 helyszín",
    client: "",
    eventType: "Márkapromóció",
    venue: "6 budapesti bevásárlóközpont",
    date: "2026. március",
    teamSize: "16 promóciós hostess",
    duration: "3 hétvége (6 nap)",
    challenge:
      "Új FMCG termék bevezetésekor 6 budapesti bevásárlóközpontban párhuzamos kóstoltatós promóciót szerveztünk 3 hétvégén. Minden helyszínen egységes márkaüzenetre, energikus megjelenésre és pontos napi riportokra volt szükség.",
    solution:
      "16 fős promóciós csapatot biztosítottunk, helyszínenként 2-3 hostesst. Minden kolléga egységes márkaarculatú pólóban dolgozott, és a márka előzetes tréningjén vett részt. Napi riportot küldtünk az ügyfélnek a kiosztott mennyiségekről és az érdeklődők visszajelzéseiről.",
    results: [
      "12.000+ kóstoltatás 6 nap alatt",
      "2.400 kupont váltottak be a célcsoportból",
      "30%-os eladásnövekedés a promóciós heteken",
      "Az ügyfél visszatérő partnerré vált"
    ],
    serviceUsed: "Márkapromóciós Hostess",
    serviceSlug: "markapromocio-hostess"
  },
  {
    slug: "ceges-gala-szalloda",
    title: "Exkluzív céges gála ,  200 fős VIP esemény",
    client: "",
    eventType: "VIP Gála",
    venue: "Budapesti 5 csillagos szálloda",
    date: "2025. december",
    teamSize: "8 VIP hostess + 4 felszolgáló",
    duration: "1 este",
    challenge:
      "Egy 200 meghívott vendéges, protokolláris jellegű éves gála volt egy budapesti 5 csillagos szálloda báltermében. A vendégek között külföldi üzleti partnerek is voltak ,  elegáns, diszkrét és többnyelvű kiszolgálásra volt szükség.",
    solution:
      "8 fős VIP hostess csapatot és 4 exkluzív felszolgálót biztosítottunk. A hostessek elegáns fekete estélyi ruhában fogadták a vendégeket, személyre szabott köszöntéssel. A felszolgálók a pezsgőfogadást és az ültetett vacsorát kezelték a szálloda elvárásainak megfelelően.",
    results: [
      "200 VIP vendég zökkenőmentes fogadása",
      "A vendégek 92%-a kiválóra értékelte a kiszolgálást",
      "Az ügyfél vezetősége személyesen mondott köszönetet",
      "Jövő évre is szerződés született"
    ],
    serviceUsed: "Protokoll & VIP Hostess",
    serviceSlug: "protokoll-vip-hostess"
  },
  {
    slug: "nemzetkozi-pharma-kongresszus",
    title: "Nemzetközi orvosi kongresszus ,  800 résztvevő, 3 nyelv",
    client: "",
    eventType: "Nemzetközi kongresszus",
    venue: "Budapesti kongresszusi központ",
    date: "2026. március",
    teamSize: "15 hostess + 2 koordinátor",
    duration: "3 nap",
    challenge:
      "Egy háromnapos, 800 fős nemzetközi orvosi kongresszuson a résztvevők 60%-a külföldi volt. Magyar, angol és német nyelvű személyzetre volt szükség, 6 párhuzamos szekcióval és kiállítási résszel.",
    solution:
      "15 fős többnyelvű csapatot biztosítottunk 2 dedikált helyszíni koordinátorral. A hostesseket 3 csapatra osztottuk: regisztráció (5 fő), szekció-felügyelet (6 fő), és kiállítási támogatás (4 fő). Minden kolléga előzetes tréninget kapott a kongresszus programjáról és a helyszín elrendezéséről.",
    results: [
      "800 résztvevő 3 nyelven kiszolgálva",
      "Átlagosan 45 másodperc regisztrációs átfutási idő vendégenként",
      "A szervezők kiemelkedő személyzeti támogatásnak értékelték",
      "2 további kongresszusra is megbízást kaptunk"
    ],
    serviceUsed: "Konferencia Hostess",
    serviceSlug: "konferencia-hostess"
  }
];
