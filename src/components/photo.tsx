import Image from "next/image";
import type { SitePhoto } from "@/content/images";

/** Fills its frame. The parent sets the aspect ratio through className. */
export function Photo({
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
  return (
    <div className={`relative overflow-hidden bg-surface ${preload ? "" : "reveal-photo"} ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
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
