import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { Intro } from "@/components/intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { indexingEnabled, site, socialLinks } from "@/config/site";
import "./globals.css";

const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], axes: ["opsz"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
  applicationName: site.name,
  robots: { index: indexingEnabled, follow: indexingEnabled },
  formatDetection: { telephone: false },
};

export const viewport: Viewport =
  site.theme === "black"
    ? { themeColor: "#0a0a09", colorScheme: "dark" }
    : { themeColor: "#faf9f6", colorScheme: "light" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: new URL(site.logo.full, site.url).href,
  email: site.email,
  slogan: site.tagline,
  description: site.description,
  knowsAbout: ["Cashew kernels", "Cocoa beans", "African agricultural commodities", "International commodity trading"],
  ...(socialLinks.length > 0 && { sameAs: socialLinks.map((link) => link.href) }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={site.theme}
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${hanken.variable} antialiased`}
      suppressHydrationWarning // intro.tsx adds data-intro before React starts
    >
      <body className="flex min-h-svh flex-col font-sans text-ink">
        <Intro />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:px-5 focus:py-3 focus:text-on-gold"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
