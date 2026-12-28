import type { MetadataRoute } from "next";
import { legalNavigation, navigation, site } from "@/config/site";
import { products } from "@/content/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navigation.map(({ href }) => href),
    ...products.map(({ slug }) => `/products/${slug}`),
    "/contact",
    ...legalNavigation.map(({ href }) => href),
  ].map((path) => ({ url: path === "/" ? site.url : `${site.url}${path}` }));
}
