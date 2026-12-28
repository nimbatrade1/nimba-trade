import { localize } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { ButtonLink } from "./button";

export async function ContactBand() {
  const lang = await getLocale();
  const t = ui[lang];
  return (
    <section className="border-t border-line bg-surface">
      <div className="wrap section grid gap-6 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div className="reveal">
          <p className="type-eyebrow">{t.band.eyebrow}</p>
          <h2 className="type-heading mt-4 max-w-[18ch]">{t.band.title}</h2>
        </div>
        <div className="reveal">
          <p className="type-lead max-w-[34rem] text-ink">{t.band.body}</p>
          <ButtonLink href={localize(lang, "/contact")} className="mt-8 max-sm:w-full">
            {t.contactTeam}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
