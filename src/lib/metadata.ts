import type { Metadata } from "next";
import { site } from "@/config/site";

/** Page metadata with matching canonical, Open Graph and Twitter values. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | African Cashew and Cocoa Trading`;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
