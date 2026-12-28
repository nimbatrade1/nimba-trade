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
  /** Colour theme for the whole site: "black" or "light". */
  theme: "black" as "black" | "light",
  tagline: "Africa to the world.",
  proposition: "Connecting African Agricultural Supply with Global Markets.",
  description:
    "Nimba Trade Group sources and coordinates agricultural commodities for international manufacturers, processors, importers and distributors.",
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

export const socialLinks = Object.entries(site.social).flatMap(([label, href]) =>
  href ? [{ label, href }] : [],
);

/**
 * The site stays out of search results until SITE_INDEXING=true is set in the
 * deployment environment (see README, "Going live").
 */
export const indexingEnabled = process.env.SITE_INDEXING === "true";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Sourcing & Trade", href: "/sourcing-trade" },
] as const;

export const legalNavigation = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Image Credits", href: "/image-credits" },
] as const;
