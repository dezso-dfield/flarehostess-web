import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Section, CardGrid, Card, PageCta } from "@/app/components/Page";
import { PageHero } from "@/app/components/PageHero";
import { WorkGallery } from "@/app/components/WorkGallery";
import { PartnerForm } from "@/app/components/PartnerForm";
import { IconUsers, IconBriefcase, IconCheck, IconMail, IconPhone } from "@/app/components/Icons";

/**
 * /partnerek — referral programme.
 *
 * Rebuilt on the shared primitives. The commission range (5-15%) is the one
 * hard number on the page, so it carries the numbered step markers: the
 * three steps are a genuine sequence, which is the only case where numbering
 * earns its place rather than decorating.
 */

const PATH = "/partnerek";

export const metadata: Metadata = {
  title: "Partner program — 5-15% jutalék közvetített projektekért",
  description:
    "Rendezvényszervező, helyszín, ügynökség vagy freelancer? Ajánljon minket, és 5-15% jutalékot fizetünk minden sikeresen lezárt projekt után. Budapest és Pest megye.",
};

const STEPS = [
  {
    n: "01",
    Icon: IconMail,
    title: "Ajánljon minket",
    text: "Küldje át az ügyfél kontaktját, vagy kapcsoljon össze minket. Innen mi visszük.",
  },
  {
    n: "02",
    Icon: IconBriefcase,
    title: "Mi dolgozunk",
    text: "Ajánlatkészítés, csapatösszeállítás, helyszíni lebonyolítás. Önnek nincs teendője.",
  },
  {
    n: "03",
    Icon: IconCheck,
    title: "Ön kapja a jutalékot",
    text: "A projekt lezárása és az ügyfél számlájának rendezése után utaljuk, minden alkalommal.",
  },
];

const WHO = [
  { Icon: IconBriefcase, title: "Rendezvényügynökségek", text: "Ha a személyzet nem a fő profil, de az ügyfél kéri. Megbízható alvállalkozó, aki nem viszi el az ügyfelet." },
  { Icon: IconUsers,     title: "Helyszínek",            text: "Szállodák, rendezvényhelyszínek, éttermek. Ajánljon minket a bérlőknek, akiknek személyzet kell." },
  { Icon: IconCheck,     title: "Freelancerek",          text: "Rendezvényszervezők és koordinátorok, akiknek van kapcsolata, de nincs csapata." },
];

const FAQS = [
  {
    question: "Mennyi a jutalék?",
    answer:
      "5-15% a projekt nettó értékéből. A sáv a projekt méretétől és attól függ, mennyire aktívan vesz részt a közvetítésben. Az első együttműködés előtt pontosan rögzítjük.",
  },
  {
    question: "Mikor kapom meg a jutalékot?",
    answer:
      "A projekt lezárása és az ügyfél számlájának kiegyenlítése után. Nem tartunk vissza és nem kötjük további feltételekhez.",
  },
  {
    question: "Elviszik az ügyfelemet?",
    answer:
      "Nem. A közvetített ügyfél az Ön ügyfele marad, és minden további projektjük után is jár a jutalék. Ezt írásban is rögzítjük.",
  },
  {
    question: "Mit kell csinálnom a bemutatás után?",
    answer:
      "Semmit, ha nem akar. Az ajánlatkészítést, a csapatösszeállítást és a helyszíni lebonyolítást mi visszük. Ha szeretne benne maradni, természetesen bevonjuk.",
  },
];

