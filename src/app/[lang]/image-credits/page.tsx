import Image from "next/image";
import { LegalPage } from "@/components/legal-page";
import { photos, suppliedBy, type SitePhoto } from "@/content/images";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  en: {
    title: "Image Credits",
    description: "Photographers and licences for the images used on this website.",
    intro:
      "These images illustrate the commodities and sector we work in. The licensed photographs do not show our own facilities, staff, suppliers or stock. Images have been resized, and some are cropped or digitally altered.",
  },
  fr: {
    title: "Crédits photos",
    description: "Photographes et licences des images utilisées sur ce site.",
    intro:
      "Ces images illustrent les matières premières et le secteur dans lequel nous travaillons. Les photographies sous licence ne montrent pas nos propres installations, notre personnel, nos fournisseurs ni nos stocks. Les images ont été redimensionnées, et certaines ont été recadrées ou retouchées numériquement.",
  },
};

export async function generateMetadata() {
  const lang = await getLocale();
  return pageMetadata({ lang, title: copy[lang].title, description: copy[lang].description, path: "/image-credits" });
}

/** Titles, authors and licences stay exactly as their licences require. */
export default async function ImageCreditsPage() {
  const lang = await getLocale();
  return (
    <LegalPage title={copy[lang].title}>
      <p>{copy[lang].intro}</p>
      <ul className="mt-9 border-b border-line">
        {Object.values<SitePhoto>(photos).map(({ src, credit }) => (
          <li key={credit.title} className="grid grid-cols-[6rem_1fr] items-center gap-6 border-t border-line py-5">
            <Image src={src} alt="" sizes="96px" className="aspect-[4/3] w-24 object-cover" />
            <div>
              {credit.source ? (
                <a href={credit.source} className="inline-block py-1">
                  {credit.title}
                </a>
              ) : (
                <span className="inline-block py-1">{credit.title}</span>
              )}
              <span className="block">
                {credit.author === suppliedBy.en ? suppliedBy[lang] : credit.author}
                {credit.license && ", "}
                {credit.licenseUrl ? (
                  <a href={credit.licenseUrl} className="inline-block py-1 whitespace-nowrap">
                    {credit.license}
                  </a>
                ) : (
                  credit.license
                )}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </LegalPage>
  );
}
