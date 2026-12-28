import type { MetadataRoute } from "next";
import { legalNavigation, navigation, site } from "@/config/site";
import { localize, locales } from "@/i18n/config";
import { products } from "@/content/products";
import { languageAlternates } from "@/lib/metadata";

const absolute = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

/** Every page in English and French, each listing the other language. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map(({ href }) => href),
    ...products.map(({ slug }) => `/products/${slug}`),
    "/contact",
    ...legalNavigation.map(({ href }) => href),
  ];
  return locales.flatMap((lang) =>
    paths.map((path) => ({
      url: absolute(localize(lang, path)),
      alternates: {
        languages: Object.fromEntries(Object.entries(languageAlternates(path)).map(([key, href]) => [key, absolute(href)])),
      },
    })),
  );
}
