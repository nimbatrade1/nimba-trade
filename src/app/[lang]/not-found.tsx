import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { PageTransition } from "@/components/transitions";
import { localize } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";

export async function generateMetadata(): Promise<Metadata> {
  return { title: ui[await getLocale()].notFound.title };
}

export default async function NotFound() {
  const lang = await getLocale();
  const t = ui[lang];
  return (
    <PageTransition>
      <section className="wrap section">
        <h1 className="type-title">{t.notFound.title}</h1>
        <p className="mt-6 max-w-[34rem] type-lead text-ink">{t.notFound.body}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={localize(lang, "/products")}>{t.exploreProducts}</ButtonLink>
          <ButtonLink href={localize(lang, "/contact")} variant="outline">
            {t.contactTeam}
          </ButtonLink>
        </div>
      </section>
    </PageTransition>
  );
}
