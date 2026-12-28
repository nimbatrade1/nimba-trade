import "server-only";
import { site } from "@/config/site";

type Message = { subject: string; text: string; replyTo: string };
export type DeliveryResult = "sent" | "not-configured" | "failed";

/**
 * Sends through Resend's HTTP API. To use another provider, change this
 * function only; callers depend on the result, not on the provider.
 */
export async function deliverInquiry({ subject, text, replyTo }: Message): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !from) {
    console.warn("Inquiry not sent: RESEND_API_KEY or INQUIRY_FROM_EMAIL is missing.");
    return "not-configured";
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.INQUIRY_TO_EMAIL || site.email],
        reply_to: replyTo,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return "sent";
    console.error(`Inquiry delivery failed: ${response.status} ${await response.text()}`);
  } catch (error) {
    console.error("Inquiry delivery failed:", error);
  }
  return "failed";
}
