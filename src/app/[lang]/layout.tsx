import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { Intro } from "@/components/intro";
import { LocaleProvider } from "@/components/locale-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { indexingEnabled, site, socialLinks } from "@/config/site";
import { locales } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { themeColors, themeScript } from "@/lib/theme";
import "../globals.css";

const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], axes: ["opsz"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));
// Only the languages above exist; anything else in their place is not found.
export const dynamicParams = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return {
    metadataBase: new URL(site.url),
    title: site.name,
    description: site.description[lang],
    applicationName: site.name,
    robots: { index: indexingEnabled, follow: indexingEnabled },
    formatDetection: { telephone: false },
  };
}

// The default theme; a saved choice is applied before the first paint (src/lib/theme.ts).
export const viewport: Viewport = { themeColor: themeColors[site.theme], colorScheme: "dark light" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: new URL(site.logo.full, site.url).href,
    email: site.email,
    slogan: site.tagline,
    description: site.description[lang],
    knowsAbout: ["Cashew kernels", "Cocoa beans", "African agricultural commodities", "International commodity trading"],
    ...(socialLinks.length > 0 && { sameAs: socialLinks.map((link) => link.href) }),
  };

  return (
    <html
      lang={lang}
      data-theme={site.theme}
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${hanken.variable} antialiased`}
      suppressHydrationWarning // the theme script and intro.tsx change <html> before React starts
    >
      <body className="flex min-h-svh flex-col font-sans text-ink">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <LocaleProvider lang={lang}>
          <Intro />
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:px-5 focus:py-3 focus:text-on-gold"
          >
            {ui[lang].skip}
          </a>
          <SiteHeader />
          <main id="content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </LocaleProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