export default function PartnersPage() {
  return (
    <>

      <PageHero
        eyebrow="Partner program"
        title="Keressen pénzt minden közvetített projekttel"
        sub="Rendezvényszervező, helyszín, ügynökség vagy freelancer? Ajánljon minket, és 5-15% jutalékot fizetünk minden sikeresen lezárt projekt után."
        image="/media/team-briefing.jpg"
        stats={[
          { n: "5-15%", l: "jutalék projektenként" },
          { n: "Minden", l: "alkalommal, nem csak elsőre" },
          { n: "24 óra", l: "válaszidő az ügyfelének" },
          { n: "0 Ft", l: "belépési költség" },
        ]}
        primary={{ href: "#partner-jelentkezes", label: "Partner leszek" }}
        secondary={{ href: "tel:+36302336882", label: "+36 30 233 6882" }}
      />

      {/* The commission range is the whole offer — give it its own block. */}
      <div className="fh-commission">
        <div className="fh-commission-n tnum">5-15%</div>
        <div className="fh-commission-l">
          jutalék a projekt nettó értékéből, minden közvetített ügyfél után,
          minden alkalommal — nem csak az elsőnél.
        </div>
      </div>

      <Section title="Hogyan működik" sub="Három lépés. Az ajánlás után nincs teendője.">
        <CardGrid min={270}>
          {STEPS.map(({ n, Icon, title, text }) => (
            <Card key={n} icon={<Icon size={17} />} meta={n} title={title} text={text} />
          ))}
        </CardGrid>
      </Section>

      <Section title="Kinek szól" sub="Ha az ügyfelének személyzet kell, de Önnek nincs csapata.">
        <CardGrid min={270}>
          {WHO.map(({ Icon, title, text }) => (
            <Card key={title} icon={<Icon size={17} />} title={title} text={text} />
          ))}
        </CardGrid>
      </Section>

      <WorkGallery />

      <PartnerForm />

      <Section title="Gyakori kérdések">
        <div className="fh-faq">
          {FAQS.map((f) => (
            <details key={f.question} className="fh-faq-item">
              <summary className="fh-faq-q">{f.question}</summary>
              <p className="fh-faq-a">{f.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <PageCta
        title="Van ügyfele, akinek személyzet kell?"
        text="Írjon vagy hívjon. A feltételeket egy beszélgetésben tisztázzuk."
      />

      <style>{`
        .fh-ph-btn {
          display: inline-flex; align-items: center; height: 42px; padding: 0 17px;
          border-radius: var(--radius-sm); font-size: 14.5px; font-weight: 500;
          text-decoration: none; transition: background .15s ease, border-color .15s ease;
        }
        .fh-ph-btn-primary { background: var(--accent); color: #fff; border: 1px solid var(--accent); }
        .fh-ph-btn-primary:hover { background: var(--accent-hover); }
        .fh-ph-btn-secondary {
          background: var(--bg); color: var(--text); border: 1px solid var(--border);
          font-variant-numeric: tabular-nums;
        }
        .fh-ph-btn-secondary:hover { border-color: #D4D4D4; }

        .fh-commission {
          display: flex; align-items: center; gap: 26px; flex-wrap: wrap;
          padding: 30px 32px; margin-bottom: 64px;
          border: 1px solid var(--border); border-radius: var(--radius);
          background: var(--surface);
        }
        .fh-commission-n {
          font-size: clamp(2.4rem, 5vw, 3.4rem); font-weight: 680;
          letter-spacing: -0.04em; color: var(--text); line-height: 1;
        }
        .fh-commission-l {
          font-size: 15px; line-height: 1.6; color: var(--text-2);
          max-width: 46ch; padding-left: 26px; border-left: 1px solid var(--border);
        }
        .tnum { font-variant-numeric: tabular-nums; }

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
        .fh-faq-q::after { content: "+"; font-size: 18px; color: var(--text-3); transition: transform .2s ease; }
        .fh-faq-item[open] .fh-faq-q::after { transform: rotate(45deg); }
        .fh-faq-q:hover { background: var(--surface); }
        .fh-faq-a { margin: 0; padding: 0 22px 20px; font-size: 14.5px; line-height: 1.65; color: var(--text-2); max-width: 72ch; }

        @media (max-width: 700px) {
          .fh-commission { padding: 24px 20px; margin-bottom: 44px; gap: 16px; }
          .fh-commission-l { padding-left: 0; border-left: none; }
        }
      `}</style>
    </>
  );
}
