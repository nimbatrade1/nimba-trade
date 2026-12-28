import { photos, type SitePhoto } from "./images";

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  overview: string[];
  buyers: string[];
  photo: SitePhoto;
  secondaryPhoto: SitePhoto;
  /**
   * Publish a fact only when documentation for an actual lot confirms it.
   * Empty lists are not shown as facts: the product page says that the detail
   * is confirmed per lot instead.
   */
  verified: {
    origins: string[];
    /** Cashew: add "W320" only once the actual lot is confirmed. */
    grades: string[];
    specifications: { label: string; value: string }[];
  };
};

/** Listed in display order: cashew kernels always come first. To add a commodity, add an entry. Pages, navigation and forms follow. */
export const products: Product[] = [
  {
    slug: "cashew-kernels",
    name: "Cashew Kernels",
    shortName: "Cashews",
    summary:
      "Whole cashew kernels for food manufacturers, processors, importers and wholesale buyers.",
    overview: [
      "We source whole cashew kernels and coordinate supply for food manufacturers, processors, importers and wholesale distributors.",
      "Tell us the grade, packing and volume you work with. We look for supply that fits, then share the documentation available for the lot under discussion.",
    ],
    buyers: ["food manufacturers", "cashew processors", "importers", "wholesale distributors"],
    photo: photos.cashewKernels,
    secondaryPhoto: photos.cashewFruit,
    verified: { origins: [], grades: [], specifications: [] },
  },
  {
    slug: "cocoa-beans",
    name: "Cocoa Beans",
    shortName: "Cocoa",
    summary:
      "Cocoa beans sourced from African origins for international cocoa processors, manufacturers and commodity buyers.",
    overview: [
      "We source cocoa beans from African origins and coordinate supply for buyers who process, manufacture or trade cocoa internationally.",
      "Each inquiry starts with your requirement. We look for supply that fits it, then share the documentation available for the lot under discussion.",
    ],
    buyers: ["cocoa processors", "food manufacturers", "commodity buyers"],
    photo: photos.cocoaBeans,
    secondaryPhoto: photos.cocoaHands,
    verified: { origins: [], grades: [], specifications: [] },
  },
];

export const productOptions = [...products.map((p) => p.name), "Other commodity"];

export const inquiryHref = (product: Product, type: "sample" | "bulk") =>
  `/products/${product.slug}?inquiry=${type}#inquiry`;
