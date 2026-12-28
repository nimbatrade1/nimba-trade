import Image from "next/image";
import Link from "next/link";
import { productHref, products } from "@/content/products";
import { getLocale } from "@/i18n/server";
import { ui } from "@/i18n/ui";
import { ProductPhotoTransition } from "./transitions";

/**
 * Home page opening: the products fill the first screen together, side by side
 * on wide screens and stacked on phones, in the order of `products`.
 * svh keeps both visible while the phone browser's toolbars are showing.
 */
export async function ProductSplit() {
  const lang = await getLocale();
  const t = ui[lang];
  return (
    <section
      aria-label={t.ourProducts}
      className="grid max-sm:auto-rows-[max(14rem,calc((100svh-4rem)/2))] sm:h-[calc(100svh-4rem)] sm:min-h-80 sm:grid-cols-2 lg:h-[calc(100svh-5rem)]"
    >
      {products.map((product) => (
        <Link
          key={product.slug}
          href={productHref(product, lang)}
          className="group relative isolate flex items-end justify-center overflow-hidden bg-night text-center text-ivory focus-visible:-outline-offset-4"
        >
          <ProductPhotoTransition slug={product.slug}>
            <Image
              src={product.photo.src}
              alt={product.photo.alt[lang]}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 64rem) 76vw, (min-width: 40rem) 100vw, 115vw"
              className="intro-photo -z-20 object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
          </ProductPhotoTransition>
          <span className="absolute inset-x-0 bottom-0 -z-10 h-[max(50%,15rem)] bg-linear-to-t from-night/90 via-night/60 via-50% to-transparent" />
          <span className="px-5 pb-5 sm:pb-8 lg:pb-14">
            <h2 className="type-title max-sm:text-[2.25rem]!">{product[lang].name}</h2>
            <span className="mt-1 inline-flex min-h-11 items-center text-base underline decoration-gold decoration-1 underline-offset-8 group-hover:decoration-ivory sm:mt-3">
              {t.explore(product[lang].shortName)}
            </span>
          </span>
        </Link>
      ))}
    </section>
  );
}
