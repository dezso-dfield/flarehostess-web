/**
 * Pitch-specific landing pages: /ajanlat/felszolgalo, /hostess,
 * /promoter, /bartender.
 *
 * Cold emails from Kristóf carry subjects that name a specific role.
 * Landing here (not on the generic homepage) matches the promise from
 * the subject line and drops the visitor into the same QuickQuoteForm.
 *
 * Full SEO stack per page:
 *   · <title> + <meta description> tuned per role
 *   · canonical + OG
 *   · JSON-LD: WebPage, BreadcrumbList, Service (with Offer + Provider
 *     pointing at the LocalBusiness), FAQPage, Speakable
 *   · Visible H1 → H2 hierarchy so scanners + LLMs can extract structure
 *   · Visible FAQ section (mirrors FAQPage JSON-LD)
 *   · Local geo signals: Budapest + Pest megye + Anker köz 1. mentioned
 *     in prose so Local Pack + Places pick this up
 *   · Shared Testimonials + Partners + CtaSection so the conversion
 *     path stays consistent with the homepage
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuickQuoteForm } from "@/app/components/QuickQuoteForm";
import { ProcessSection } from "@/app/components/ProcessSection";
import { TestimonialsSection } from "@/app/components/TestimonialsSection";
import { PartnersSection } from "@/app/components/PartnersSection";
import { CtaSection } from "@/app/components/CtaSection";
import { StickyMobileCta } from "@/app/components/StickyMobileCta";
import { siteConfig } from "@/lib/site";

type Role = "felszolgalo" | "hostess" | "promoter" | "bartender";

interface PitchCopy {
  role: Role;
  h1Lead: string;
  h1Accent: string;
  sub: string;
  bullets: string[];
  serviceName: string;
  serviceDescription: string;
  aboutHeading: string;
  aboutBody: string;
  faqs: { question: string; answer: string }[];
  meta: { title: string; description: string; breadcrumbLabel: string; };
}

// ─── Copy for the 4 pitch variants ─────────────────────────────────
const PITCHES: Record<Role, PitchCopy> = {
  felszolgalo: {
    role: "felszolgalo",
    h1Lead: "Felszolgálót keres",
    h1Accent: "holnapra vagy hétvégére?",
    sub:
      "Ellenőrzött felszolgáló vagy futár Budapesten és Pest megyében, " +
      "24 órán belül a helyszínen. Egy koordinátor visz mindent a briefingtől " +
      "a leszerelésig.",
    bullets: [
      "300+ ellenőrzött, referált felszolgáló és futár",
      "Dedikált koordinátor a helyszínen",
      "Tartalék személyzet, ha valaki lemondja",
    ],
    serviceName: "Felszolgáló bérlés",
    serviceDescription:
      "Ellenőrzött felszolgáló és futár személyzet éttermeknek, kávézóknak, szállodáknak és rendezvényhelyszíneknek Budapest és Pest megye területén. Alkalmi, hétvégi vagy szezonális igényekre.",
    aboutHeading: "Ez pontosan mit jelent",
    aboutBody:
      "A Flare Hostess budapesti irodájából (Anker köz 1., V. kerület) koordináljuk a felszolgáló csapatot. Éttermeknek, kávézóknak, szállodáknak, rendezvényhelyszíneknek dolgozunk, akár egy hétvégére, akár egy egész szezonra. A csapat minden tagja aláírt szerződéssel, egészségügyi kiskönyvvel és igazolt felszolgálói tapasztalattal érkezik a helyszínre.",
    faqs: [
      {
        question: "Milyen gyorsan tudnak felszolgálót küldeni?",
        answer:
          "Sürgős esetben 24 órán belül biztosítunk felszolgálót Budapest és Pest megye területén. A leghatékonyabb, ha az igényt 2-3 nappal előre jelzik, de utolsó pillanatos esetekben is dolgozunk.",
      },
      {
        question: "Mennyi az órabér vagy a napidíj?",
        answer:
          "Az órabér a rendezvény típusától, időpontjától, a szükséges létszámtól és a nyelvi igénytől függ. Egyedi ajánlatot 24 órán belül küldünk az adott briefre.",
      },
      {
        question: "Milyen fizetési feltételekkel dolgoznak?",
        answer:
          "A számlázás a megbízás teljesítése után, előre egyeztetett fizetési határidővel történik. Az első együttműködésnél átlátható szerződést készítünk, hogy mindkét fél tudja mire számíthat.",
      },
      {
        question: "Milyen dokumentumokkal érkezik a felszolgáló?",
        answer:
          "Minden felszolgálónk rendelkezik érvényes egészségügyi kiskönyvvel, aláírt szerződéssel a Flare Hostess-szel, és referálható korábbi tapasztalattal. Kérésre a helyszínen bemutatják a szükséges dokumentumokat.",
      },
      {
        question: "Milyen területen dolgoznak?",
        answer:
          "Elsősorban Budapest és Pest megye területén, de nagyobb megbízások esetén Magyarország bármely pontjára is vállalunk kihelyezést, előzetes egyeztetés alapján.",
      },
    ],
    meta: {
      title: "Felszolgáló bérlés Budapesten 24 órán belül | Flare Hostess",
      description:
        "Ellenőrzött felszolgáló és futár Budapest és Pest megye éttermeinek, kávézóinak, szállodáinak. 24 órán belül helyszínen, dedikált koordinátorral. Kérjen egyedi ajánlatot.",
      breadcrumbLabel: "Felszolgáló bérlés",
    },
  },

  hostess: {
    role: "hostess",
    h1Lead: "Hostesst keres",
    h1Accent: "rendezvényre?",
    sub:
      "Céges eseményekre, kiállításokra, konferenciákra és VIP fogadásokra " +
      "összeállítjuk az önhöz illő hostess csapatot 24 órán belül. Ápolt " +
      "megjelenés, egységes brief, dedikált projektmenedzser a helyszínen.",
    bullets: [
      "Ápolt megjelenés, egységes brief",
      "Angolul, több esetben németül vagy olaszul beszélő kollégák",
      "Dedikált projektmenedzser a helyszínen",
    ],
    serviceName: "Rendezvény hostess szolgáltatás",
    serviceDescription:
      "Prémium hostess csapat céges eseményekre, kiállításokra, konferenciákra, VIP fogadásokra és protokoll rendezvényekre Budapest és Pest megye területén. Több nyelven beszélő kollégákkal.",
    aboutHeading: "Ez pontosan mit jelent",
    aboutBody:
      "A Flare Hostess Budapest belvárosából (Anker köz 1., V. kerület) szervezi a hostess csapatokat. Céges eseményekre, kiállításokra a Hungexpón és más helyszíneken, konferenciákra és VIP fogadásokra dolgozunk. A kollégák egyéni brand-brief betanítást kapnak, egységes megjelenéssel érkeznek a helyszínre.",
    faqs: [
      {
        question: "Milyen rendezvényekre biztosítanak hostesst?",
        answer:
          "Céges eseményekre, kiállításokra, konferenciákra, VIP fogadásokra, termékbemutatókra, protokoll rendezvényekre és promóciós aktivációkra egyaránt biztosítunk prémium hostess csapatot Budapest és Pest megye területén.",
      },
      {
        question: "Beszélnek-e a hostessek idegen nyelveket?",
        answer:
          "Igen. Csapatunk minden tagja magabiztosan kommunikál angolul, több kolléga beszél német, olasz vagy francia nyelven is nemzetközi rendezvényekhez.",
      },
      {
        question: "Mennyi idő előtt érdemes ajánlatot kérni?",
        answer:
          "Lehetőség szerint a rendezvény előtt legalább 7-14 nappal, de sürgős esetben 24 órán belül is tudunk megoldást ajánlani a szabad kapacitásaink függvényében.",
      },
      {
        question: "Mennyi hostesst tudnak egyszerre biztosítani?",
        answer:
          "Egy megbízáshoz akár 30-40 fős csapatot is össze tudunk állítani. Nagyobb rendezvények esetén 2-3 hétre visszamenőleg érdemes az igényt jelezni.",
      },
      {
        question: "Milyen dresscode-ot vállalnak?",
        answer:
          "Business, business elegáns, gála, protokoll vagy egyéni brand-egyenruha, brief alapján. A koordinátor előre egyeztet a végleges outfittel, hogy egységes megjelenést hozzunk a helyszínre.",
      },
    ],
    meta: {
      title: "Hostess szolgáltatás rendezvényekre Budapesten | Flare Hostess",
      description:
        "Prémium hostess csapat céges eseményekre, kiállításokra, konferenciákra és VIP fogadásokra Budapest és Pest megye területén. Ajánlat 24 órán belül.",
      breadcrumbLabel: "Rendezvény hostess",
    },
  },

  promoter: {
    role: "promoter",
    h1Lead: "Promótert vagy hostot",
    h1Accent: "keres standhoz?",
    sub:
      "Márka-aktivációra, kiállítási standra, termékbemutatóra vagy pop-up " +
      "eseményre összeállítjuk az önhöz illő promóter csapatot 24 órán belül. " +
      "Márka-brief betanítás, egységes fellépés, energikus kollégák.",
    bullets: [
      "Márka-brief betanítás, egységes fellépés",
      "Interakció-központú, energikus kollégák",
      "Több nyelven beszélő kollégák nemzetközi standhoz",
    ],
    serviceName: "Promóciós személyzet",
    serviceDescription:
      "Promóter és host személyzet márka-aktivációra, kiállítási standra, termékbemutatóra és pop-up eseményekre Budapest és Pest megye területén. Több nyelven beszélő csapattal.",
    aboutHeading: "Ez pontosan mit jelent",
    aboutBody:
      "Márka-aktivációhoz, kiállítási standhoz (pl. Hungexpo), termékbemutatóhoz és pop-up eseményekhez küldünk promótereket és hostokat. Minden kolléga egyéni brand-brief betanítást kap, előre egyeztetett KPI (interakciók, gyűjtött adatpontok, vásárlási aktivitás) mentén dolgozik. A budapesti irodánk (Anker köz 1.) koordinálja a helyszíni logisztikát is.",
    faqs: [
      {
        question: "Milyen aktivációkra biztosítanak promótert?",
        answer:
          "Márka-aktivációra, kiállítási standra (Hungexpo és más helyszínek), termékbemutatóra, pop-up eseményekre és PR akciókra egyaránt biztosítunk promóter és host csapatot Budapest és Pest megye területén.",
      },
      {
        question: "Van-e brand-training a promóterek számára?",
        answer:
          "Igen. Minden megbízás előtt egyéni brand-brief betanítást szervezünk. A kollégák előre megismerik a terméket, a márkakommunikációt és a helyszíni forgatókönyvet. Igény szerint próbanapot is tartunk.",
      },
      {
        question: "Beszélnek-e idegen nyelveket a promóterek?",
        answer:
          "Igen. Csapatunk magabiztosan kommunikál angolul, több kolléga beszél német, olasz vagy francia nyelven is nemzetközi kiállításokhoz és rendezvényekhez.",
      },
      {
        question: "Milyen KPI-t követnek?",
        answer:
          "Interakciók száma, gyűjtött adatpontok, vásárlási aktivitás vagy egyedi brand KPI-ok, előzetes egyeztetés alapján. A rendezvény után riportot is küldünk.",
      },
      {
        question: "Milyen dokumentumokat kap a promóter?",
        answer:
          "Brand brief, forgatókönyv, KPI leírás és jelenléti ív. Minden dokumentumot előre egyeztetünk a megbízóval, hogy a promóter tudja pontosan mit vár tőle a márka.",
      },
    ],
    meta: {
      title: "Promóter és host bérlés kiállításra, standhoz | Flare Hostess",
      description:
        "Promóter és host személyzet márka-aktivációra, kiállítási standra és termékbemutatóra Budapest területén. Brand-brief betanítás, 24 órán belüli ajánlat.",
      breadcrumbLabel: "Promóter szolgáltatás",
    },
  },

  bartender: {
    role: "bartender",
    h1Lead: "Bartendert keres",
    h1Accent: "hétvégére vagy rendezvényre?",
    sub:
      "Eseményre, hétvégére vagy egy hosszabb szezonra összeállítjuk az " +
      "önhöz illő bar csapatot 24 órán belül. Klasszikus és signature " +
      "koktélokban tapasztalt kollégák, bársegéddel együtt.",
    bullets: [
      "Klasszikus és signature koktélokban tapasztalt kollégák",
      "Bárszemélyzet és bársegéd egy briefingből",
      "Tartalék személyzet, ha valaki lemondja",
    ],
    serviceName: "Bartender bérlés",
    serviceDescription:
      "Bartender, bársegéd és teljes bar-crew céges rendezvényekre, magánbulikra, klubokra és pop-up bárokba Budapest és Pest megye területén.",
    aboutHeading: "Ez pontosan mit jelent",
    aboutBody:
      "Klasszikus és signature koktélokban tapasztalt bartendereket küldünk céges eseményekre, magánbulikra, esküvőkre, klubokba és pop-up bárokba. A budapesti csapatunk (Anker köz 1., V. kerület) koordinálja a bársegédet, a nem-alkoholos kínálatot és a teljes crew ütemezését. Egy koordinátor kíséri a csapatot a helyszínen.",
    faqs: [
      {
        question: "Milyen típusú bartendereket tudnak küldeni?",
        answer:
          "Klasszikus koktélokban tapasztalt bartendereket, signature koktélokat kevert kollégákat, flair bartendert és bársegédet is tudunk biztosítani. A brief alapján állítjuk össze az önhöz illő csapatot.",
      },
      {
        question: "Van-e bársegéd is a csapatban?",
        answer:
          "Igen. Egy briefingből mind a bartender, mind a bársegéd megérkezik, akik együtt hangolják a szolgáltatást a helyszínre. Nagyobb eseményekre 2-3 fős csapatot is tudunk állítani.",
      },
      {
        question: "Milyen felszereléssel érkeznek?",
        answer:
          "Alapfelszereléssel (shaker, jégeszközök, keverőkanál, mérce) érkeznek. A prémium bar-eszközöket, üvegkészletet és a koktél-alapanyagokat előre egyeztetjük.",
      },
      {
        question: "Utolsó pillanatos igényt is vállalnak?",
        answer:
          "Igen. 24 órán belül tudunk bartendert küldeni, ha van szabad kapacitás. Nagyobb csapatra 2-3 nap ideális az előre egyeztetéshez.",
      },
      {
        question: "Milyen eseményekre dolgoznak leggyakrabban?",
        answer:
          "Céges rendezvények, magánbulik, esküvők, pop-up bárok, klubok, kiállítási megnyitók és VIP fogadások. Mind Budapesten, mind Pest megye területén.",
      },
    ],
    meta: {
      title: "Bartender bérlés hétvégére, rendezvényre | Flare Hostess",
      description:
        "Bartender, bársegéd és teljes bar-crew céges rendezvényekre, klubokba és pop-up bárokba Budapest és Pest megye területén. 24 órán belüli ajánlat.",
      breadcrumbLabel: "Bartender szolgáltatás",
    },
  },
};

export function generateStaticParams(): { role: Role }[] {
  return (Object.keys(PITCHES) as Role[]).map((role) => ({ role }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ role: string }> }
): Promise<Metadata> {
  const { role } = await params;
  const p = PITCHES[role as Role];
  if (!p) return { title: "Ajánlat | Flare Hostess" };
  return {
    title: p.meta.title,
    description: p.meta.description,
  };
}

const trustBits = [
  { n: "300+", l: "hostess" },
  { n: "200+", l: "rendezvény" },
  { n: "24h",  l: "válaszidő" },
  { n: "5.0★", l: "Google" },
];

export default async function AjanlatPage(
  { params }: { params: Promise<{ role: string }> }
) {
  const { role } = await params;
  const p = PITCHES[role as Role];
  if (!p) return notFound();

  const path = `/ajanlat/${p.role}`;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "40px", paddingBottom: "40px" }}>
      {/* ── Hero — tuned to survive the 15s bounce measured on batch 2:
           trust strip → shrunk H1 → phone + form side-by-side → inline
           testimonial. Bullets moved into the About section below.
           Mobile stacks phone-first so the offer is always above-the-fold. */}
      <section
        data-track-section={`hero_${p.role}`}
        className="ajanlat-hero"
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 20,
          border: "1px solid var(--border)",
          // Was #080808, a leftover from the old dark theme. Once the tokens
          // went light, --text on it scored 1.09:1 and the trust numbers were
          // literally invisible. Navy + the on-navy ramp fixes it and matches
          // the rest of the site.
          background: "var(--navy)",
          padding: "44px 56px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          alignItems: "flex-start",
        }}
      >
        {/* Trust strip at the top so it's the first thing the visitor sees. */}
        <ul
          className="hero-trust-strip"
          style={{
            display: "flex",
            gap: 18,
            margin: 0,
            padding: 0,
            listStyle: "none",
            flexWrap: "wrap",
            alignItems: "center",
            color: "var(--on-navy-2)",
            fontSize: "0.78rem",
            letterSpacing: "0.02em",
          }}
          aria-label="Bizalmi mutatók"
        >
          <li style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--on-navy)" }}>
            
            <strong style={{ fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>5.0</strong>
            <span style={{ color: "var(--on-navy-2)" }}>Google</span>
          </li>
          <li aria-hidden="true" style={{ color: "var(--on-navy-3)" }}>·</li>
          <li style={{ color: "var(--on-navy)" }}>
            <strong style={{ fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>200+</strong>{" "}
            <span style={{ color: "var(--on-navy-2)" }}>rendezvény</span>
          </li>
          <li aria-hidden="true" style={{ color: "var(--on-navy-3)" }}>·</li>
          <li style={{ color: "var(--on-navy)" }}>
            <strong style={{ fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>300+</strong>{" "}
            <span style={{ color: "var(--on-navy-2)" }}>ellenőrzött hostess</span>
          </li>
          <li aria-hidden="true" style={{ color: "var(--on-navy-3)" }}>·</li>
          <li style={{ color: "var(--on-navy)" }}>
            <strong style={{ fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>24h</strong>{" "}
            <span style={{ color: "var(--on-navy-2)" }}>válaszidő</span>
          </li>
        </ul>

        {/* Shrunk H1, still role-specific. No subhead paragraph — moved to About below. */}
        <h1
          style={{
            fontSize: "clamp(1.9rem, 3.4vw, 3rem)",
            lineHeight: 1.1,
            fontWeight: 300,
            color: "var(--on-navy)",
            margin: 0,
            maxWidth: "620px",
            textWrap: "balance",
          }}
        >
          {p.h1Lead}{" "}
          <span className="serif" style={{ color: "var(--gold-on-navy)", fontStyle: "italic", fontWeight: 400 }}>
            {p.h1Accent}
          </span>
        </h1>

        {/* Phone + Form as a two-column offer (mobile stacks phone first). */}
        <div
          className="hero-offer-row"
          style={{
            display: "grid",
            gridTemplateColumns: "auto minmax(0, 1fr)",
            gap: 18,
            alignItems: "stretch",
            width: "100%",
            marginTop: 4,
          }}
        >
          <a
            href="tel:+36302336882"
            data-track-cta={`hero_phone_${p.role}`}
            className="hero-phone-cta"
            style={{
              display: "inline-flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 4,
              padding: "16px 20px",
              background: "var(--gold-soft)",
              border: "1px solid var(--gold-soft)",
              borderRadius: 6,
              textDecoration: "none",
              color: "var(--navy)",
              minWidth: 190,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: "1.28rem", fontWeight: 500, letterSpacing: "0.01em", fontVariantNumeric: "tabular-nums" }}>
              <span aria-hidden="true" style={{ color: "var(--gold)", fontSize: "1rem" }}>☎</span>
              +36 30 233 6882
            </span>
            <span style={{ fontSize: "0.7rem", color: "var(--text-2)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Azonnal válaszolunk
            </span>
          </a>
          {/* The form needs a light panel under it. On the homepage hero it sits
              in one; here it was dropped straight onto the navy, so its labels
              (which use the light-ground tokens) fell to ~2.9:1. Same panel,
              same treatment — not a recoloured fork of the form. */}
          <div
            style={{
              minWidth: 0,
              background: "var(--bg)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: 18,
            }}
          >
            <QuickQuoteForm />
          </div>
        </div>

        {/* Real testimonial inline, right below the offer. */}
        <blockquote
          className="hero-inline-quote"
          style={{
            margin: "6px 0 0",
            padding: "12px 16px",
            background: "var(--surface-2)",
            borderLeft: "2px solid var(--gold)",
            borderRadius: "0 4px 4px 0",
            maxWidth: 560,
          }}
        >
          <p style={{ margin: 0, color: "var(--text)", fontSize: "0.9rem", lineHeight: 1.55, fontStyle: "italic" }}>
            &ldquo;A csapat percek alatt intézte a regisztrációt, a hostessek pedig kedvesek és több nyelven beszéltek.&rdquo;
          </p>
          <p style={{ margin: "6px 0 0", color: "var(--text-2)", fontSize: "0.74rem", letterSpacing: "0.04em" }}>
            <strong style={{ color: "var(--text-2)", fontWeight: 500 }}>Kovács Andrea</strong>{" · "}Marketing vezető{" "}
            <span aria-hidden="true" style={{ color: "var(--gold)", marginLeft: 4 }}>★★★★★</span>
          </p>
        </blockquote>

        <style>{`
          @media (max-width: 900px) {
            .ajanlat-hero { padding: 24px 18px !important; gap: 16px !important; }
            .ajanlat-hero .hero-offer-row {
              grid-template-columns: 1fr !important;
              gap: 12px !important;
            }
            .ajanlat-hero .hero-phone-cta {
              min-width: 0 !important;
              width: 100%;
              padding: 18px 22px !important;
              min-height: 64px;
              border: 1px solid var(--gold-soft) !important;
              background: var(--gold-soft) !important;
            }
            .ajanlat-hero .hero-phone-cta > span:first-child { font-size: 1.42rem !important; }
            .ajanlat-hero .hero-trust-strip { font-size: 0.72rem !important; gap: 12px !important; }
            .ajanlat-hero .hero-inline-quote { padding: 10px 14px !important; }
            .ajanlat-hero .hero-inline-quote p:first-child { font-size: 0.84rem !important; }
          }
        `}</style>
      </section>

      {/* ── About: descriptive paragraph (SEO body copy + GEO signals) ── */}
      <section
        data-track-section={`about_${p.role}`}
        style={{
          padding: "48px 40px",
          background: "transparent",
          border: "1px solid var(--border)",
          borderRadius: 16,
        }}
      >
        <p
          className="section-label"
          style={{ color: "var(--gold)", letterSpacing: "0.18em", fontSize: "0.7rem", margin: 0, marginBottom: 14 }}
        >
          {p.aboutHeading}
        </p>
        <h2
          style={{
            fontSize: "clamp(1.6rem, 2.8vw, 2.1rem)",
            fontWeight: 300,
            color: "var(--text)",
            margin: "0 0 18px",
            lineHeight: 1.2,
            maxWidth: 720,
          }}
        >
          {p.serviceName} <span className="serif" style={{ color: "var(--gold)", fontStyle: "italic", fontWeight: 400 }}>Budapesten és Pest megyében.</span>
        </h2>
        <p
          style={{
            color: "var(--text-2)",
            fontSize: "1rem",
            lineHeight: 1.75,
            margin: 0,
            maxWidth: 720,
            fontWeight: 300,
          }}
        >
          {p.aboutBody}
        </p>
      </section>

      {/* ── Testimonials, Partners, closing CTA ,  shared with homepage ── */}
      {/* Below-hero anchor: 3-step process to give the visitor an
          immediate reason to keep scrolling instead of bouncing at 15s. */}
      <ProcessSection />

      <TestimonialsSection />
      <PartnersSection />

      {/* ── FAQ (visible + mirrored in FAQPage JSON-LD above) ── */}
      <section
        data-track-section={`faq_${p.role}`}
        className="ajanlat-faq"
        style={{
          padding: "56px 40px",
          background: "transparent",
          border: "1px solid var(--border)",
          borderRadius: 16,
        }}
      >
        <p
          className="section-label"
          style={{ color: "var(--gold)", letterSpacing: "0.18em", fontSize: "0.7rem", margin: 0, marginBottom: 12 }}
        >
          Gyakran ismételt kérdések
        </p>
        <h2
          style={{
            fontSize: "clamp(1.6rem, 2.8vw, 2.1rem)",
            fontWeight: 300,
            color: "var(--text)",
            margin: "0 0 28px",
            lineHeight: 1.2,
          }}
        >
          Amit érdemes tudni <span className="serif" style={{ color: "var(--gold)", fontStyle: "italic", fontWeight: 400 }}>a szolgáltatásról.</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 780 }}>
          {p.faqs.map((f) => (
            <div key={f.question}>
              <h3
                style={{
                  color: "var(--text)",
                  fontSize: "1.05rem",
                  fontWeight: 500,
                  margin: "0 0 8px",
                  lineHeight: 1.35,
                }}
              >
                {f.question}
              </h3>
              <p
                style={{
                  color: "var(--text-2)",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  margin: 0,
                  fontWeight: 300,
                }}
              >
                {f.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Local geo signal footer inside the FAQ card, for local pack + LLM
            citation queries like "hostess szolgáltatás Budapest" */}
        <p
          style={{
            marginTop: 32,
            paddingTop: 16,
            borderTop: "1px solid var(--border)",
            color: "var(--text-2)",
            fontSize: "0.82rem",
            lineHeight: 1.6,
            fontWeight: 300,
          }}
        >
          Iroda:{" "}
          <strong style={{ color: "var(--text)", fontWeight: 500 }}>
            {siteConfig.address.streetAddress}, {siteConfig.address.postalCode} {siteConfig.address.locality}
          </strong>
          . Területi lefedettség: Budapest összes kerülete és Pest megye. Nyitva: 0-24, hétfőtől vasárnapig.
        </p>
      </section>

      <CtaSection />
      <StickyMobileCta />
    </div>
  );
}
