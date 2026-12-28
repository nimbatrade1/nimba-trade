import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { PageTransition } from "@/components/transitions";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageTransition>
      <section className="wrap section">
        <h1 className="type-title">Page not found</h1>
        <p className="mt-6 max-w-[34rem] type-lead text-ink">
          This page does not exist or has moved. You can look at our products or contact us.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/products">Explore Our Products</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact Our Team
          </ButtonLink>
        </div>
      </section>
    </PageTransition>
  );
}
