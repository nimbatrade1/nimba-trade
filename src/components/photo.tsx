import Image from "next/image";
import type { SitePhoto } from "@/content/images";
import { getLocale } from "@/i18n/server";

/** Fills its frame. The parent sets the aspect ratio through className. */
export async function Photo({
  photo,
  sizes,
  className = "",
  position,
  preload = false,
}: {
  photo: SitePhoto;
  sizes: string;
  className?: string;
  position?: string;
  preload?: boolean;
}) {
  const lang = await getLocale();
  return (
    <div className={`relative overflow-hidden bg-surface ${preload ? "" : "reveal-photo"} ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt[lang]}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
