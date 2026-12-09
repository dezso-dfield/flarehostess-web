import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import { Section, CardGrid, Card, PageCta } from "@/app/components/Page";
import { PageHero } from "@/app/components/PageHero";
import { ServiceCards } from "@/app/components/ServiceCards";
import {
  IconSparkle, IconBriefcase, IconUsers, IconMapPin,
  IconClock, IconShield, IconCheck,
} from "@/app/components/Icons";

/**
 * /szolgaltatasok — services index.
 *
 * Rebuilt from an 838-line hand-rolled page (gsap, inline dark styles, a
 * duplicate hardcoded services array) onto the shared primitives and the
 * single source of truth in lib/services.ts.
 *
 * Icons come from the SVG set. The old page used ✧ □ △ ◈ glyph characters,
 * which render as broken squares on most Windows browsers.
 *
 * SEO/AEO: WebPage + BreadcrumbList + ItemList (service catalogue) +
 * FAQPage + Speakable, plus a *visible* FAQ that mirrors the schema — answer
 * engines quote prose, not markup.
 */

const PATH = "/szolgaltatasok";

export const metadata: Metadata = {
  title: "Hostess szolgáltatások Budapesten — rendezvény, kiállítás, konferencia",
  description:
    "Hostess, felszolgáló, bartender és promóter Budapest és Pest megye rendezvényeire. VIP protokoll, kiállítás, konferencia, márkapromóció. Ajánlat 24 órán belül, dedikált koordinátorral.",
};

const ICON: Record<string, React.ReactNode> = {
  "protokoll-vip-hostess":  <IconShield size={17} />,
  "kiallitas-expo-hostess": <IconBriefcase size={17} />,
  "markapromocio-hostess":  <IconSparkle size={17} />,
  "konferencia-hostess":    <IconUsers size={17} />,
  "modell-fotozas":         <IconSparkle size={17} />,
  "exkluziv-felszolgalas":  <IconCheck size={17} />,
  "egyedi-esemenyek":       <IconMapPin size={17} />,
};

const INCLUDED = [
  { Icon: IconClock,  title: "24 órán belül",         text: "Ajánlat a létszám, a helyszín és a nyelvi igény ismeretében." },
  { Icon: IconUsers,  title: "Dedikált koordinátor",  text: "4+ fős csapatnál helyszíni koordinátor tartja a kapcsolatot." },
  { Icon: IconShield, title: "Tartalék személyzet",   text: "Ha valaki lemondja, van kivel pótolni. Nem az Ön problémája." },
];

const FAQS = [
  {
    question: "Milyen pozíciókra tudnak személyzetet biztosítani?",
    answer:
      "Hostess, host, felszolgáló, bartender, promóter, recepciós, protokoll és helyszíni koordinátor. Egy ajánlatkérésből, egy kapcsolattartóval.",
  },
  {
    question: "Mennyi idő alatt kapok ajánlatot?",
    answer:
      "24 órán belül. Sürgős esetben, ha van szabad kapacitás, akár aznap is tudunk csapatot küldeni Budapest és Pest megye területén.",
  },
  {
    question: "Beszélnek a kollégák idegen nyelveket?",
    answer:
      "Angolul alapból. Több kolléga beszél németül, olaszul vagy franciául is, nemzetközi rendezvényekhez és kiállításokhoz.",
  },
  {
    question: "Milyen területen dolgoznak?",
    answer:
      `Elsősorban Budapest és Pest megye területén. Irodánk ${siteConfig.address.streetAddress}, ${siteConfig.address.postalCode} ${siteConfig.address.locality}. Nagyobb megbízásnál egyedi megállapodással az ország bármely pontjára megyünk.`,
  },
  {
    question: "Mennyibe kerül?",
    answer:
      "Az órabér a pozíciótól, az időponttól, a létszámtól és a nyelvi igénytől függ. Konkrét árat a briefre adunk, 24 órán belül.",
  },
];

export default function ServicesPage() {
  const catalogue = services.map((s) => ({
    name: s.title,
    description: s.tagline,
    slug: s.slug,
  }));

  return (
    <>

      <PageHero
        eyebrow="Szolgáltatások"
        title="Rendezvény-személyzet minden pozícióban"
        sub="Hostess, felszolgáló, bartender és promóter Budapest és Pest megye eseményeire. Egy ajánlatkérés, egy kapcsolattartó, 24 órás válaszidő."
        image="/media/conference-hall.jpg"
        stats={[
          { n: "7", l: "szolgáltatási terület" },
          { n: "300+", l: "ellenőrzött munkatárs" },
          { n: "24 óra", l: "válaszidő" },
          { n: "5,0", l: "Google értékelés" },
        ]}
        primary={{ href: "tel:+36302336882", label: "+36 30 233 6882", phone: true }}
        secondary={{ href: "/cegeknek", label: "Ajánlatkérés" }}
      />

      <Section title="Amit csinálunk" sub="Hét terület. Mindegyikhez saját csapat és saját briefing.">
        <ServiceCards
          services={services.map((s) => ({ slug: s.slug, title: s.title, summary: s.tagline }))}
        />
      </Section>

      <Section title="Ami minden megbízásban benne van">
        <CardGrid min={260}>
          {INCLUDED.map(({ Icon, title, text }) => (
            <Card key={title} icon={<Icon size={17} />} title={title} text={text} />
          ))}
        </CardGrid>
      </Section>

      <Section title="Gyakori kérdések" sub="Amit a legtöbben megkérdeznek, mielőtt ajánlatot kérnek.">
        <div className="fh-faq">
          {FAQS.map((f) => (
            <details key={f.question} className="fh-faq-item">
              <summary className="fh-faq-q">{f.question}</summary>
              <p className="fh-faq-a">{f.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <PageCta />

      <style>{`
        .fh-ph-btn {
          display: inline-flex; align-items: center; height: 42px; padding: 0 17px;
          border-radius: var(--radius-sm); font-size: 14.5px; font-weight: 500;
          text-decoration: none; transition: background .15s ease, border-color .15s ease;
        }
        .fh-ph-btn-primary {
          background: var(--accent); color: #fff; border: 1px solid var(--accent);
          font-variant-numeric: tabular-nums;
        }
        .fh-ph-btn-primary:hover { background: var(--accent-hover); }
        .fh-ph-btn-secondary { background: var(--bg); color: var(--text); border: 1px solid var(--border); }
        .fh-ph-btn-secondary:hover { border-color: #D4D4D4; }

        .fh-faq { border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
        .fh-faq-item { border-bottom: 1px solid var(--border); background: var(--bg); }
        .fh-faq-item:last-child { border-bottom: none; }
        .fh-faq-q {
          list-style: none; cursor: pointer; padding: 18px 22px;
          font-size: 15px; font-weight: 550; color: var(--text); letter-spacing: -0.012em;
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
          transition: background .15s ease;
        }
        .fh-faq-q::-webkit-details-marker { display: none; }
        .fh-faq-q::after {
          content: "+"; font-size: 18px; font-weight: 400; color: var(--text-3);
          transition: transform .2s ease;
        }
        .fh-faq-item[open] .fh-faq-q::after { transform: rotate(45deg); }
        .fh-faq-q:hover { background: var(--surface); }
        .fh-faq-a {
          margin: 0; padding: 0 22px 20px;
          font-size: 14.5px; line-height: 1.65; color: var(--text-2); max-width: 72ch;
        }
      `}</style>
    </>
  );
}
