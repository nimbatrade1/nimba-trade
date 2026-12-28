import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { InquiryLink } from "@/components/inquiry-link";
import { InquirySwitcher } from "@/components/inquiry-switcher";
import { Photo } from "@/components/photo";
import { PageTransition, ProductPhotoTransition } from "@/components/transitions";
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
    title: product.name,
    description: `${product.summary} Request a sample or discuss bulk supply.`,
    path: `/products/${product.slug}`,
  });
}

const sentenceList = (items: string[]) => {
  const text = new Intl.ListFormat("en-GB").format(items);
  return text.charAt(0).toUpperCase() + text.slice(1);
};

function Detail({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid items-baseline gap-x-8 gap-y-1.5 border-t border-line py-5 md:grid-cols-[12rem_1fr]">
      <dt className="type-sub text-ink">{term}</dt>
      <dd className="type-body text-muted ">{children}</dd>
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
    <dl className="border-b border-line">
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
          Confirmed for the actual lot and shared when you inquire. We do not publish details that we have not
          verified.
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
      <section className="grid border-b border-line lg:grid-cols-2">
        <div className="flex flex-col justify-center px-[clamp(1.375rem,4vw,3rem)] pt-9 pb-14 lg:order-1 lg:px-16 lg:py-16 xl:px-24">
          <h1 className="type-title">{product.name}</h1>
          <p className="mt-5 max-w-[34rem] type-lead text-ink">{product.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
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
        <div>
          <h2 className="type-heading">Product overview</h2>
          <div className="mt-5 mb-9 max-w-[38rem] space-y-4 lg:mb-12 type-lead text-ink">
            {product.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ProductDetails product={product} />
        </div>
      </section>

      <section id="inquiry" tabIndex={-1} className="outline-none border-t border-line bg-surface">
        <div className="wrap section grid gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <h2 className="type-heading">Inquire about {product.name.toLowerCase()}</h2>
            <p className="mt-6 max-w-[30rem] type-lead text-ink">
              The more we know about your specification, destination and timing, the more useful our first
              reply will be.
            </p>
          </div>
          <div>
            <InquirySwitcher
              types={["bulk", "sample"]}
              legend="What would you like to do?"
              defaultProduct={product.name}
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
