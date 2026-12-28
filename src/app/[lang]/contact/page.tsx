import { InquirySwitcher } from "@/components/inquiry-switcher";
import { PageTransition } from "@/components/transitions";
import { site, socialLinks } from "@/config/site";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  en: {
    title: "Contact Us | Cashew and Cocoa Inquiries",
    description: `Contact ${site.name} about sourcing requirements, product samples, bulk supply or supplying African agricultural commodities.`,
    eyebrow: "Contact",
    heading: "Contact us",
    lead: "Choose the inquiry that fits, or write to us directly.",
    email: "Email",
    website: "Website",
    visit: (label: string) => `Visit our ${label} page`,
    forms: "Inquiry forms",
    legend: "Are you buying or supplying?",
  },
  fr: {
    title: "Contactez-nous | Demandes cajou et cacao",
    description: `Contactez ${site.name} pour vos besoins d’approvisionnement, vos demandes d’échantillons, vos achats en gros, ou pour proposer des matières premières agricoles africaines.`,
    eyebrow: "Contact",
    heading: "Contactez-nous",
    lead: "Choisissez le type de demande qui vous correspond, ou écrivez-nous directement.",
    email: "E-mail",
    website: "Site web",
    visit: (label: string) => `Voir notre page ${label}`,
    forms: "Formulaires de demande",
    legend: "Vous achetez ou vous fournissez ?",
  },
};

export async function generateMetadata() {
  const lang = await getLocale();
  return pageMetadata({ lang, title: copy[lang].title, description: copy[lang].description, path: "/contact" });
}

const linkClass = "inline-flex min-h-11 items-center text-lg text-ink underline decoration-gold underline-offset-8 hover:decoration-ink";

export default async function ContactPage() {
  const t = copy[await getLocale()];
  return (
    <PageTransition>
      <div className="wrap grid gap-12 pt-[clamp(3.25rem,2rem+5vw,6.5rem)] pb-20 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:pb-32">
        <div>
          <p className="type-eyebrow">{t.eyebrow}</p>
          <h1 className="type-title mt-4">{t.heading}</h1>
          <p className="mt-4 max-w-[30rem] lg:mt-6 type-lead text-ink">{t.lead}</p>

          <div className="mt-8 border-t border-line pt-7 lg:mt-12">
            <p className="type-sub">{site.name}</p>
            <p className="mt-1 font-display text-lg tracking-[0.02em] text-ink uppercase">{site.tagline}</p>
            <dl className="mt-6 grid gap-x-8 gap-y-3 sm:max-lg:grid-cols-2">
              <div>
                <dt className="type-small text-muted">{t.email}</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="type-small text-muted">{t.website}</dt>
                <dd>
                  <a href={site.url} className={linkClass}>
                    {site.displayDomain}
                  </a>
                </dd>
              </div>
              {socialLinks.map(({ label, href }) => (
                <div key={label}>
                  <dt className="type-small text-muted">{label}</dt>
                  <dd>
                    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {t.visit(label)}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <section id="inquiry" aria-label={t.forms} className="border-line max-md:border-t max-md:pt-10 md:border md:bg-card md:p-10 lg:p-12">
          <InquirySwitcher types={["business", "supplier"]} legend={t.legend} />
        </section>
      </div>
    </PageTransition>
  );
}
