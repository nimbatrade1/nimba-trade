"use client";

import { createContext, useContext, type ReactNode } from "react";
import { defaultLocale, type Locale } from "@/i18n/config";

const LocaleContext = createContext<Locale>(defaultLocale);

/** Gives Client Components the language of the page. */
export function LocaleProvider({ lang, children }: { lang: Locale; children: ReactNode }) {
  return <LocaleContext value={lang}>{children}</LocaleContext>;
}

export const useLocale = () => useContext(LocaleContext);
