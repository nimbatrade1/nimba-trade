import type { Text } from "@/i18n/config";

/**
 * Single source of truth for the brand.
 *
 * The name is subject to trademark clearance. To rebrand, change the values
 * here and replace the logo files in `public/` and the icons in `src/app/`
 * (`favicon.ico`, `icon.png`, `apple-icon.png`). Nothing else in the codebase hard-codes
 * the brand.
 */
export const site = {
  name: "Nimba Trade Group",
  /** Company name set beside the logo, which contains no lettering itself. */
  wordmark: { primary: "Nimba Trade", secondary: "Group" },
  /**
   * Official logo, with the solid black backdrop of the supplied file removed.
   * The untouched original is in src/assets/brand/. `header` is the smaller
   * file used on the page; `full` is the large version.
   */
  logo: {
    header: "/nimba-trade-group-logo-header.png",
    full: "/nimba-trade-group-logo.png",
    width: 531,
    height: 240,
  },
  /** Default colour theme: "black" or "light". Visitors can switch in the menu. */
  theme: "black" as Theme,
  /** The brand slogan, in English on every language version. */
  tagline: "Africa to the world.",
  proposition: {
    en: "Connecting African Agricultural Supply with Global Markets.",
    fr: "Relier l’offre agricole africaine aux marchés mondiaux.",
  } as Text,
  description: {
    en: "Nimba Trade Group sources and coordinates agricultural commodities for international manufacturers, processors, importers and distributors.",
    fr: "Nimba Trade Group approvisionne et coordonne des matières premières agricoles pour des fabricants, transformateurs, importateurs et distributeurs internationaux.",
  } as Text,
  url: "https://nimbatrade.com",
  displayDomain: "NimbaTrade.com",
  email: "trade@NimbaTrade.com",
  copyrightYear: 2026,
  /** Add a profile URL once the account exists. Null entries are not rendered. */
  social: {
    LinkedIn: null,
    Instagram: null,
  } as Record<string, string | null>,
} as const;

export type Theme = "black" | "light";

export const socialLinks = Object.entries(site.social).flatMap(([label, href]) =>
  href ? [{ label, href }] : [],
);

/**
 * The site stays out of search results until SITE_INDEXING=true is set in the
 * deployment environment (see README, "Going live").
 */
export const indexingEnabled = process.env.SITE_INDEXING === "true";

/** Paths are in English; use localize() from @/i18n/config to link to them. */
export const navigation: { label: Text; href: string }[] = [
  { label: { en: "Home", fr: "Accueil" }, href: "/" },
  { label: { en: "Products", fr: "Produits" }, href: "/products" },
  { label: { en: "About Us", fr: "À propos" }, href: "/about" },
  { label: { en: "Sourcing & Trade", fr: "Approvisionnement" }, href: "/sourcing-trade" },
];

export const legalNavigation: { label: Text; href: string }[] = [
  { label: { en: "Privacy Policy", fr: "Confidentialité" }, href: "/privacy" },
  { label: { en: "Terms of Use", fr: "Conditions d’utilisation" }, href: "/terms" },
  { label: { en: "Image Credits", fr: "Crédits photos" }, href: "/image-credits" },
];
