import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: `The terms that apply when you use the ${site.name} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="10 December 2026">
      <p>These terms apply to your use of {site.displayDomain}, operated by {site.name}.</p>
      <h2>Information on this website</h2>
      <p>
        This website gives general information for businesses. Nothing on it is an offer to sell or buy, a price
        quotation, or a guarantee that a product, grade, origin or volume is available.
      </p>
      <p>
        Product details are confirmed for each lot. Only a written agreement between the parties sets the terms of a
        transaction.
      </p>
      <h2>Inquiries</h2>
      <p>
        Sending an inquiry does not create a contract or commit either side to trade. Please give accurate
        information, and do not include confidential material in a first message.
      </p>
      <h2>Content and images</h2>
      <p>
        The text and design of this website belong to {site.name} unless stated otherwise. Photographs are used under
        the licences listed on the <Link href="/image-credits">Image Credits</Link> page. They illustrate the
        commodities and sector, and do not show our own facilities, staff, suppliers or stock.
      </p>
      <h2>Links</h2>
      <p>We are not responsible for the content of other websites that we link to.</p>
      <h2>Liability</h2>
      <p>
        We take care to keep this website accurate, but we provide it as it is. To the extent the law allows, we are
        not liable for losses that result from relying on it.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
