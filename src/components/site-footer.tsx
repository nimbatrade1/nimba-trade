import Link from "next/link";
import type { ReactNode } from "react";
import { legalNavigation, navigation, site, socialLinks } from "@/config/site";
import { productHref, products } from "@/content/products";
import { localize } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { BrandMark } from "./brand-mark";

const linkClass = "inline-flex min-h-10 items-center text-ink transition-colors hover:text-gold-text lg:min-h-9";

const Label = ({ children }: { children: ReactNode }) => <span className="link-line pb-0.5">{children}</span>;

function Column({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h2 className="type-eyebrow">{title}</h2>
      <ul className="mt-3">{children}</ul>
    </div>
  );
}

export async function SiteFooter() {
  const lang = await getLocale();
  const t = ui[lang];
  return (
    <footer data-theme="charcoal" className="type-small border-t border-line bg-card text-ink">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-[1fr_1fr_1.4fr] lg:grid-cols-[2fr_1fr_1fr_1.4fr] lg:py-20">
        <div className="col-span-full lg:col-span-1">
          <BrandMark large />
          <p className="mt-3 font-display text-base tracking-[0.04em] text-ink uppercase lg:mt-4 lg:text-lg">{site.tagline}</p>
        </div>

        <Column title={t.company}>
          {[...navigation, { label: { en: "Contact", fr: "Contact" }, href: "/contact" }].map(({ label, href }) => (
            <li key={href}>
              <Link href={localize(lang, href)} className={linkClass}>
                <Label>{label[lang]}</Label>
              </Link>
            </li>
          ))}
        </Column>

        <Column title={t.commodities}>
          {products.map((product) => (
            <li key={product.slug}>
              <Link href={productHref(product, lang)} className={linkClass}>
                <Label>{product[lang].name}</Label>
              </Link>
            </li>
          ))}
        </Column>

        <Column title={t.contact} className="max-md:col-span-full">
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              <Label>{site.email}</Label>
            </a>
          </li>
          <li>
            <a href={site.url} className={linkClass}>
              <Label>{site.displayDomain}</Label>
            </a>
          </li>
          {socialLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href} rel="noopener noreferrer" target="_blank" className={linkClass}>
                <Label>{label}</Label>
              </a>
            </li>
          ))}
        </Column>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-1 py-5 text-[0.8125rem] text-ink/75 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. {t.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {legalNavigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={localize(lang, href)} className={linkClass}>
                  <Label>{label[lang]}</Label>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
