import { ButtonLink } from "@/components/button";
import { Photo } from "@/components/photo";
import { Steps } from "@/components/steps";
import { PageTransition } from "@/components/transitions";
import { photos } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Sourcing and Trade Process",
  description:
    "How we approach supplier identification, specifications, quality documentation, commercial negotiation and shipment coordination for African commodities.",
  path: "/sourcing-trade",
});

const stages = [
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
];

const audiences = [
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
];

export default function SourcingPage() {
  return (
    <PageTransition>
      <section className="wrap page-intro">
        <p className="type-eyebrow">Sourcing &amp; trade</p>
        <h1 className="type-title mt-4 max-w-[20ch]">A structured approach to agricultural sourcing.</h1>
        <p className="mt-6 max-w-[42rem] lg:mt-8 type-lead text-ink">
          Commodity trade depends on clear requirements, honest documentation and people who follow through.
          This is how we approach each opportunity.
        </p>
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
          <p className="type-eyebrow">Process</p>
          <h2 className="type-heading mt-4">From requirement to supply</h2>
          <Photo
            photo={photos.cocoaSacks}
            sizes="40vw"
            className="mt-12 hidden aspect-square lg:block"
          />
        </div>
        <Steps items={stages} numbered />
      </section>

      <section className="border-t border-line bg-surface">
        <div className="wrap section grid gap-14 md:grid-cols-2 md:gap-0">
          {audiences.map(({ title, body, details, action, href }) => (
            <div
              key={title}
              className="flex flex-col items-start max-md:not-first:border-t max-md:not-first:border-line max-md:not-first:pt-12 md:not-first:border-l md:not-first:border-line md:not-first:pl-10 md:not-last:pr-10 lg:not-first:pl-20 lg:not-last:pr-20"
            >
              <p className="type-eyebrow">Work with us</p>
              <h2 className="type-heading mt-4">{title}</h2>
              <p className="type-lead mt-5 max-w-[32rem] text-ink">{body}</p>
              <p className="type-body mt-3 mb-8 max-w-[32rem] text-muted">{details}</p>
              <ButtonLink href={href} className="mt-auto max-sm:w-full">
                {action}
              </ButtonLink>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
