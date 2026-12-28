import Image from "next/image";
import { LegalPage } from "@/components/legal-page";
import { photos, type SitePhoto } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Image Credits",
  description: "Photographers and licences for the images used on this website.",
  path: "/image-credits",
});

export default function ImageCreditsPage() {
  return (
    <LegalPage title="Image Credits">
      <p>
        These images illustrate the commodities and sector we work in. The licensed photographs do not show our own
        facilities, staff, suppliers or stock. Images have been resized, and some are cropped or digitally altered.
      </p>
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
                {credit.author}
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
