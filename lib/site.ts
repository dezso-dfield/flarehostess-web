export const siteConfig = {
  name: "Flare Hostess",
  title: "Rendezvény-személyzet Budapesten | Flare Hostess",
  description:
    "Hostess, felszolgáló, bartender és promóter céges eseményekre, kiállításokra és konferenciákra. Budapest és Pest megye. Ajánlat 24 órán belül, dedikált koordinátorral.",
  url: "https://flarehostess.com",
  locale: "hu_HU",
  email: "hello@flarehostess.hu",
  phone: "+36302336882",
  phoneFormatted: "06 30 233 6882",
  address: {
    streetAddress: "Anker köz 1.",
    locality: "Budapest",
    region: "Budapest",
    postalCode: "1061",
    country: "HU"
  },
  googleMapsUrl: "https://www.google.com/maps/place/Flare+Hostess+%C3%9Cgyn%C3%B6ks%C3%A9g/@47.4978491,19.0553174,20.46z/data=!4m6!3m5!1s0x4741d700699eb43f:0x6076ed60202b886b!8m2!3d47.4979237!4d19.0554752!16s%2Fg%2F11z4yx3x6g",
  socialLinks: {
    website: "https://flarehostess.hu",
    instagram: "https://www.instagram.com/flarehostess/",
    tiktok: "https://www.tiktok.com/@flarehostess",
    facebook: "https://www.facebook.com/profile.php?id=61580765339226",
    facebookGroup: "https://facebook.com/groups/flarehostess.com",
    googleBusinessProfile: "https://share.google/ZBHK9ikJtv6NZYdCv"
  }
};

// "Cégeknek" is the money page — it's the only route that produces revenue,
// so it sits second (right after home) rather than buried at position four.
// Jelentkezés (worker applications) drops below it: applicants find us
// anyway, buyers need to be led.
export const siteNavigation = [
  { href: "/", label: "Kezdőlap" },
  { href: "/cegeknek", label: "Cégeknek" },
  { href: "/szolgaltatasok", label: "Szolgáltatások" },
  { href: "/jelentkezes", label: "Jelentkezés" },
  { href: "/partnerek", label: "Partnereknek" }
] as const;

export const legalNavigation = [
  { href: "/adatvedelmi-nyilatkozat", label: "Adatvédelmi nyilatkozat" },
  { href: "/adatkezelesi-tajekoztato", label: "Adatkezelési tájékoztató" },
  { href: "/sutikezelesi-tajekoztato", label: "Sütikezelési tájékoztató" },
  { href: "/aszf", label: "ÁSZF" }
] as const;

export const additionalRoutes = [
  "/cegeknek",
  "/csapat", "/munkaink", "/blog", "/gyik", "/en", "/de",
  "/esettanulmanyok", "/arak", "/partnerek", "/velemenyek", "/rolunk", "/kepzes", // Pitch-specific quick-quote landings, driven by /ajanlat/[role]
  "/ajanlat/felszolgalo", "/ajanlat/hostess", "/ajanlat/promoter", "/ajanlat/bartender",
] as const;
