import { LegalPage } from "@/components/legal-page";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} handles the information you send through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  const email = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <LegalPage title="Privacy Policy" updated="10 December 2026">
      <p>
        This policy explains what {site.name} does with the information you give us through {site.displayDomain}.
      </p>
      <h2>Information we collect</h2>
      <p>
        When you send an inquiry, we receive the details you enter: your name, company, email address, phone or
        WhatsApp number, country, product of interest, estimated volume, the type of inquiry and any message. If you email us directly, we receive what you choose to
        include.
      </p>
      <p>
        Our hosting provider may record technical information, such as your IP address and browser type, to deliver
        the site and keep it secure.
      </p>
      <h2>How we use it</h2>
      <p>
        We use inquiry details to reply to you, assess your requirement or offer, and continue any business
        discussion that follows. We do not sell your information.
      </p>
      <h2>Who receives it</h2>
      <p>
        Inquiries reach us through service providers that host this website and deliver our email. If a discussion
        develops, we may need to share relevant details with a supplier, buyer or logistics partner involved in the
        transaction.
      </p>
      <h2>Cookies and tracking</h2>
      <p>
        This website does not set advertising or analytics cookies. Your browser keeps a temporary note that you
        have seen the opening of the home page, so that it does not repeat. The note contains nothing about you
        and is cleared when you close the tab.
      </p>
      <h2>How long we keep it</h2>
      <p>
        We keep inquiries for as long as they are needed for the business discussion and to meet any legal
        record-keeping duties.
      </p>
      <h2>Your choices</h2>
      <p>
        Depending on where you live, you may have the right to see, correct or delete the personal information we
        hold about you, or to object to how we use it. To make a request, write to {email}.
      </p>
      <h2>Changes</h2>
      <p>If we change this policy, we will publish the new version on this page and update the date above.</p>
    </LegalPage>
  );
}
