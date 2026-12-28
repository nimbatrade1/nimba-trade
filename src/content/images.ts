import type { StaticImageData } from "next/image";
import { site } from "@/config/site";
import cashewFruit from "@/assets/images/cashew-fruit-nimba.jpg";
import cashewKernels from "@/assets/images/cashew-kernels-nimba.jpg";
import cashewTree from "@/assets/images/cashew-tree.jpg";
import cocoaBeans from "@/assets/images/cocoa-beans-nimba.jpg";
import cocoaDrying from "@/assets/images/cocoa-drying.jpg";
import cocoaFarm from "@/assets/images/cocoa-farm.jpg";
import cocoaHands from "@/assets/images/cocoa-hands-nimba.jpg";
import cocoaPods from "@/assets/images/cocoa-pods.jpg";
import cocoaSacks from "@/assets/images/cocoa-sacks.jpg";
import port from "@/assets/images/port.jpg";

export type SitePhoto = {
  src: StaticImageData;
  alt: string;
  credit: {
    title: string;
    author: string;
    /** Absent for images the company supplied itself. */
    license?: string;
    licenseUrl?: string;
    source?: string;
  };
};

const supplied = { author: `Supplied by ${site.name}` };

const ccBySa4 = {
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

/**
 * Every image is listed on /image-credits, which the Creative Commons licences
 * require. An edited version of a licensed photo keeps its original credit. When replacing a photo with the company's own, update its credit.
 */
export const photos = {
  cashewKernels: {
    src: cashewKernels,
    alt: "Close-up of whole ivory cashew kernels piled together against a black background",
    credit: { title: "Cashew kernels", ...supplied },
  },
  cashewFruit: {
    src: cashewFruit,
    alt: "Red and orange cashew apples on the tree, each with a raw cashew nut hanging beneath",
    credit: {
      title: "Cashew fruit on the tree, Benin (digitally altered)",
      author: "Saogou",
      ...ccBySa4,
      source:
        "https://commons.wikimedia.org/wiki/File:Fruit_d%27acajou_sur_un_arbre_au_B%C3%A9nin.jpg",
    },
  },
  cashewTree: {
    src: cashewTree,
    alt: "An orange cashew apple on the tree with its raw nut hanging beneath",
    credit: {
      title: "Cashew apple and raw nut, Benin",
      author: "Saogou",
      ...ccBySa4,
      source:
        "https://commons.wikimedia.org/wiki/File:Fruit_d%27acajou_sur_un_arbre_au_B%C3%A9nin.....jpg",
    },
  },
  cocoaBeans: {
    src: cocoaBeans,
    alt: "Close-up of dried cocoa beans in deep browns piled together against a black background",
    credit: { title: "Cocoa beans", ...supplied },
  },
  cocoaHands: {
    src: cocoaHands,
    alt: "Two cupped hands holding dried cocoa beans above more beans scattered on a dark surface",
    credit: {
      title: "Hands holding cocoa beans (digitally altered)",
      author: "Pablo Merchán Montes",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Hands_holding_cocoa_beans.jpg",
    },
  },
  cocoaPods: {
    src: cocoaPods,
    alt: "A heap of harvested yellow and orange cocoa pods",
    credit: {
      title: "Ripe cocoa pods, Ghana",
      author: "U.S. Department of Agriculture",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:20151118-OSEC-UNK-2935_(23904959686).jpg",
    },
  },
  cocoaDrying: {
    src: cocoaDrying,
    alt: "An open hand holding cocoa beans above a wide bed of beans drying in the sun",
    credit: {
      title: "Cocoa beans drying in the sun",
      author: "Irene Scott / AusAID",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Medium_close_up_image_of_David_Kebu_Jnr_holding_cocoa_beans_drying_in_the_sun._(10703178735).jpg",
    },
  },
  cocoaFarm: {
    src: cocoaFarm,
    alt: "Two ripe cocoa pods growing on the trunk of a tree in a shaded cocoa farm",
    credit: {
      title: "Cocoa pods on the tree, Côte d'Ivoire",
      author: "Numerik-3325",
      ...ccBySa4,
      source:
        "https://commons.wikimedia.org/wiki/File:Cacao-realisatrice-mansita-konate-wiki-loves-africa-cote-divoire-fan-club-1.jpg",
    },
  },
  cocoaSacks: {
    src: cocoaSacks,
    alt: "Filled jute sacks of cocoa stacked high in a warehouse",
    credit: {
      title: "Bagged cocoa in a warehouse (cropped)",
      author: "Ei'eke",
      ...ccBySa4,
      source: "https://commons.wikimedia.org/wiki/File:Bagging_Cocoa_seeds.jpg",
    },
  },
  port: {
    src: port,
    alt: "Container ships and cranes on the horizon beyond the surf at a West African port",
    credit: {
      title: "Container ships at the port of Lomé, Togo",
      author: "Brendertogo",
      ...ccBySa4,
      source: "https://commons.wikimedia.org/wiki/File:Container_ships_at_Lome_port.jpg",
    },
  },
} satisfies Record<string, SitePhoto>;
