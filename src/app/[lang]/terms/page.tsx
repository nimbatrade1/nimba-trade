import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/config/site";
import { localize } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

const meta = {
  en: { title: "Terms of Use", description: `The terms that apply when you use the ${site.name} website.` },
  fr: { title: "Conditions d’utilisation", description: `Les conditions qui s’appliquent lorsque vous utilisez le site de ${site.name}.` },
};

export async function generateMetadata() {
  const lang = await getLocale();
  return pageMetadata({ lang, ...meta[lang], path: "/terms" });
}

export default async function TermsPage() {
  const lang = await getLocale();
  const email = <a href={`mailto:${site.email}`}>{site.email}</a>;

  if (lang === "fr") {
    return (
      <LegalPage title={meta.fr.title} updated="10 décembre 2026">
        <p>
          Ces conditions s’appliquent à votre utilisation de {site.displayDomain}, exploité par {site.name}.
        </p>
        <h2>Informations publiées sur ce site</h2>
        <p>
          Ce site fournit des informations générales destinées aux entreprises. Rien de ce qui y figure ne constitue une
          offre de vente ou d’achat, une cotation de prix, ni une garantie qu’un produit, un grade, une origine ou un
          volume est disponible.
        </p>
        <p>
          Les caractéristiques des produits sont confirmées pour chaque lot. Seul un accord écrit entre les parties fixe
          les conditions d’une transaction.
        </p>
        <h2>Demandes</h2>
        <p>
          L’envoi d’une demande ne crée aucun contrat et n’engage aucune des parties à conclure une transaction. Merci de
          fournir des informations exactes et de ne pas inclure d’éléments confidentiels dans un premier message.
        </p>
        <h2>Contenus et images</h2>
        <p>
          Les textes et la conception de ce site appartiennent à {site.name}, sauf mention contraire. Les photographies
          sont utilisées selon les licences indiquées sur la page{" "}
          <Link href={localize(lang, "/image-credits")}>Crédits photos</Link>. Elles illustrent les matières premières
          et le secteur, et ne montrent pas nos propres installations, notre personnel, nos fournisseurs ni nos stocks.
        </p>
        <h2>Liens</h2>
        <p>Nous ne sommes pas responsables du contenu des autres sites vers lesquels nous renvoyons.</p>
        <h2>Responsabilité</h2>
        <p>
          Nous veillons à l’exactitude de ce site, mais nous le fournissons en l’état. Dans les limites permises par la
          loi, nous ne sommes pas responsables des pertes qui résulteraient de son utilisation.
        </p>
        <h2>Contact</h2>
        <p>Les questions concernant ces conditions peuvent être envoyées à {email}.</p>
      </LegalPage>
    );
  }

  return (
    <LegalPage title={meta.en.title} updated="10 December 2026">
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
      <p>Questions about these terms can be sent to {email}.</p>
    </LegalPage>
  );
}
