import { ButtonLink } from "@/components/button";
import { ContactBand } from "@/components/contact-band";
import { Photo } from "@/components/photo";
import { Steps } from "@/components/steps";
import { PageTransition } from "@/components/transitions";
import { site } from "@/config/site";
import { photos } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Nimba Trade Group | African Agricultural Commodities",
  description: `${site.name} is a B2B trading company connecting African agricultural commodities, beginning with cashew kernels and cocoa beans, with international buyers.`,
  path: "/about",
});

const principles = [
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
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="wrap page-intro">
        <p className="type-eyebrow">About us</p>
        <h1 className="type-title mt-4 max-w-[22ch]">A bridge between African agriculture and global markets.</h1>
        <p className="mt-6 max-w-[42rem] lg:mt-8 type-lead text-ink">
          {site.name} is an agricultural commodities sourcing and trading company. Our purpose is to connect
          African agricultural supply with the international businesses that need it.
        </p>
      </section>

      <Photo
        photo={photos.cocoaPods}
        preload
        sizes="100vw"
        className="aspect-[4/3] border-y border-line md:aspect-[21/9]"
      />

      <section className="wrap section grid gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <p className="type-eyebrow">Principles</p>
          <h2 className="type-heading mt-4">How we work</h2>
        </div>
        <Steps items={principles} />
      </section>

      <section className="border-t border-line">
        <div className="wrap section grid items-center gap-9 md:gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <p className="type-eyebrow">Focus</p>
            <h2 className="type-heading mt-4">Cashew and cocoa first.</h2>
            <div className="mt-6 max-w-[34rem] space-y-4 type-lead text-ink">
              <p>
                We are starting with cashew kernels and cocoa beans. Concentrating on two commodities lets us
                learn what buyers need and develop the right supplier relationships for each.
              </p>
              <p>
                Over time, we intend to expand into additional agricultural categories. If you buy or supply
                another African commodity, we would still like to hear from you.
              </p>
            </div>
            <ButtonLink href="/products" variant="outline" className="mt-8">
              Explore Our Products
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
