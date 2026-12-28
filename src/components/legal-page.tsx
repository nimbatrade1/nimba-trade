import type { ReactNode } from "react";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { PageTransition } from "./transitions";

export async function LegalPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  const lang = await getLocale();
  return (
    <PageTransition>
      <article className="wrap pt-[clamp(3.25rem,2rem+5vw,6.5rem)] pb-20 lg:pb-32">
        <h1 className="type-title">{title}</h1>
        {updated && <p className="mt-5 text-muted">{ui[lang].lastUpdated} {updated}</p>}
        <div className="mt-8 max-w-[42rem] lg:mt-12 type-body text-ink [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-4 [&_a:hover]:decoration-ink [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:tracking-[-0.01em] [&_h2]:text-ink [&_p]:mt-4">
          {children}
        </div>
      </article>
    </PageTransition>
  );
}
