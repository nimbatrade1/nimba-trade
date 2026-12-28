import { localize, type Locale } from "@/i18n/config";
import { photos, type SitePhoto } from "./images";

export type ProductText = {
  name: string;
  /** Ends "Explore …" on the home page. */
  shortName: string;
  summary: string;
  overview: string[];
  buyers: string[];
  /** Search result title and description. Same facts as the page, in the words buyers search with. */
  search: { title: string; description: string };
};

export type Product = Record<Locale, ProductText> & {
  slug: string;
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
    en: {
      name: "Cashew Kernels",
      shortName: "Cashews",
      summary: "Whole cashew kernels for food manufacturers, processors, importers and wholesale buyers.",
      overview: [
        "We source whole cashew kernels and coordinate supply for food manufacturers, processors, importers and wholesale distributors.",
        "Tell us the grade, packing and volume you work with. We look for supply that fits, then share the documentation available for the lot under discussion.",
      ],
      buyers: ["food manufacturers", "cashew processors", "importers", "wholesale distributors"],
      search: {
        title: "Bulk Cashew Kernel Supplier",
        description:
          "Bulk whole cashew kernels for food manufacturers, processors, importers and wholesale buyers. Grade and documentation confirmed for each lot. Request a sample.",
      },
    },
    fr: {
      name: "Amandes de cajou",
      shortName: "le cajou",
      summary:
        "Amandes de cajou entières pour les fabricants agroalimentaires, transformateurs, importateurs et acheteurs grossistes.",
      overview: [
        "Nous recherchons des amandes de cajou entières et coordonnons l’approvisionnement de fabricants agroalimentaires, transformateurs, importateurs et distributeurs grossistes.",
        "Indiquez-nous le grade, le conditionnement et le volume qui vous conviennent. Nous recherchons une offre adaptée, puis partageons la documentation disponible pour le lot concerné.",
      ],
      buyers: ["fabricants agroalimentaires", "transformateurs de cajou", "importateurs", "distributeurs grossistes"],
      search: {
        title: "Fournisseur d’amandes de cajou en gros",
        description:
          "Amandes de cajou entières en gros pour fabricants agroalimentaires, transformateurs, importateurs et grossistes. Grade et documentation confirmés pour chaque lot. Demandez un échantillon.",
      },
    },
    photo: photos.cashewKernels,
    secondaryPhoto: photos.cashewFruit,
    verified: { origins: [], grades: [], specifications: [] },
  },
  {
    slug: "cocoa-beans",
    en: {
      name: "Cocoa Beans",
      shortName: "Cocoa",
      summary:
        "Cocoa beans sourced from African origins for international cocoa processors, manufacturers and commodity buyers.",
      overview: [
        "We source cocoa beans from African origins and coordinate supply for buyers who process, manufacture or trade cocoa internationally.",
        "Each inquiry starts with your requirement. We look for supply that fits it, then share the documentation available for the lot under discussion.",
      ],
      buyers: ["cocoa processors", "food manufacturers", "commodity buyers"],
      search: {
        title: "African Cocoa Bean Supplier",
        description:
          "Cocoa beans from African origins for international processors, manufacturers and commodity buyers. Documentation confirmed for each lot. Request a sample.",
      },
    },
    fr: {
      name: "Fèves de cacao",
      shortName: "le cacao",
      summary:
        "Fèves de cacao d’origines africaines pour les transformateurs de cacao, fabricants et acheteurs de matières premières internationaux.",
      overview: [
        "Nous recherchons des fèves de cacao d’origines africaines et coordonnons l’approvisionnement d’acheteurs qui transforment, fabriquent ou négocient le cacao à l’international.",
        "Chaque demande part de votre besoin. Nous recherchons une offre adaptée, puis partageons la documentation disponible pour le lot concerné.",
      ],
      buyers: ["transformateurs de cacao", "fabricants agroalimentaires", "acheteurs de matières premières"],
      search: {
        title: "Fournisseur de fèves de cacao africaines",
        description:
          "Fèves de cacao d’origines africaines pour transformateurs, fabricants et acheteurs de matières premières internationaux. Documentation confirmée pour chaque lot. Demandez un échantillon.",
      },
    },
    photo: photos.cocoaBeans,
    secondaryPhoto: photos.cocoaHands,
    verified: { origins: [], grades: [], specifications: [] },
  },
];

const otherCommodity = { en: "Other commodity", fr: "Autre matière première" };

/** Values the product field submits: the English names, whatever the page language. */
export const productOptions = [...products.map((p) => p.en.name), otherCommodity.en];

/** The name of a product option in a language. */
export const productLabel = (value: string, lang: Locale) =>
  value === otherCommodity.en ? otherCommodity[lang] : (products.find((p) => p.en.name === value)?.[lang].name ?? value);

export const productHref = (product: Product, lang: Locale) => localize(lang, `/products/${product.slug}`);

export const inquiryHref = (product: Product, type: "sample" | "bulk", lang: Locale) =>
  localize(lang, `/products/${product.slug}?inquiry=${type}#inquiry`);
