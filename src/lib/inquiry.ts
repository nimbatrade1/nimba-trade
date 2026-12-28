import {
  fieldNames,
  inquiryForms,
  inquiryTypes,
  type FieldName,
  type InquiryType,
} from "@/content/inquiries";
import { productOptions } from "@/content/products";

export type InquiryValues = Partial<Record<FieldName, string>>;
export type InquiryErrors = Partial<Record<FieldName, string>>;

const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:".]{2,}$/;

export const isInquiryType = (value: unknown): value is InquiryType =>
  inquiryTypes.includes(value as InquiryType);

/** Runs in the browser for quick feedback and again on the server. */
export function validateInquiry(type: InquiryType, data: FormData) {
  const values: InquiryValues = {};
  const errors: InquiryErrors = {};

  for (const field of inquiryForms[type].fields) {
    const raw = data.get(field.name);
    const value = typeof raw === "string" ? raw.trim() : "";
    values[field.name] = value;

    if (!value) {
      if (field.required)
        errors[field.name] =
          field.kind === "product" ? "Select a product." : `Enter your ${field.label.toLowerCase()}.`;
    } else if (value.length > field.maxLength) {
      errors[field.name] = `Use ${field.maxLength} characters or fewer.`;
    } else if (field.kind === "email" && !EMAIL.test(value)) {
      errors[field.name] = "Enter a valid email address, such as name@company.com.";
    } else if (field.kind === "product" && !productOptions.includes(value)) {
      errors[field.name] = "Select a product from the list.";
    }
  }

  return { values, errors, valid: Object.keys(errors).length === 0 };
}

const singleLine = (value: string) => value.replace(/[\r\n\t]+/g, " ");

export function formatInquiry(type: InquiryType, values: InquiryValues) {
  const form = inquiryForms[type];
  const subject = singleLine(
    [form.title, values.product, values.company || values.fullName].filter(Boolean).join(" | "),
  );
  const labels = Object.fromEntries(form.fields.map((f) => [f.name, f.label]));
  const text = fieldNames
    .filter((name) => values[name])
    .map((name) =>
      name === "message"
        ? `\n${labels[name]}:\n${values[name]}`
        : `${labels[name]}: ${singleLine(values[name]!)}`,
    )
    .join("\n");
  return { subject, text };
}
