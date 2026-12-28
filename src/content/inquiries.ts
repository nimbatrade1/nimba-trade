import type { Text } from "@/i18n/config";

/** Which form: buyers (the business inquiry) or suppliers introducing products. */
export const inquiryTypes = ["business", "supplier"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

export const requestTypes = [
  { value: "bulk", label: { en: "Bulk supply / wholesale", fr: "Achat en gros" } },
  { value: "sample", label: { en: "Request product samples", fr: "Demande d’échantillons" } },
  { value: "sample-and-bulk", label: { en: "Samples and bulk supply", fr: "Échantillons et achat en gros" } },
  { value: "general", label: { en: "General sourcing discussion", fr: "Discussion générale sur l’approvisionnement" } },
] as const;
export type RequestType = (typeof requestTypes)[number]["value"];

export const volumeUnits = [
  { value: "kg", label: { en: "Kilograms (kg)", fr: "Kilogrammes (kg)" } },
  { value: "MT", label: { en: "Metric tons (MT)", fr: "Tonnes métriques (t)" } },
  { value: "lbs", label: { en: "Pounds (lbs)", fr: "Livres (lbs)" } },
  { value: "containers", label: { en: "Containers", fr: "Conteneurs" } },
] as const;
export const defaultVolumeUnit = "MT";

export const fieldNames = [
  "requestType",
  "fullName",
  "company",
  "email",
  "phone",
  "phoneCountry",
  "country",
  "product",
  "volume",
  "volumeUnit",
  "message",
] as const;
export type FieldName = (typeof fieldNames)[number];

/**
 * `phone` also sends `phoneCountry` (the dialing code's country), and
 * `volume` also sends `volumeUnit`.
 */
export type Field = {
  name: FieldName;
  label: Text;
  kind: "text" | "email" | "phone" | "country" | "product" | "volume" | "choice" | "textarea";
  required: boolean;
  maxLength: number;
  hint?: Text;
  autoComplete?: string;
};

export type FormSection = { title: Text; fields: Field[] };

const contact: FormSection = {
  title: { en: "Contact information", fr: "Coordonnées" },
  fields: [
    { name: "fullName", label: { en: "Full name", fr: "Nom complet" }, kind: "text", required: true, maxLength: 120, autoComplete: "name" },
    { name: "company", label: { en: "Company name", fr: "Nom de l’entreprise" }, kind: "text", required: true, maxLength: 160, autoComplete: "organization" },
    { name: "email", label: { en: "Business email", fr: "E-mail professionnel" }, kind: "email", required: true, maxLength: 200, autoComplete: "email" },
    { name: "phone", label: { en: "Phone / WhatsApp", fr: "Téléphone / WhatsApp" }, kind: "phone", required: true, maxLength: 40, autoComplete: "tel-national" },
    { name: "country", label: { en: "Country", fr: "Pays" }, kind: "country", required: true, maxLength: 2 },
  ],
};

/** Drives rendering, browser validation, server validation and the email. */
export const inquiryForms: Record<
  InquiryType,
  { title: Text; label: Text; description: Text; submitLabel: Text; sections: FormSection[] }
> = {
  business: {
    title: { en: "Business inquiry", fr: "Demande commerciale" },
    label: { en: "Buyer inquiry", fr: "Demande d’achat" },
    description: {
      en: "For importers, distributors, wholesalers, manufacturers and procurement teams.",
      fr: "Pour les importateurs, distributeurs, grossistes, fabricants et services achats.",
    },
    submitLabel: { en: "Send Inquiry", fr: "Envoyer la demande" },
    sections: [
      contact,
      {
        title: { en: "Product and sourcing requirements", fr: "Produit et besoins d’approvisionnement" },
        fields: [
          { name: "product", label: { en: "Product of interest", fr: "Produit recherché" }, kind: "product", required: true, maxLength: 120 },
          { name: "volume", label: { en: "Estimated purchase volume", fr: "Volume d’achat estimé" }, kind: "volume", required: true, maxLength: 20 },
          { name: "requestType", label: { en: "Inquiry type", fr: "Type de demande" }, kind: "choice", required: true, maxLength: 40 },
          {
            name: "message",
            label: { en: "Additional message", fr: "Message complémentaire" },
            kind: "textarea",
            required: false,
            maxLength: 3000,
            hint: {
              en: "Specification, packing, destination or timing: anything that helps our first reply.",
              fr: "Spécification, conditionnement, destination ou délais : tout ce qui nous aide à bien vous répondre.",
            },
          },
        ],
      },
    ],
  },
  supplier: {
    title: { en: "Supplier inquiry", fr: "Demande fournisseur" },
    label: { en: "Supplier", fr: "Fournisseur" },
    description: {
      en: "For agricultural suppliers and producers introducing their products.",
      fr: "Pour les fournisseurs et producteurs agricoles qui présentent leurs produits.",
    },
    submitLabel: { en: "Send Supplier Inquiry", fr: "Envoyer la demande fournisseur" },
    sections: [
      contact,
      {
        title: { en: "Your products", fr: "Vos produits" },
        fields: [
          { name: "product", label: { en: "Product you supply", fr: "Produit fourni" }, kind: "product", required: true, maxLength: 120 },
          {
            name: "volume",
            label: { en: "Supply capacity", fr: "Capacité d’approvisionnement" },
            kind: "volume",
            required: false,
            maxLength: 20,
            hint: { en: "Per season or per year.", fr: "Par saison ou par an." },
          },
          {
            name: "message",
            label: { en: "Message", fr: "Message" },
            kind: "textarea",
            required: true,
            maxLength: 3000,
            hint: {
              en: "Tell us about the origin, quality documentation and export experience you have.",
              fr: "Parlez-nous de l’origine, de la documentation qualité et de votre expérience à l’export.",
            },
          },
        ],
      },
    ],
  },
};

export const formFields = (type: InquiryType) => inquiryForms[type].sections.flatMap((section) => section.fields);

/**
 * Buttons around the site link to ?inquiry=… . Old values (buyer, general)
 * still open the right form.
 */
export function inquiryFromUrl(value: string | null): { type: InquiryType; request?: RequestType } {
  if (value === "supplier") return { type: "supplier" };
  const request = requestTypes.find((option) => option.value === value)?.value;
  return { type: "business", request };
}
