import { isPossiblePhoneNumber, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/min";
import { countryByCode } from "@/content/countries";
import {
  defaultVolumeUnit,
  formFields,
  inquiryForms,
  inquiryTypes,
  requestTypes,
  volumeUnits,
  type FieldName,
  type InquiryType,
} from "@/content/inquiries";
import { productOptions } from "@/content/products";

export type InquiryValues = Partial<Record<FieldName, string>>;
export type InquiryErrors = Partial<Record<FieldName, string>>;

const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:".]{2,}$/;

export const isInquiryType = (value: unknown): value is InquiryType =>
  inquiryTypes.includes(value as InquiryType);

const text = (data: FormData, name: string) => {
  const raw = data.get(name);
  return typeof raw === "string" ? raw.trim() : "";
};

/** "20", "1,500" and "2.5" are fine; the unit is chosen separately. */
const parseVolume = (value: string) => {
  const number = Number(value.replace(/[,\s]/g, ""));
  return Number.isFinite(number) && number > 0 && number < 1e9 ? number : null;
};

const phoneNumber = (value: string, country: string) =>
  parsePhoneNumberFromString(value, value.startsWith("+") ? undefined : (country as CountryCode));

/** Runs in the browser for quick feedback and again on the server. */
export function validateInquiry(type: InquiryType, data: FormData) {
  const values: InquiryValues = {};
  const errors: InquiryErrors = {};

  for (const field of formFields(type)) {
    const value = text(data, field.name);
    values[field.name] = value;

    if (field.kind === "phone") values.phoneCountry = text(data, "phoneCountry");
    if (field.kind === "volume") {
      const unit = text(data, "volumeUnit");
      values.volumeUnit = volumeUnits.some((option) => option.value === unit) ? unit : defaultVolumeUnit;
    }

    if (!value) {
      if (!field.required) continue;
      errors[field.name] =
        field.kind === "product"
          ? "Select a product."
          : field.kind === "country"
            ? "Select your country."
            : field.kind === "choice"
              ? "Choose an inquiry type."
              : field.kind === "volume"
                ? "Enter an estimated volume."
                : field.kind === "phone"
                  ? "Enter a phone or WhatsApp number."
                : `Enter your ${field.label.toLowerCase()}.`;
    } else if (value.length > field.maxLength) {
      errors[field.name] = `Use ${field.maxLength} characters or fewer.`;
    } else if (field.kind === "email" && !EMAIL.test(value)) {
      errors[field.name] = "Enter a valid email address, such as name@company.com.";
    } else if (field.kind === "product" && !productOptions.includes(value)) {
      errors[field.name] = "Select a product from the list.";
    } else if (field.kind === "country" && !countryByCode.has(value)) {
      errors[field.name] = "Select your country from the list.";
    } else if (field.kind === "choice" && !requestTypes.some((option) => option.value === value)) {
      errors[field.name] = "Choose an inquiry type.";
    } else if (field.kind === "volume" && parseVolume(value) === null) {
      errors[field.name] = "Enter the volume as a number, such as 20.";
    } else if (field.kind === "phone") {
      const country = values.phoneCountry ?? "";
      if (!countryByCode.has(country) && !value.startsWith("+")) {
        errors.phone = "Choose the country code for this number.";
      } else if (!isPossiblePhoneNumber(value, value.startsWith("+") ? undefined : (country as CountryCode))) {
        errors.phone = "Enter a valid number for the selected country code.";
      }
    }
  }

  return { values, errors, valid: Object.keys(errors).length === 0 };
}

const singleLine = (value: string) => value.replace(/[\r\n\t]+/g, " ");

/** The email's subject and plain-text body. Run only on validated values. */
export function formatInquiry(type: InquiryType, values: InquiryValues) {
  const form = inquiryForms[type];
  const request = requestTypes.find((option) => option.value === values.requestType)?.label;
  const subject = singleLine(
    [form.title, request, values.product, values.company || values.fullName].filter(Boolean).join(" | "),
  );

  const shown = (name: FieldName, value: string) => {
    if (name === "country") return countryByCode.get(value)?.name ?? value;
    if (name === "requestType") return request ?? value;
    if (name === "volume") return `${value} ${values.volumeUnit ?? defaultVolumeUnit}`;
    if (name === "phone") {
      const number = phoneNumber(value, values.phoneCountry ?? "");
      return number ? `${number.formatInternational()}${number.country ? ` (${number.country})` : ""}` : value;
    }
    return value;
  };

  const lines = formFields(type)
    .filter((field) => values[field.name])
    .map((field) =>
      field.kind === "textarea"
        ? `\n${field.label}:\n${values[field.name]}`
        : `${field.label}: ${singleLine(shown(field.name, values[field.name]!))}`,
    );
  return { subject, text: lines.join("\n") };
}
