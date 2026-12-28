import { LegalPage } from "@/components/legal-page";
import { site } from "@/config/site";
import { getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/metadata";

const meta = {
  en: { title: "Privacy Policy", description: `How ${site.name} handles the information you send through this website.` },
  fr: {
    title: "Politique de confidentialité",
    description: `Comment ${site.name} traite les informations que vous envoyez par l’intermédiaire de ce site.`,
  },
};

export async function generateMetadata() {
  const lang = await getLocale();
  return pageMetadata({ lang, ...meta[lang], path: "/privacy" });
}

export default async function PrivacyPage() {
  const lang = await getLocale();
  const email = <a href={`mailto:${site.email}`}>{site.email}</a>;

  if (lang === "fr") {
    return (
      <LegalPage title={meta.fr.title} updated="28 décembre 2026">
        <p>
          Cette politique explique ce que {site.name} fait des informations que vous nous transmettez par
          l’intermédiaire de {site.displayDomain}.
        </p>
        <h2>Informations collectées</h2>
        <p>
          Lorsque vous envoyez une demande, nous recevons les informations que vous saisissez : votre nom, votre
          entreprise, votre adresse e-mail, votre numéro de téléphone ou WhatsApp, votre pays, le produit qui vous
          intéresse, le volume estimé, le type de demande et votre éventuel message. Si vous nous écrivez directement,
          nous recevons ce que vous choisissez d’inclure.
        </p>
        <p>
          Notre hébergeur peut enregistrer des informations techniques, comme votre adresse IP et le type de votre
          navigateur, afin de fournir le site et d’en assurer la sécurité.
        </p>
        <h2>Utilisation</h2>
        <p>
          Nous utilisons les informations de votre demande pour vous répondre, évaluer votre besoin ou votre offre, et
          poursuivre toute discussion commerciale qui en découle. Nous ne vendons pas vos informations.
        </p>
        <h2>Destinataires</h2>
        <p>
          Les demandes nous parviennent par l’intermédiaire des prestataires qui hébergent ce site et acheminent nos
          e-mails. Si une discussion se poursuit, nous pouvons être amenés à partager les informations utiles avec un
          fournisseur, un acheteur ou un partenaire logistique impliqué dans la transaction.
        </p>
        <h2>Cookies et suivi</h2>
        <p>
          Ce site ne dépose aucun cookie publicitaire ou de mesure d’audience. Votre navigateur garde une note
          temporaire indiquant que vous avez vu l’ouverture de la page d’accueil, afin qu’elle ne se répète pas. Cette
          note ne contient rien qui vous concerne et s’efface lorsque vous fermez l’onglet.
        </p>
        <p>
          Si vous choisissez l’affichage clair ou sombre, votre navigateur garde ce choix sur votre appareil pour que
          le site s’affiche de la même façon lors de votre prochaine visite. Ce choix ne nous est pas transmis.
        </p>
        <h2>Durée de conservation</h2>
        <p>
          Nous conservons les demandes aussi longtemps qu’elles sont nécessaires à la discussion commerciale et au
          respect de nos éventuelles obligations légales de conservation.
        </p>
        <h2>Vos droits</h2>
        <p>
          Selon votre lieu de résidence, vous pouvez avoir le droit de consulter, de rectifier ou de supprimer les
          informations personnelles que nous détenons à votre sujet, ou de vous opposer à leur utilisation. Pour toute
          demande, écrivez à {email}.
        </p>
        <h2>Modifications</h2>
        <p>
          Si nous modifions cette politique, nous publierons la nouvelle version sur cette page et mettrons à jour la
          date ci-dessus.
        </p>
      </LegalPage>
    );
  }

  return (
    <LegalPage title={meta.en.title} updated="28 December 2026">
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
      <p>
        If you choose the light or dark display, your browser keeps that choice on your device so the site looks the
        same on your next visit. It is not sent to us.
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
