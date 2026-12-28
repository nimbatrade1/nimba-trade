import { ButtonLink } from "@/components/button";
import { ContactBand } from "@/components/contact-band";
import { Photo } from "@/components/photo";
import { Steps } from "@/components/steps";
import { PageTransition } from "@/components/transitions";
import { site } from "@/config/site";
import { photos } from "@/content/images";
import { localize } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  en: {
    title: "About Nimba Trade Group | African Agricultural Commodities",
    description: `${site.name} is a B2B trading company connecting African agricultural commodities, beginning with cashew kernels and cocoa beans, with international buyers.`,
    eyebrow: "About us",
    heading: "A bridge between African agriculture and global markets.",
    lead: `${site.name} is an agricultural commodities sourcing and trading company. Our purpose is to connect African agricultural supply with the international businesses that need it.`,
    principlesEyebrow: "Principles",
    principlesHeading: "How we work",
    principles: [
      {
        title: "African commodities",
        body: "Our sourcing focus is African agriculture. We work to connect suppliers and producers on the continent with buyers abroad.",
      },
      {
        title: "International B2B trade",
        body: "We deal with businesses: manufacturers, processors, importers, distributors and commodity buyers. We do not sell to consumers.",
      },
      {
        title: "Long-term relationships",
        body: "We aim to build supplier and buyer relationships that last beyond a single shipment, based on clear requirements and straightforward communication.",
      },
    ],
    focusEyebrow: "Focus",
    focusHeading: "Cashew and cocoa first.",
    focus: [
      "We are starting with cashew kernels and cocoa beans. Concentrating on two commodities lets us learn what buyers need and develop the right supplier relationships for each.",
      "Over time, we intend to expand into additional agricultural categories. If you buy or supply another African commodity, we would still like to hear from you.",
    ],
  },
  fr: {
    title: "À propos de Nimba Trade Group | Matières premières agricoles africaines",
    description: `${site.name} est une société de négoce B2B qui met en relation des matières premières agricoles africaines, à commencer par les amandes de cajou et les fèves de cacao, avec des acheteurs internationaux.`,
    eyebrow: "À propos",
    heading: "Un pont entre l’agriculture africaine et les marchés mondiaux.",
    lead: `${site.name} est une société d’approvisionnement et de négoce de matières premières agricoles. Notre mission est de relier l’offre agricole africaine aux entreprises internationales qui en ont besoin.`,
    principlesEyebrow: "Principes",
    principlesHeading: "Notre façon de travailler",
    principles: [
      {
        title: "Matières premières africaines",
        body: "Notre approvisionnement est centré sur l’agriculture africaine. Nous travaillons à mettre en relation les fournisseurs et producteurs du continent avec des acheteurs à l’étranger.",
      },
      {
        title: "Négoce international B2B",
        body: "Nous travaillons avec des entreprises : fabricants, transformateurs, importateurs, distributeurs et acheteurs de matières premières. Nous ne vendons pas aux particuliers.",
      },
      {
        title: "Relations durables",
        body: "Nous voulons construire avec nos fournisseurs et nos acheteurs des relations qui vont au-delà d’une seule expédition, fondées sur des exigences claires et une communication directe.",
      },
    ],
    focusEyebrow: "Priorités",
    focusHeading: "Le cajou et le cacao d’abord.",
    focus: [
      "Nous commençons par les amandes de cajou et les fèves de cacao. Nous concentrer sur deux matières premières nous permet de comprendre les besoins des acheteurs et de développer les bonnes relations fournisseurs pour chacune.",
      "Avec le temps, nous comptons nous étendre à d’autres catégories agricoles. Si vous achetez ou fournissez une autre matière première africaine, nous serons heureux d’échanger avec vous.",
    ],
  },
};

export async function generateMetadata() {
  const lang = await getLocale();
  return pageMetadata({ lang, title: copy[lang].title, description: copy[lang].description, path: "/about" });
}

export default async function AboutPage() {
  const lang = await getLocale();
  const t = copy[lang];
  return (
    <PageTransition>
      <section className="wrap page-intro">
        <p className="type-eyebrow">{t.eyebrow}</p>
        <h1 className="type-title mt-4 max-w-[22ch]">{t.heading}</h1>
        <p className="mt-6 max-w-[42rem] lg:mt-8 type-lead text-ink">{t.lead}</p>
      </section>

      <Photo
        photo={photos.cocoaPods}
        preload
        sizes="100vw"
        className="aspect-[4/3] border-y border-line md:aspect-[21/9]"
      />

      <section className="wrap section grid gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <p className="type-eyebrow">{t.principlesEyebrow}</p>
          <h2 className="type-heading mt-4">{t.principlesHeading}</h2>
        </div>
        <Steps items={t.principles} />
      </section>

      <section className="border-t border-line">
        <div className="wrap section grid items-center gap-9 md:gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <p className="type-eyebrow">{t.focusEyebrow}</p>
            <h2 className="type-heading mt-4">{t.focusHeading}</h2>
            <div className="mt-6 max-w-[34rem] space-y-4 type-lead text-ink">
              {t.focus.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ButtonLink href={localize(lang, "/products")} variant="outline" className="mt-8">
              {ui[lang].exploreProducts}
            </ButtonLink>
          </div>
          <Photo
            photo={photos.cashewTree}
            sizes="(min-width: 1024px) 50vw, 100vw"
            position="center 62%"
            className="aspect-[4/5] max-lg:aspect-[4/3]"
          />
        </div>
      </section>

      <ContactBand />
    </PageTransition>
  );
}
