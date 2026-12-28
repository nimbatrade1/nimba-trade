export const inquiryTypes = ["sample", "bulk", "buyer", "supplier", "general"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

export const fieldNames = [
  "fullName",
  "company",
  "email",
  "country",
  "product",
  "volume",
  "message",
] as const;
export type FieldName = (typeof fieldNames)[number];

export type Field = {
  name: FieldName;
  label: string;
  kind: "text" | "email" | "product" | "textarea";
  required: boolean;
  maxLength: number;
  hint?: string;
  autoComplete?: string;
};

const person: Field[] = [
  { name: "fullName", label: "Full name", kind: "text", required: true, maxLength: 120, autoComplete: "name" },
  { name: "company", label: "Company name", kind: "text", required: true, maxLength: 160, autoComplete: "organization" },
  { name: "email", label: "Business email", kind: "email", required: true, maxLength: 200, autoComplete: "email" },
  { name: "country", label: "Country", kind: "text", required: true, maxLength: 100, autoComplete: "country-name" },
];

const message = (hint?: string): Field => ({
  name: "message",
  label: "Message",
  kind: "textarea",
  required: true,
  maxLength: 3000,
  hint,
});

const product: Field = {
  name: "product",
  label: "Product of interest",
  kind: "product",
  required: true,
  maxLength: 120,
};

const volume: Field = {
  name: "volume",
  label: "Estimated purchase volume",
  kind: "text",
  required: false,
  maxLength: 120,
  hint: "Include the unit and frequency, such as tonnes per month.",
};

/** Drives rendering, browser validation, server validation and the email. */
export const inquiryForms: Record<
  InquiryType,
  { title: string; label: string; description: string; submitLabel: string; fields: Field[] }
> = {
  sample: {
    title: "Sample request",
    label: "Sample",
    description: "Ask for a product sample to evaluate before you buy.",
    submitLabel: "Request a Sample",
    fields: [
      ...person,
      product,
      volume,
      message("Tell us the specification you need and where the sample should go."),
    ],
  },
  bulk: {
    title: "Bulk supply inquiry",
    label: "Bulk supply",
    description: "Discuss a one-off purchase or recurring supply.",
    submitLabel: "Send Bulk Inquiry",
    fields: [
      ...person,
      product,
      volume,
      message("Tell us the specification, destination and timing you need."),
    ],
  },
  buyer: {
    title: "Buyer inquiry",
    label: "Buyer",
    description:
      "For manufacturers, processors, importers and distributors with a sourcing requirement.",
    submitLabel: "Send Buyer Inquiry",
    fields: [
      ...person,
      product,
      volume,
      message("Tell us the specification, destination and timing you need."),
    ],
  },
  supplier: {
    title: "Supplier inquiry",
    label: "Supplier",
    description: "For agricultural suppliers and producers introducing their products.",
    submitLabel: "Send Supplier Inquiry",
    fields: [
      ...person,
      { ...product, label: "Product you supply" },
      {
        ...volume,
        label: "Supply capacity",
        hint: "Include the unit and period, such as tonnes per season.",
      },
      message("Tell us about the origin, quality documentation and export experience you have."),
    ],
  },
  general: {
    title: "General inquiry",
    label: "General",
    description: "For any other question.",
    submitLabel: "Send Message",
    fields: [
      ...person.map((f) => (f.name === "company" ? { ...f, required: false } : f)),
      message(),
    ],
  },
};
