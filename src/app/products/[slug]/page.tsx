import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { InquiryLink } from "@/components/inquiry-link";
import { JsonLd } from "@/components/json-ld";
import { InquirySwitcher } from "@/components/inquiry-switcher";
import { Photo } from "@/components/photo";
import { ProductActionBar } from "@/components/product-action-bar";
import { PageTransition, ProductPhotoTransition } from "@/components/transitions";
import { site } from "@/config/site";
import { inquiryHref, products, type Product } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

const findProduct = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return products.find((product) => product.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await findProduct(params);
  return pageMetadata({
    title: product.search.title,
    description: product.search.description,
    path: `/products/${product.slug}`,
  });
}

const sentenceList = (items: string[]) => {
  const text = new Intl.ListFormat("en-GB").format(items);
  return text.charAt(0).toUpperCase() + text.slice(1);
};

function Detail({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-1.5 px-5 py-4 not-first:border-t not-first:border-line sm:px-6 md:grid-cols-[11rem_1fr] md:items-baseline md:py-5">
      <dt className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{term}</dt>
      <dd className="type-body text-ink">{children}</dd>
    </div>
  );
}

function ProductDetails({ product }: { product: Product }) {
  const { origins, grades, specifications } = product.verified;
  const pending = [
    origins.length === 0 && "origin",
    grades.length === 0 && "grade",
    specifications.length === 0 && "specifications",
  ].filter((item): item is string => Boolean(item));

  return (
    <dl className="reveal border border-line bg-card">
      <Detail term="Suited to">{sentenceList(product.buyers)}</Detail>
      {origins.length > 0 && <Detail term="Origin">{origins.join(", ")}</Detail>}
      {grades.length > 0 && <Detail term="Grade">{grades.join(", ")}</Detail>}
      {specifications.map(({ label, value }) => (
        <Detail key={label} term={label}>
          {value}
        </Detail>
      ))}
      {pending.length > 0 && (
        <Detail term={sentenceList(pending)}>
          Confirmed for each lot and shared when you inquire. We publish only what we have verified.
        </Detail>
      )}
      <Detail term="Samples">Ask for a sample with the form below. Availability depends on the lot.</Detail>
      <Detail term="Bulk supply">One-off purchases and recurring supply, agreed for each contract.</Detail>
    </dl>
  );
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await findProduct(params);

  return (
    <PageTransition>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
            { "@type": "ListItem", position: 3, name: product.name, item: `${site.url}/products/${product.slug}` },
          ],
        }}
      />
      <section className="grid border-b border-line lg:grid-cols-2">
        <div className="flex flex-col justify-center px-[clamp(1.375rem,4vw,3rem)] pt-9 pb-14 lg:order-1 lg:px-16 lg:py-16 xl:px-24">
          <p className="type-eyebrow">Commodity</p>
          <h1 className="type-title mt-4">{product.name}</h1>
          <p className="mt-5 max-w-[34rem] type-lead text-ink">{product.summary}</p>
          <div id="product-actions" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <InquiryLink href={inquiryHref(product, "sample")}>Request a Sample</InquiryLink>
            <InquiryLink href={inquiryHref(product, "bulk")} variant="outline">
              Discuss Bulk Supply
            </InquiryLink>
          </div>
        </div>
        <ProductPhotoTransition slug={product.slug}>
          <Photo
            photo={product.photo}
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] max-lg:order-first lg:aspect-auto lg:min-h-[42rem]"
          />
        </ProductPhotoTransition>
      </section>

      <section className="wrap section grid gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <Photo
          photo={product.secondaryPhoto}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="aspect-[4/5] max-lg:order-last max-lg:aspect-square"
        />
        <div className="reveal">
          <p className="type-eyebrow">Overview</p>
          <h2 className="type-heading mt-4">Product overview</h2>
          <div className="mt-5 max-w-[38rem] space-y-4 type-lead text-ink">
            {product.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h3 className="type-eyebrow mt-10 mb-4 lg:mt-12">At a glance</h3>
          <ProductDetails product={product} />
        </div>
      </section>

      <section id="inquiry" tabIndex={-1} className="outline-none border-t border-line bg-surface">
        <div className="wrap section grid gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <p className="type-eyebrow">Inquiry</p>
            <h2 className="type-heading mt-4">Inquire about {product.name.toLowerCase()}</h2>
            <p className="mt-6 max-w-[30rem] type-lead text-ink">
              The more we know about your specification, destination and timing, the more useful our first
              reply will be.
            </p>
          </div>
          <div>
            <InquirySwitcher types={["business"]} defaultProduct={product.name} />
          </div>
        </div>
      </section>

      <ProductActionBar sampleHref={inquiryHref(product, "sample")} bulkHref={inquiryHref(product, "bulk")} />
    </PageTransition>
  );
}
