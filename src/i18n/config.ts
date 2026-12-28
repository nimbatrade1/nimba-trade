/** English pages keep the site's original addresses; French pages live under /fr. */
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A piece of text in every language. */
export type Text = Record<Locale, string>;

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);

export const languages: Record<Locale, { name: string; short: string; flag: string; og: string }> = {
  en: { name: "English", short: "EN", flag: "US", og: "en_US" },
  fr: { name: "Français", short: "FR", flag: "FR", og: "fr_FR" },
};

/** The address of a site path in a language: "/products" becomes "/fr/products" in French. */
export function localize(lang: Locale, href: string) {
  if (lang === defaultLocale || !href.startsWith("/")) return href;
  return href === "/" || /^\/[?#]/.test(href) ? `/fr${href.slice(1)}` : `/fr${href}`;
}

/**
 * The language of a path and the path without its language prefix. Accepts
 * the internal /en/... form too, which is what English pages are served from.
 */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  const match = /^\/(en|fr)(?=\/|$)/.exec(pathname);
  if (!match) return { lang: defaultLocale, path: pathname };
  return { lang: match[1] as Locale, path: pathname.slice(3) || "/" };
}
