import { ButtonLink } from "@/components/button";
import { JsonLd } from "@/components/json-ld";
import { ProductSplit } from "@/components/product-split";
import { PageTransition } from "@/components/transitions";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  description:
    "International trading company for African agricultural commodities. We source cashew kernels and cocoa beans for manufacturers, processors, importers and distributors.",
  path: "/",
});

export default function HomePage() {
  return (
    <PageTransition>
      <JsonLd
        data={{
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <ProductSplit />

      <section className="wrap section grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-20">
        <h1 className="type-hero max-w-[7em]">{site.tagline}</h1>
        <div>
          <p className="max-w-[26ch] font-display text-[1.375rem] leading-snug tracking-[-0.008em] md:text-[1.625rem]">
            {site.proposition}
          </p>
          <p className="type-lead mt-4 max-w-[33rem]">{site.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <ButtonLink href="/products">Explore Our Products</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact Our Team
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
