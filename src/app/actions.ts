"use server";

import { isLocale } from "@/i18n/config";
import { deliverInquiry } from "@/lib/email";
import { formatInquiry, isInquiryType, validateInquiry, type InquiryErrors, type InquiryValues } from "@/lib/inquiry";

export type InquiryState = {
  status: "idle" | "success" | "invalid" | "undelivered";
  errors?: InquiryErrors;
  values?: InquiryValues;
};

export async function submitInquiry(_previous: InquiryState, data: FormData): Promise<InquiryState> {
  const type = data.get("inquiryType");
  if (!isInquiryType(type)) return { status: "undelivered" };

  const sentLang = data.get("lang");
  const lang = isLocale(sentLang) ? sentLang : "en";
  const { values, errors, valid } = validateInquiry(type, data, lang);
  if (!valid) return { status: "invalid", errors, values };

  // Hidden field that people never see. Report it as undelivered rather than
  // as success, so a person whose browser filled it in can still email us.
  if (data.get("website")) return { status: "undelivered", values };

  const result = await deliverInquiry({ ...formatInquiry(type, values, lang), replyTo: values.email! });
  return result === "sent" ? { status: "success" } : { status: "undelivered", values };
}
