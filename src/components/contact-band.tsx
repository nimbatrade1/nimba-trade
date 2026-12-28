import { ButtonLink } from "./button";

export function ContactBand() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="wrap section grid gap-6 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <div className="reveal">
          <p className="type-eyebrow">Get in touch</p>
          <h2 className="type-heading mt-4 max-w-[18ch]">Let&rsquo;s discuss your sourcing requirements.</h2>
        </div>
        <div className="reveal">
          <p className="type-lead max-w-[34rem] text-ink">
            Whether you are an importer, manufacturer, processor or agricultural supplier, we welcome
            inquiries about potential trading and sourcing partnerships.
          </p>
          <ButtonLink href="/contact" className="mt-8 max-sm:w-full">
            Contact Our Team
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
