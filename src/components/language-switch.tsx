"use client";

import { usePathname } from "next/navigation";
import { languages, localize, locales, splitLocale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Flag } from "./flag";
import { useLocale } from "./locale-provider";

/** Links to the English and French versions of the current page, each with its flag. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const lang = useLocale();
  const { path } = splitLocale(usePathname());

  return (
    <nav aria-label={ui[lang].language} className={`flex items-center ${className}`}>
      {locales.map((locale) => {
        const active = locale === lang;
        return (
          <a
            key={locale}
            href={localize(locale, path)}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? "true" : undefined}
            // Phones show the two flags without their codes, to leave room for the name and menu.
            className={`flex min-h-11 items-center gap-1.5 px-1.5 text-[0.8125rem] font-semibold tracking-[0.08em] transition-colors sm:px-2 ${
              active ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            <span
              className={`flex border-b-2 py-1 transition-opacity sm:border-0 sm:py-0 ${
                active ? "border-gold" : "border-transparent opacity-60"
              }`}
            >
              <Flag code={languages[locale].flag} eager />
            </span>
            <span className={`border-b pb-px max-sm:hidden ${active ? "border-gold" : "border-transparent"}`}>{languages[locale].short}</span>
            <span className="sr-only">{languages[locale].name}</span>
          </a>
        );
      })}
    </nav>
  );
}
