import { NextResponse, type NextRequest } from "next/server";

/**
 * Pages live under app/[lang]. English keeps the site's original addresses
 * (/products), served from /en/... without changing the URL; French pages are
 * at /fr/... . English pages declare the plain address as canonical.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (/^\/(en|fr)(\/|$)/.test(pathname)) return;
  return NextResponse.rewrite(new URL(`/en${pathname === "/" ? "" : pathname}${search}`, request.url));
}

export const config = {
  // Everything except Next.js internals, the social image and files (any path with a dot:
  // images, flags, icons, robots.txt, sitemap.xml).
  matcher: ["/((?!_next/|opengraph-image|.*\\.).*)"],
};
