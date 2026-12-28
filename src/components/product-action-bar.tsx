"use client";

import { useEffect, useState } from "react";
import { ui } from "@/i18n/ui";
import { InquiryLink } from "./inquiry-link";
import { useLocale } from "./locale-provider";

/**
 * Phones only: keeps the two inquiry buttons at the bottom of the screen once
 * the ones under the product title have scrolled away, and hides them again
 * while the inquiry form is on screen.
 */
export function ProductActionBar({ sampleHref, bulkHref }: { sampleHref: string; bulkHref: string }) {
  const t = ui[useLocale()];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const actions = document.getElementById("product-actions");
    const form = document.getElementById("inquiry");
    if (!actions || !form) return;
    const seen = { actions: true, form: false };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === actions) seen.actions = entry.isIntersecting || entry.boundingClientRect.top > 0;
        if (entry.target === form) seen.form = entry.isIntersecting;
      }
      setVisible(!seen.actions && !seen.form);
    });
    observer.observe(actions);
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-[clamp(1.375rem,4vw,3rem)] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-[translate,opacity] duration-300 sm:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="grid grid-cols-2 gap-3">
        <InquiryLink href={sampleHref} size="compact" className="w-full px-3! text-[0.9375rem]! whitespace-nowrap">
          {t.barSample}
        </InquiryLink>
        <InquiryLink href={bulkHref} size="compact" variant="outline" className="w-full px-3! text-[0.9375rem]! whitespace-nowrap">
          {t.barBulk}
        </InquiryLink>
      </div>
    </div>
  );
}
