import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { ContactBand } from "@/components/contact-band";
import { Photo } from "@/components/photo";
import { PageTransition, ProductPhotoTransition } from "@/components/transitions";
import { inquiryHref, productHref, products } from "@/content/products";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  en: {
    title: "Cashew Kernels and Cocoa Beans",
    description:
      "Whole cashew kernels and cocoa beans for international buyers, sourced from African origins. Request a sample or discuss bulk supply.",
    eyebrow: "Commodities",
    heading: "Our products",
    lead: "We begin with two commodities, cashew kernels and cocoa beans. Request a sample of either, or tell us about the volume you need.",
    confirmed: "Origin, grade and specifications are confirmed for each lot.",
    view: (name: string) => `View ${name.toLowerCase()}`,
  },
  fr: {
    title: "Amandes de cajou et fèves de cacao",
    description:
      "Amandes de cajou entières et fèves de cacao d’origines africaines pour les acheteurs internationaux. Demandez un échantillon ou parlons d’un achat en gros.",
    eyebrow: "Matières premières",
    heading: "Nos produits",
    lead: "Nous commençons par deux matières premières : les amandes de cajou et les fèves de cacao. Demandez un échantillon de l’une ou l’autre, ou indiquez-nous le volume dont vous avez besoin.",
    confirmed: "L’origine, le grade et les spécifications sont confirmés pour chaque lot.",
    view: (name: string) => `Voir les ${name.toLowerCase()}`,
  },
};

export async function generateMetadata() {
  const lang = await getLocale();
  return pageMetadata({ lang, title: copy[lang].title, description: copy[lang].description, path: "/products" });
}

export default async function ProductsPage() {
  const lang = await getLocale();
  const t = copy[lang];
  return (
    <PageTransition>
      <section className="wrap page-intro">
        <p className="type-eyebrow">{t.eyebrow}</p>
        <h1 className="type-title mt-4">{t.heading}</h1>
        <p className="mt-6 max-w-[38rem] type-lead text-ink">{t.lead}</p>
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
                <Link href={productHref(product, lang)} className="inline-flex min-h-11 items-center decoration-gold decoration-1 underline-offset-8 hover:underline">
                  {product[lang].name}
                </Link>
              </h2>
              <p className="mt-4 max-w-[34rem] type-lead text-ink">{product[lang].overview[0]}</p>
              <p className="mt-4 max-w-[34rem] type-body text-muted">{t.confirmed}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <ButtonLink href={inquiryHref(product, "sample", lang)}>{ui[lang].requestSample}</ButtonLink>
                <ButtonLink href={inquiryHref(product, "bulk", lang)} variant="outline">
                  {ui[lang].discussBulk}
                </ButtonLink>
              </div>
              <Link
                href={productHref(product, lang)}
                className="mt-4 inline-flex min-h-11 items-center self-start text-ink underline decoration-gold underline-offset-4 hover:decoration-ink"
              >
                {t.view(product[lang].name)}
              </Link>
            </div>
          </div>
        </section>
      ))}

      <ContactBand />
    </PageTransition>
  );
}
