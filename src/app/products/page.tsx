import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { ContactBand } from "@/components/contact-band";
import { Photo } from "@/components/photo";
import { PageTransition, ProductPhotoTransition } from "@/components/transitions";
import { inquiryHref, products } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Cashew Kernels and Cocoa Beans",
  description:
    "Whole cashew kernels and cocoa beans for international buyers, sourced from African origins. Request a sample or discuss bulk supply.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <PageTransition>
      <section className="wrap page-intro">
        <p className="type-eyebrow">Commodities</p>
        <h1 className="type-title mt-4">Our products</h1>
        <p className="mt-6 max-w-[38rem] type-lead text-ink">
          We begin with two commodities, cashew kernels and cocoa beans. Request a sample of either, or tell
          us about the volume you need.
        </p>
      </section>

      {products.map((product, index) => (
        <section key={product.slug} className="border-t border-line">
          <div className="grid lg:grid-cols-2">
            <ProductPhotoTransition slug={product.slug}>
              <Photo
                photo={product.photo}
                preload={index === 0}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[4/3] lg:aspect-auto lg:min-h-[40rem]"
              />
            </ProductPhotoTransition>
            <div className="reveal flex flex-col justify-center px-[clamp(1.375rem,4vw,3rem)] pt-8 pb-14 lg:px-16 lg:py-16 xl:px-24">
              <h2 className="type-heading">
                <Link href={`/products/${product.slug}`} className="inline-flex min-h-11 items-center decoration-gold decoration-1 underline-offset-8 hover:underline">
                  {product.name}
                </Link>
              </h2>
              <p className="mt-4 max-w-[34rem] type-lead text-ink">{product.overview[0]}</p>
              <p className="mt-4 max-w-[34rem] type-body text-muted">
                Origin, grade and specifications are confirmed for each lot.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <ButtonLink href={inquiryHref(product, "sample")}>Request a Sample</ButtonLink>
                <ButtonLink href={inquiryHref(product, "bulk")} variant="outline">
                  Discuss Bulk Supply
                </ButtonLink>
              </div>
              <Link
                href={`/products/${product.slug}`}
                className="mt-4 inline-flex min-h-11 items-center self-start text-ink underline decoration-gold underline-offset-4 hover:decoration-ink"
              >
                View {product.name.toLowerCase()}
              </Link>
            </div>
          </div>
        </section>
      ))}

      <ContactBand />
    </PageTransition>
  );
}
