/** Which form: buyers (the business inquiry) or suppliers introducing products. */
export const inquiryTypes = ["business", "supplier"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

export const requestTypes = [
  { value: "bulk", label: "Bulk supply / wholesale" },
  { value: "sample", label: "Request product samples" },
  { value: "sample-and-bulk", label: "Samples and bulk supply" },
  { value: "general", label: "General sourcing discussion" },
] as const;
export type RequestType = (typeof requestTypes)[number]["value"];

export const volumeUnits = [
  { value: "kg", label: "Kilograms (kg)" },
  { value: "MT", label: "Metric tons (MT)" },
  { value: "lbs", label: "Pounds (lbs)" },
  { value: "containers", label: "Containers" },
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
  label: string;
  kind: "text" | "email" | "phone" | "country" | "product" | "volume" | "choice" | "textarea";
  required: boolean;
  maxLength: number;
  hint?: string;
  autoComplete?: string;
};

export type FormSection = { title: string; fields: Field[] };

const contact: FormSection = {
  title: "Contact information",
  fields: [
    { name: "fullName", label: "Full name", kind: "text", required: true, maxLength: 120, autoComplete: "name" },
    { name: "company", label: "Company name", kind: "text", required: true, maxLength: 160, autoComplete: "organization" },
    { name: "email", label: "Business email", kind: "email", required: true, maxLength: 200, autoComplete: "email" },
    { name: "phone", label: "Phone / WhatsApp", kind: "phone", required: true, maxLength: 40, autoComplete: "tel-national" },
    { name: "country", label: "Country", kind: "country", required: true, maxLength: 2 },
  ],
};

/** Drives rendering, browser validation, server validation and the email. */
export const inquiryForms: Record<
  InquiryType,
  { title: string; label: string; description: string; submitLabel: string; sections: FormSection[] }
> = {
  business: {
    title: "Business inquiry",
    label: "Buyer inquiry",
    description: "For importers, distributors, wholesalers, manufacturers and procurement teams.",
    submitLabel: "Send Inquiry",
    sections: [
      contact,
      {
        title: "Product and sourcing requirements",
        fields: [
          { name: "product", label: "Product of interest", kind: "product", required: true, maxLength: 120 },
          { name: "volume", label: "Estimated purchase volume", kind: "volume", required: true, maxLength: 20 },
          { name: "requestType", label: "Inquiry type", kind: "choice", required: true, maxLength: 40 },
          {
            name: "message",
            label: "Additional message",
            kind: "textarea",
            required: false,
            maxLength: 3000,
            hint: "Specification, packing, destination or timing: anything that helps our first reply.",
          },
        ],
      },
    ],
  },
  supplier: {
    title: "Supplier inquiry",
    label: "Supplier",
    description: "For agricultural suppliers and producers introducing their products.",
    submitLabel: "Send Supplier Inquiry",
    sections: [
      contact,
      {
        title: "Your products",
        fields: [
          { name: "product", label: "Product you supply", kind: "product", required: true, maxLength: 120 },
          { name: "volume", label: "Supply capacity", kind: "volume", required: false, maxLength: 20, hint: "Per season or per year." },
          {
            name: "message",
            label: "Message",
            kind: "textarea",
            required: true,
            maxLength: 3000,
            hint: "Tell us about the origin, quality documentation and export experience you have.",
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
