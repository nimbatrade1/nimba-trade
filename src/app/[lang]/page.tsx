import { ButtonLink } from "@/components/button";
import { JsonLd } from "@/components/json-ld";
import { ProductSplit } from "@/components/product-split";
import { PageTransition } from "@/components/transitions";
import { site } from "@/config/site";
import { localize } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { pageMetadata } from "@/lib/metadata";

const description = {
  en: "International trading company for African agricultural commodities. We source cashew kernels and cocoa beans for manufacturers, processors, importers and distributors.",
  fr: "Société de négoce international de matières premières agricoles africaines. Nous recherchons des amandes de cajou et des fèves de cacao pour les fabricants, transformateurs, importateurs et distributeurs.",
};

export async function generateMetadata() {
  const lang = await getLocale();
  return pageMetadata({ lang, description: description[lang], path: "/" });
}

export default async function HomePage() {
  const lang = await getLocale();
  const t = ui[lang];
  return (
    <PageTransition>
      <JsonLd
        data={{
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          inLanguage: ["en", "fr"],
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <ProductSplit />

      <section className="wrap section grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-20">
        <h1 className="type-hero max-w-[7em]">{site.tagline}</h1>
        <div>
          <p className="max-w-[26ch] font-display text-[1.375rem] leading-snug tracking-[-0.008em] md:text-[1.625rem]">
            {site.proposition[lang]}
          </p>
          <p className="type-lead mt-4 max-w-[33rem]">{site.description[lang]}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <ButtonLink href={localize(lang, "/products")}>{t.exploreProducts}</ButtonLink>
            <ButtonLink href={localize(lang, "/contact")} variant="outline">
              {t.contactTeam}
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
