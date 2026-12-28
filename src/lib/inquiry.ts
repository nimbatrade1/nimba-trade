import { isPossiblePhoneNumber, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/min";
import { countryByCode, countryName } from "@/content/countries";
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
import { productLabel, productOptions } from "@/content/products";
import { languages, type Locale } from "@/i18n/config";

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

const messages = {
  en: {
    product: "Select a product.",
    country: "Select your country.",
    choice: "Choose an inquiry type.",
    volume: "Enter an estimated volume.",
    phone: "Enter a phone or WhatsApp number.",
    missing: (label: string) => `Enter your ${label.toLowerCase()}.`,
    tooLong: (max: number) => `Use ${max} characters or fewer.`,
    email: "Enter a valid email address, such as name@company.com.",
    productList: "Select a product from the list.",
    countryList: "Select your country from the list.",
    volumeNumber: "Enter the volume as a number, such as 20.",
    dialCode: "Choose the country code for this number.",
    phoneInvalid: "Enter a valid number for the selected country code.",
  },
  fr: {
    product: "Choisissez un produit.",
    country: "Choisissez votre pays.",
    choice: "Choisissez un type de demande.",
    volume: "Indiquez un volume estimé.",
    phone: "Indiquez un numéro de téléphone ou WhatsApp.",
    missing: (label: string) =>
      ({
        "Nom complet": "Indiquez votre nom complet.",
        "Nom de l’entreprise": "Indiquez le nom de votre entreprise.",
        "E-mail professionnel": "Indiquez votre e-mail professionnel.",
      })[label] ?? "Ce champ est obligatoire.",
    tooLong: (max: number) => `Utilisez ${max} caractères au maximum.`,
    email: "Indiquez une adresse e-mail valide, par exemple nom@entreprise.com.",
    productList: "Choisissez un produit dans la liste.",
    countryList: "Choisissez votre pays dans la liste.",
    volumeNumber: "Indiquez le volume en chiffres, par exemple 20.",
    dialCode: "Choisissez l’indicatif pays de ce numéro.",
    phoneInvalid: "Indiquez un numéro valide pour l’indicatif choisi.",
  },
} satisfies Record<Locale, unknown>;

/** Runs in the browser for quick feedback and again on the server. Messages are in `lang`. */
export function validateInquiry(type: InquiryType, data: FormData, lang: Locale = "en") {
  const values: InquiryValues = {};
  const errors: InquiryErrors = {};
  const say = messages[lang];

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
          ? say.product
          : field.kind === "country"
            ? say.country
            : field.kind === "choice"
              ? say.choice
              : field.kind === "volume"
                ? say.volume
                : field.kind === "phone"
                  ? say.phone
                  : say.missing(field.label[lang]);
    } else if (value.length > field.maxLength) {
      errors[field.name] = say.tooLong(field.maxLength);
    } else if (field.kind === "email" && !EMAIL.test(value)) {
      errors[field.name] = say.email;
    } else if (field.kind === "product" && !productOptions.includes(value)) {
      errors[field.name] = say.productList;
    } else if (field.kind === "country" && !countryByCode.has(value)) {
      errors[field.name] = say.countryList;
    } else if (field.kind === "choice" && !requestTypes.some((option) => option.value === value)) {
      errors[field.name] = say.choice;
    } else if (field.kind === "volume" && parseVolume(value) === null) {
      errors[field.name] = say.volumeNumber;
    } else if (field.kind === "phone") {
      const country = values.phoneCountry ?? "";
      if (!countryByCode.has(country) && !value.startsWith("+")) {
        errors.phone = say.dialCode;
      } else if (!isPossiblePhoneNumber(value, value.startsWith("+") ? undefined : (country as CountryCode))) {
        errors.phone = say.phoneInvalid;
      }
    }
  }

  return { values, errors, valid: Object.keys(errors).length === 0 };
}

const singleLine = (value: string) => value.replace(/[\r\n\t]+/g, " ");

/**
 * The email's subject and plain-text body, in the language of the page the
 * visitor used. Run only on validated values.
 */
export function formatInquiry(type: InquiryType, values: InquiryValues, lang: Locale = "en") {
  const form = inquiryForms[type];
  const request = requestTypes.find((option) => option.value === values.requestType)?.label[lang];
  const unit = volumeUnits.find((option) => option.value === values.volumeUnit)?.value ?? defaultVolumeUnit;
  const subject = singleLine(
    [form.title[lang], request, values.product && productLabel(values.product, lang), values.company || values.fullName]
      .filter(Boolean)
      .join(" | "),
  );

  const shown = (name: FieldName, value: string) => {
    if (name === "country") return countryName(value, lang);
    if (name === "product") return productLabel(value, lang);
    if (name === "requestType") return request ?? value;
    if (name === "volume") return `${value} ${unit === "MT" && lang === "fr" ? "t" : unit}`;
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
        ? `\n${field.label[lang]}:\n${values[field.name]}`
        : `${field.label[lang]}: ${singleLine(shown(field.name, values[field.name]!))}`,
    );
  if (lang !== "en") lines.push("", `${lang === "fr" ? "Langue du site" : "Site language"}: ${languages[lang].name}`);
  return { subject, text: lines.join("\n") };
}
