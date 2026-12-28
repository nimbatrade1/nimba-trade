import { ViewTransition, type ReactNode } from "react";

/** Wrap the content of every page in this, so that moving between pages fades. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

/** Marks a product's main photo, so it moves to its place on the next page. Use once per product per page. */
export function ProductPhotoTransition({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`product-photo-${slug}`} share="product-photo" default="none">
      {children}
    </ViewTransition>
  );
}
