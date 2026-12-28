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
import { localize, type Locale } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

const copy = {
  en: {
    home: "Home",
    products: "Products",
    eyebrow: "Commodity",
    overviewEyebrow: "Overview",
    overview: "Product overview",
    glance: "At a glance",
    suitedTo: "Suited to",
    origin: "Origin",
    grade: "Grade",
    pending: { origin: "origin", grade: "grade", specifications: "specifications" },
    pendingBody: "Confirmed for each lot and shared when you inquire. We publish only what we have verified.",
    samples: "Samples",
    samplesBody: "Ask for a sample with the form below. Availability depends on the lot.",
    bulk: "Bulk supply",
    bulkBody: "One-off purchases and recurring supply, agreed for each contract.",
    inquiryEyebrow: "Inquiry",
    inquireAbout: (name: string) => `Inquire about ${name.toLowerCase()}`,
    inquiryLead:
      "The more we know about your specification, destination and timing, the more useful our first reply will be.",
  },
  fr: {
    home: "Accueil",
    products: "Produits",
    eyebrow: "Matière première",
    overviewEyebrow: "Présentation",
    overview: "Présentation du produit",
    glance: "En bref",
    suitedTo: "Destiné aux",
    origin: "Origine",
    grade: "Grade",
    pending: { origin: "origine", grade: "grade", specifications: "spécifications" },
    pendingBody:
      "Confirmés pour chaque lot et communiqués lors de votre demande. Nous ne publions que ce que nous avons vérifié.",
    samples: "Échantillons",
    samplesBody: "Demandez un échantillon avec le formulaire ci-dessous. La disponibilité dépend du lot.",
    bulk: "Achat en gros",
    bulkBody: "Achats ponctuels et approvisionnement régulier, convenus pour chaque contrat.",
    inquiryEyebrow: "Demande",
    inquireAbout: (name: string) => `Demande concernant les ${name.toLowerCase()}`,
    inquiryLead:
      "Plus nous en savons sur vos spécifications, votre destination et vos délais, plus notre première réponse sera utile.",
  },
};

const findProduct = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return products.find((product) => product.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">): Promise<Metadata> {
  const lang = await getLocale();
  const product = await findProduct(params);
  return pageMetadata({
    lang,
    title: product[lang].search.title,
    description: product[lang].search.description,
    path: `/products/${product.slug}`,
  });
}

const sentenceList = (items: string[], lang: Locale) => {
  const text = new Intl.ListFormat(lang === "en" ? "en-GB" : lang).format(items);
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

function ProductDetails({ product, lang }: { product: Product; lang: Locale }) {
  const t = copy[lang];
  const { origins, grades, specifications } = product.verified;
  const pending = [
    origins.length === 0 && t.pending.origin,
    grades.length === 0 && t.pending.grade,
    specifications.length === 0 && t.pending.specifications,
  ].filter((item): item is string => Boolean(item));

  return (
    <dl className="reveal border border-line bg-card">
      <Detail term={t.suitedTo}>{sentenceList(product[lang].buyers, lang)}</Detail>
      {origins.length > 0 && <Detail term={t.origin}>{origins.join(", ")}</Detail>}
      {grades.length > 0 && <Detail term={t.grade}>{grades.join(", ")}</Detail>}
      {specifications.map(({ label, value }) => (
        <Detail key={label} term={label}>
          {value}
        </Detail>
      ))}
      {pending.length > 0 && <Detail term={sentenceList(pending, lang)}>{t.pendingBody}</Detail>}
      <Detail term={t.samples}>{t.samplesBody}</Detail>
      <Detail term={t.bulk}>{t.bulkBody}</Detail>
    </dl>
  );
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  const lang = await getLocale();
  const t = copy[lang];
  const product = await findProduct(params);
  const text = product[lang];
  const absolute = (path: string) => `${site.url}${localize(lang, path) === "/" ? "" : localize(lang, path)}`;

  return (
    <PageTransition>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t.home, item: absolute("/") },
            { "@type": "ListItem", position: 2, name: t.products, item: absolute("/products") },
            { "@type": "ListItem", position: 3, name: text.name, item: absolute(`/products/${product.slug}`) },
          ],
        }}
      />
      <section className="grid border-b border-line lg:grid-cols-2">
        <div className="flex flex-col justify-center px-[clamp(1.375rem,4vw,3rem)] pt-9 pb-14 lg:order-1 lg:px-16 lg:py-16 xl:px-24">
          <p className="type-eyebrow">{t.eyebrow}</p>
          <h1 className="type-title mt-4">{text.name}</h1>
          <p className="mt-5 max-w-[34rem] type-lead text-ink">{text.summary}</p>
          <div id="product-actions" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <InquiryLink href={inquiryHref(product, "sample", lang)}>{ui[lang].requestSample}</InquiryLink>
            <InquiryLink href={inquiryHref(product, "bulk", lang)} variant="outline">
              {ui[lang].discussBulk}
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
          <p className="type-eyebrow">{t.overviewEyebrow}</p>
          <h2 className="type-heading mt-4">{t.overview}</h2>
          <div className="mt-5 max-w-[38rem] space-y-4 type-lead text-ink">
            {text.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h3 className="type-eyebrow mt-10 mb-4 lg:mt-12">{t.glance}</h3>
          <ProductDetails product={product} lang={lang} />
        </div>
      </section>

      <section id="inquiry" tabIndex={-1} className="outline-none border-t border-line bg-surface">
        <div className="wrap section grid gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <p className="type-eyebrow">{t.inquiryEyebrow}</p>
            <h2 className="type-heading mt-4">{t.inquireAbout(text.name)}</h2>
            <p className="mt-6 max-w-[30rem] type-lead text-ink">{t.inquiryLead}</p>
          </div>
          <div>
            <InquirySwitcher types={["business"]} defaultProduct={product.en.name} />
          </div>
        </div>
      </section>

      <ProductActionBar sampleHref={inquiryHref(product, "sample", lang)} bulkHref={inquiryHref(product, "bulk", lang)} />
    </PageTransition>
  );
}
