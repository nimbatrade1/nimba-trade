import { ButtonLink } from "@/components/button";
import { Photo } from "@/components/photo";
import { Steps } from "@/components/steps";
import { PageTransition } from "@/components/transitions";
import { photos } from "@/content/images";
import { localize } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  en: {
    title: "Sourcing and Trade Process",
    description:
      "How we approach supplier identification, specifications, quality documentation, commercial negotiation and shipment coordination for African commodities.",
    eyebrow: "Sourcing & trade",
    heading: "A structured approach to agricultural sourcing.",
    lead: "Commodity trade depends on clear requirements, honest documentation and people who follow through. This is how we approach each opportunity.",
    processEyebrow: "Process",
    processHeading: "From requirement to supply",
    stages: [
      {
        title: "Buyer requirements",
        body: "We start with what the buyer needs: product, specification, volume, destination and timing.",
      },
      {
        title: "Supplier identification",
        body: "We look for agricultural suppliers and producers whose product and capacity could meet that requirement.",
      },
      {
        title: "Product specifications",
        body: "We compare the supplier’s stated specifications with the buyer’s, and raise any differences early.",
      },
      {
        title: "Quality documentation",
        body: "We ask suppliers for the quality documents available for the lot and share them with the buyer. Where independent inspection is needed, the parties agree who carries it out.",
      },
      {
        title: "Commercial negotiations",
        body: "We help both sides reach clear terms on price, quantity, payment and delivery.",
      },
      {
        title: "Shipment coordination",
        body: "We coordinate shipment arrangements with relevant trading and logistics partners.",
      },
      {
        title: "Long-term supply",
        body: "When a transaction works for both sides, we aim to develop it into a recurring supply relationship.",
      },
    ],
    workWithUs: "Work with us",
    audiences: [
      {
        title: "Suppliers",
        body: "Interested agricultural suppliers can introduce their products and supply capabilities.",
        details: "Tell us what you produce or supply, where it comes from, and the volumes and documentation you can offer.",
        action: "Introduce Your Products",
        href: "/contact?inquiry=supplier#inquiry",
      },
      {
        title: "Buyers",
        body: "Manufacturers, processors, importers and distributors can submit sourcing requirements.",
        details: "Tell us the commodity, specification, volume, destination and timing you are working to.",
        action: "Submit a Requirement",
        href: "/contact?inquiry=buyer#inquiry",
      },
    ],
  },
  fr: {
    title: "Processus d’approvisionnement et de négoce",
    description:
      "Notre approche de l’identification des fournisseurs, des spécifications, de la documentation qualité, de la négociation commerciale et de la coordination des expéditions pour les matières premières africaines.",
    eyebrow: "Approvisionnement et négoce",
    heading: "Une approche structurée de l’approvisionnement agricole.",
    lead: "Le négoce de matières premières repose sur des exigences claires, une documentation honnête et des interlocuteurs qui vont jusqu’au bout. Voici comment nous abordons chaque opportunité.",
    processEyebrow: "Processus",
    processHeading: "Du besoin à l’approvisionnement",
    stages: [
      {
        title: "Besoins de l’acheteur",
        body: "Nous partons de ce dont l’acheteur a besoin : produit, spécification, volume, destination et délais.",
      },
      {
        title: "Identification des fournisseurs",
        body: "Nous recherchons des fournisseurs et producteurs agricoles dont le produit et la capacité pourraient répondre à ce besoin.",
      },
      {
        title: "Spécifications du produit",
        body: "Nous comparons les spécifications annoncées par le fournisseur à celles de l’acheteur, et signalons tôt toute différence.",
      },
      {
        title: "Documentation qualité",
        body: "Nous demandons aux fournisseurs les documents qualité disponibles pour le lot et les transmettons à l’acheteur. Lorsqu’une inspection indépendante est nécessaire, les parties conviennent de qui la réalise.",
      },
      {
        title: "Négociations commerciales",
        body: "Nous aidons les deux parties à convenir de conditions claires sur le prix, la quantité, le paiement et la livraison.",
      },
      {
        title: "Coordination des expéditions",
        body: "Nous coordonnons l’organisation des expéditions avec les partenaires commerciaux et logistiques concernés.",
      },
      {
        title: "Approvisionnement durable",
        body: "Lorsqu’une transaction convient aux deux parties, nous cherchons à en faire une relation d’approvisionnement régulière.",
      },
    ],
    workWithUs: "Travailler avec nous",
    audiences: [
      {
        title: "Fournisseurs",
        body: "Les fournisseurs agricoles intéressés peuvent présenter leurs produits et leurs capacités d’approvisionnement.",
        details: "Dites-nous ce que vous produisez ou fournissez, d’où cela provient, ainsi que les volumes et la documentation que vous pouvez proposer.",
        action: "Présenter vos produits",
        href: "/contact?inquiry=supplier#inquiry",
      },
      {
        title: "Acheteurs",
        body: "Les fabricants, transformateurs, importateurs et distributeurs peuvent nous soumettre leurs besoins d’approvisionnement.",
        details: "Indiquez-nous la matière première, la spécification, le volume, la destination et les délais visés.",
        action: "Soumettre un besoin",
        href: "/contact?inquiry=buyer#inquiry",
      },
    ],
  },
};

export async function generateMetadata() {
  const lang = await getLocale();
  return pageMetadata({ lang, title: copy[lang].title, description: copy[lang].description, path: "/sourcing-trade" });
}

export default async function SourcingPage() {
  const lang = await getLocale();
  const t = copy[lang];
  return (
    <PageTransition>
      <section className="wrap page-intro">
        <p className="type-eyebrow">{t.eyebrow}</p>
        <h1 className="type-title mt-4 max-w-[20ch]">{t.heading}</h1>
        <p className="mt-6 max-w-[42rem] lg:mt-8 type-lead text-ink">{t.lead}</p>
      </section>

      <Photo
        photo={photos.port}
        preload
        sizes="100vw"
        position="center 45%"
        className="aspect-[4/3] border-y border-line md:aspect-[21/9]"
      />

      <section className="wrap section grid gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <p className="type-eyebrow">{t.processEyebrow}</p>
          <h2 className="type-heading mt-4">{t.processHeading}</h2>
          <Photo
            photo={photos.cocoaSacks}
            sizes="40vw"
            className="mt-12 hidden aspect-square lg:block"
          />
        </div>
        <Steps items={t.stages} numbered />
      </section>

      <section className="border-t border-line bg-surface">
        <div className="wrap section grid gap-14 md:grid-cols-2 md:gap-0">
          {t.audiences.map(({ title, body, details, action, href }) => (
            <div
              key={title}
              className="flex flex-col items-start max-md:not-first:border-t max-md:not-first:border-line max-md:not-first:pt-12 md:not-first:border-l md:not-first:border-line md:not-first:pl-10 md:not-last:pr-10 lg:not-first:pl-20 lg:not-last:pr-20"
            >
              <p className="type-eyebrow">{t.workWithUs}</p>
              <h2 className="type-heading mt-4">{title}</h2>
              <p className="type-lead mt-5 max-w-[32rem] text-ink">{body}</p>
              <p className="type-body mt-3 mb-8 max-w-[32rem] text-muted">{details}</p>
              <ButtonLink href={localize(lang, href)} className="mt-auto max-sm:w-full">
                {action}
              </ButtonLink>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
