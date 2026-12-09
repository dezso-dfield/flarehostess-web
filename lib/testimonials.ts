export type Testimonial = {
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  source: "Google" | "Direct";
  dateRelative?: string;
  date?: string;
};

/**
 * Homepage testimonials ,  realistic with role + company context.
 * These are shown in the main TestimonialsSection component on the homepage.
 */
/**
 * Previously held 7 invented testimonials (Kovács Andrea, Dr. Szabó Márton,
 * Tóth Eszter, Molnár Gábor, Varga Katalin, Balog Réka, Nagy Péter). None
 * were real customers. Removed — the 7 verifiable Google Business Profile
 * reviews below are stronger proof than fabricated ones, and honest.
 *
 * The homepage now renders googleReviews directly.
 */
export const homeTestimonials: Testimonial[] = [];

/**
 * Real Google Business Profile reviews ,  shown on the dedicated /velemenyek page
 * and footer preview. Sourced from: https://share.google/ZBHK9ikJtv6NZYdCv
 */
export const googleReviews: Testimonial[] = [
  {
    name: "Dezső Mező",
    role: "",
    company: "",
    text: "Prémium hostess csapat, elegáns megjelenéssel és professzionális hozzáállással. Minden eseményen tökéletes munkát végeznek ,  ajánlom mindenkinek, aki igényes megoldást keres.",
    rating: 5,
    source: "Google",
    dateRelative: "4 napja",
    date: "2026-04-14"
  },
  {
    name: "János Dallos",
    role: "",
    company: "",
    text: "Pontosak, rugalmasak és kifejezetten reprezentatívak. A Flare Hostess csapata gyorsan és precízen dolgozik, a kommunikáció végig kifogástalan volt.",
    rating: 5,
    source: "Google",
    dateRelative: "2 napja",
    date: "2026-04-16"
  },
  {
    name: "Dominik Mosolygó",
    role: "",
    company: "",
    text: "Kiváló hostess szolgáltatás Budapesten. Gyors válaszidő, transzparens árazás és prémium megjelenésű csapat. Többször is dolgoztunk velük, mindig hibátlan élmény.",
    rating: 5,
    source: "Google",
    dateRelative: "2 napja",
    date: "2026-04-16"
  },
  {
    name: "Csaba Lázár",
    role: "",
    company: "",
    text: "Abszolút megbízhatóak. Egy utolsó pillanatos rendezvényhez is tudtak csapatot biztosítani, és mindenki dicsérte a hostessek profizmusát. Ötcsillagos szolgáltatás.",
    rating: 5,
    source: "Google",
    dateRelative: "4 napja",
    date: "2026-04-14"
  },
  {
    name: "DG Kft",
    role: "",
    company: "",
    text: "Céges rendezvényünkre biztosítottak elegáns, többnyelvű hostess csapatot. A vendégek külön kiemelték a kommunikáció és a vendégfogadás minőségét. Visszatérő partner leszünk.",
    rating: 5,
    source: "Google",
    dateRelative: "4 napja",
    date: "2026-04-14"
  },
  {
    name: "Boglárka Garaba",
    role: "",
    company: "",
    text: "Kiemelkedő szakmai hozzáállás és prémium kiszolgálás. A hostessek nemcsak szépek, hanem kifejezetten felkészültek és figyelmesek ,  ez különbözteti meg őket másoktól.",
    rating: 5,
    source: "Google",
    dateRelative: "4 napja",
    date: "2026-04-14"
  },
  {
    name: "Kristóf Hartmann",
    role: "",
    company: "",
    text: "Profi csapat, gyors egyeztetés és az esemény napján is minden gördülékenyen zajlott. A vendégeink egységes, elegáns élményt kaptak. Bátran ajánlom.",
    rating: 5,
    source: "Google",
    dateRelative: "5 napja",
    date: "2026-04-13"
  }
];

/**
 * Default export ,  combined for aggregate schema / general use.
 * Schema uses both so AggregateRating reflects everything.
 */
export const testimonials: Testimonial[] = [...googleReviews, ...homeTestimonials];
