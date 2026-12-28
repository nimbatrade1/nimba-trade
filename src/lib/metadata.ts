import type { Metadata } from "next";
import { site } from "@/config/site";
import { languages, localize, locales, type Locale } from "@/i18n/config";

const defaultTitles: Record<Locale, string> = {
  en: `${site.name} | Cashew Kernel and Cocoa Bean Supplier`,
  fr: `${site.name} | Fournisseur d’amandes de cajou et de fèves de cacao`,
};

/** Every language version of a page, for search engines. `path` is the English path. */
export const languageAlternates = (path: string) => ({
  ...Object.fromEntries(locales.map((lang) => [lang, localize(lang, path)])),
  "x-default": path,
});

/** Page metadata with matching canonical, language, Open Graph and Twitter values. */
export function pageMetadata({
  lang,
  title,
  description,
  path,
}: {
  lang: Locale;
  title?: string;
  description: string;
  /** The English path; the French one is derived from it. */
  path: string;
}): Metadata {
  const fullTitle = !title ? defaultTitles[lang] : title.includes(site.name) ? title : `${title} | ${site.name}`;
  const url = localize(lang, path);
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: languages[lang].og,
      alternateLocale: locales.filter((other) => other !== lang).map((other) => languages[other].og),
      url,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
