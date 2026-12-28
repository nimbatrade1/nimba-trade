import { lang } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "./config";

/** The language of the page being rendered. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return isLocale(value) ? value : defaultLocale;
}
