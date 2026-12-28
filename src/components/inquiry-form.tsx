"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions";
import { site } from "@/config/site";
import { defaultCountry } from "@/content/countries";
import {
  defaultVolumeUnit,
  formFields,
  inquiryForms,
  requestTypes,
  volumeUnits,
  type Field,
  type FieldName,
  type InquiryType,
  type RequestType,
} from "@/content/inquiries";
import { productLabel, productOptions } from "@/content/products";
import { localize, type Locale } from "@/i18n/config";
import { formatInquiry, validateInquiry, type InquiryErrors, type InquiryValues } from "@/lib/inquiry";
import { buttonClass } from "./button";
import { CountrySelect } from "./country-select";
import { useLocale } from "./locale-provider";

type Props = { type: InquiryType; defaultProduct?: string; defaultRequest?: RequestType };

const copy = {
  en: {
    sentTitle: "Your inquiry has been sent.",
    sentBody: "Thank you. We will reply to the email address you gave us. If you need to add anything, write to",
    another: "Send Another Inquiry",
    honeypot: "Leave this field empty",
    failedTitle: "Your inquiry was not sent.",
    failedBody: (email: string) =>
      `The form could not deliver your message. Everything you typed is still here. You can send the same details by email to ${email} instead.`,
    openEmail: "Open in Email",
    sending: "Sending…",
    privacyNote: "We use these details only to respond to your inquiry.",
    privacy: "Privacy Policy",
    selectProduct: "Select a product",
    countryCode: "Country code",
    number: "Number",
    volumeExample: "e.g. 20",
    unit: "Unit",
    optional: "(optional)",
  },
  fr: {
    sentTitle: "Votre demande a bien été envoyée.",
    sentBody: "Merci. Nous vous répondrons à l’adresse e-mail indiquée. Pour ajouter quoi que ce soit, écrivez à",
    another: "Envoyer une autre demande",
    honeypot: "Laissez ce champ vide",
    failedTitle: "Votre demande n’a pas été envoyée.",
    failedBody: (email: string) =>
      `Le formulaire n’a pas pu transmettre votre message. Tout ce que vous avez saisi est conservé. Vous pouvez envoyer les mêmes informations par e-mail à ${email}.`,
    openEmail: "Ouvrir dans la messagerie",
    sending: "Envoi…",
    privacyNote: "Nous utilisons ces informations uniquement pour répondre à votre demande.",
    privacy: "Politique de confidentialité",
    selectProduct: "Choisissez un produit",
    countryCode: "Indicatif pays",
    number: "Numéro",
    volumeExample: "ex. 20",
    unit: "Unité",
    optional: "(facultatif)",
  },
} satisfies Record<Locale, unknown>;

/** Remounts the form after a successful inquiry so that another can be sent. */
export function InquiryForm(props: Props) {
  const [round, setRound] = useState(0);
  return <Form key={round} {...props} onRestart={() => setRound(round + 1)} />;
}

function Form({ type, defaultProduct, defaultRequest, onRestart }: Props & { onRestart: () => void }) {
  const lang = useLocale();
  const t = copy[lang];
  const [state, action, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<InquiryErrors | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const form = inquiryForms[type];
  const errors = clientErrors ?? state.errors ?? {};
  const kept = state.values ?? {};

  // The dialing code follows the country until the visitor picks one themselves.
  const [country, setCountry] = useState(kept.country || defaultCountry);
  const [phoneCountry, setPhoneCountry] = useState(kept.phoneCountry || defaultCountry);
  const [dialChosen, setDialChosen] = useState(Boolean(kept.phoneCountry));

  // Buttons elsewhere on the page change ?inquiry=…, which arrives here as defaultRequest.
  const [request, setRequest] = useState<string>(kept.requestType || defaultRequest || "");
  const [lastDefault, setLastDefault] = useState(defaultRequest);
  if (defaultRequest !== lastDefault) {
    setLastDefault(defaultRequest);
    if (defaultRequest) setRequest(defaultRequest);
  }

  useEffect(() => {
    if (state.status === "success" || state.status === "undelivered") resultRef.current?.focus();
    if (state.status === "invalid") focusField(formRef.current, firstError(type, state.errors));
  }, [state, type]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // Submitting by hand keeps what was typed: React resets a form after its action runs.
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const result = validateInquiry(type, data, lang);
    setClientErrors(result.valid ? null : result.errors);
    if (result.valid) startTransition(() => action(data));
    else focusField(event.currentTarget, firstError(type, result.errors));
  }

  function clearError(name: FieldName) {
    if (name in errors) setClientErrors({ ...errors, [name]: undefined });
  }

  if (state.status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="border border-gold p-6 outline-none motion-safe:animate-[rise_450ms_ease-out] sm:p-8">
        <h3 className="type-sub text-ink">{t.sentTitle}</h3>
        <p className="type-body mt-3 max-w-[34rem] text-muted">
          {t.sentBody}{" "}
          <a href={`mailto:${site.email}`} className="text-ink underline decoration-gold underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <button type="button" onClick={onRestart} className={`${buttonClass({ variant: "outline" })} mt-7`}>
          {t.another}
        </button>
      </div>
    );
  }

  const draft = state.status === "undelivered" && state.values ? formatInquiry(type, state.values, lang) : null;
  const mailto = draft
    ? `mailto:${site.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.text)}`
    : `mailto:${site.email}`;

  const field = (f: Field) => (
    <FormField
      key={f.name}
      field={f}
      error={errors[f.name]}
      kept={kept}
      t={t}
      lang={lang}
      defaultProduct={defaultProduct}
      onEdit={() => clearError(f.name)}
      country={{
        value: country,
        onChange: (code) => {
          setCountry(code);
          if (!dialChosen) setPhoneCountry(code);
          clearError("country");
        },
      }}
      phoneCountry={{
        value: phoneCountry,
        onChange: (code) => {
          setPhoneCountry(code);
          setDialChosen(true);
          clearError("phone");
        },
      }}
      request={{
        value: request,
        onChange: (value) => {
          setRequest(value);
          clearError("requestType");
        },
      }}
    />
  );

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} noValidate aria-label={form.title[lang]}>
      <input type="hidden" name="inquiryType" value={type} />
      <input type="hidden" name="lang" value={lang} />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          {t.honeypot}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="space-y-10">
        {form.sections.map((section) => (
          <fieldset key={section.title.en} className="border-t border-line pt-6">
            <legend className="float-left mb-6 w-full type-eyebrow">{section.title[lang]}</legend>
            <div className="clear-left grid gap-x-6 gap-y-6 sm:grid-cols-2">{section.fields.map(field)}</div>
          </fieldset>
        ))}
      </div>

      {state.status === "undelivered" && !pending && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="mt-8 border border-alert p-5 outline-none sm:p-6">
          <h3 className="type-sub text-ink">{t.failedTitle}</h3>
          <p className="type-body mt-2 max-w-[34rem] text-muted">{t.failedBody(site.email)}</p>
          <a href={mailto} className={`${buttonClass({ variant: "outline" })} mt-5`}>
            {t.openEmail}
          </a>
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          aria-disabled={pending}
          className={`${buttonClass()} max-sm:w-full sm:min-w-56 aria-disabled:cursor-wait aria-disabled:opacity-70`}
        >
          {pending ? t.sending : form.submitLabel[lang]}
        </button>
        <p className="text-sm text-muted">
          {t.privacyNote}{" "}
          <Link href={localize(lang, "/privacy")} className="text-ink underline decoration-gold underline-offset-4 hover:decoration-ink">
            {t.privacy}
          </Link>
        </p>
      </div>
    </form>
  );
}

const firstError = (type: InquiryType, errors?: InquiryErrors) =>
  formFields(type).find((f) => errors?.[f.name])?.name;

function focusField(form: HTMLFormElement | null, name?: FieldName) {
  if (!name) return;
  form?.querySelector<HTMLElement>(`[data-field="${name}"] [data-control]`)?.focus();
}

const controlClass =
  "block w-full border border-muted/80 bg-card min-h-13 px-4 py-3 text-base text-ink transition-colors hover:border-muted focus:border-gold focus:outline-1 focus:outline-offset-0 focus:outline-gold aria-invalid:border-alert";
const selectClass = `${controlClass} appearance-none bg-[url(/chevron.svg)] bg-[position:right_1rem_center] bg-no-repeat pr-11`;

type Controlled = { value: string; onChange: (value: string) => void };

function FormField({
  field,
  error,
  kept,
  t,
  lang,
  defaultProduct,
  onEdit,
  country,
  phoneCountry,
  request,
}: {
  field: Field;
  error?: string;
  kept: InquiryValues;
  t: (typeof copy)[Locale];
  lang: Locale;
  defaultProduct?: string;
  onEdit: () => void;
  country: Controlled;
  phoneCountry: Controlled;
  request: Controlled;
}) {
  const id = useId();
  const hintId = field.hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const wide = field.kind === "textarea" || field.kind === "choice" || field.kind === "volume" || field.kind === "phone";
  const common = {
    name: field.name,
    required: field.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    "data-control": true,
    onChange: onEdit,
  };

  let control: ReactNode;
  switch (field.kind) {
    case "textarea":
      control = <textarea {...common} id={id} rows={5} maxLength={field.maxLength} defaultValue={kept[field.name]} className={`${controlClass} mt-2`} />;
      break;
    case "product":
      control = (
        <select {...common} id={id} defaultValue={kept.product || defaultProduct || ""} className={`${selectClass} mt-2`}>
          <option value="" disabled>
            {t.selectProduct}
          </option>
          {productOptions.map((option) => (
            <option key={option} value={option}>
              {productLabel(option, lang)}
            </option>
          ))}
        </select>
      );
      break;
    case "country":
      control = (
        <CountrySelect id={id} labelledBy={`${id}-label`} name="country" mode="country" value={country.value} onChange={country.onChange} invalid={Boolean(error)} describedBy={describedBy} className="mt-2" />
      );
      break;
    case "phone":
      control = (
        <div className="mt-2 grid grid-cols-[7.5rem_1fr] gap-2">
          <span id={`${id}-code-label`} hidden>
            {t.countryCode}
          </span>
          <CountrySelect id={`${id}-code`} labelledBy={`${id}-code-label`} control={false} name="phoneCountry" mode="dial" value={phoneCountry.value} onChange={phoneCountry.onChange} describedBy={describedBy} />
          <input
            {...common}
            id={id}
            type="tel"
            inputMode="tel"
            autoComplete={field.autoComplete}
            maxLength={field.maxLength}
            defaultValue={kept.phone}
            placeholder={t.number}
            className={controlClass}
          />
        </div>
      );
      break;
    case "volume":
      control = (
        <div className="mt-2 grid grid-cols-[minmax(0,1fr)_12rem] gap-2 max-[22rem]:grid-cols-1">
          <input
            {...common}
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={field.maxLength}
            defaultValue={kept.volume}
            placeholder={t.volumeExample}
            className={controlClass}
          />
          <select name="volumeUnit" aria-label={t.unit} defaultValue={kept.volumeUnit || defaultVolumeUnit} className={selectClass}>
            {volumeUnits.map((unit) => (
              <option key={unit.value} value={unit.value}>
                {unit.label[lang]}
              </option>
            ))}
          </select>
        </div>
      );
      break;
    case "choice":
      return (
        <fieldset data-field={field.name} className="sm:col-span-2" aria-describedby={describedBy} aria-invalid={error ? true : undefined}>
          <legend className="type-small text-ink">{field.label[lang]}</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {requestTypes.map((option, index) => (
              <label
                key={option.value}
                className={`flex min-h-13 cursor-pointer items-center gap-3 border px-4 py-3 text-base text-ink transition-colors has-checked:border-gold has-checked:bg-gold/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold ${
                  error ? "border-alert" : "border-muted/80 hover:border-muted"
                }`}
              >
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  checked={request.value === option.value}
                  onChange={() => request.onChange(option.value)}
                  data-control={index === 0 || undefined}
                  className="size-4 shrink-0 accent-gold"
                />
                {option.label[lang]}
              </label>
            ))}
          </div>
          <Messages hint={field.hint?.[lang]} error={error} hintId={hintId} errorId={errorId} />
        </fieldset>
      );
    default:
      control = (
        <input {...common} id={id} type={field.kind} autoComplete={field.autoComplete} maxLength={field.maxLength} defaultValue={kept[field.name]} className={`${controlClass} mt-2`} />
      );
  }

  return (
    <div data-field={field.name} className={wide ? "sm:col-span-2" : undefined}>
      <label id={`${id}-label`} htmlFor={id} className="type-small text-ink">
        {field.label[lang]}
        {!field.required && <span className="text-muted"> {t.optional}</span>}
      </label>
      {control}
      <Messages hint={field.hint?.[lang]} error={error} hintId={hintId} errorId={errorId} />
    </div>
  );
}

function Messages({ hint, error, hintId, errorId }: { hint?: string; error?: string; hintId?: string; errorId?: string }) {
  return (
    <>
      {error && (
        <p id={errorId} className="mt-2 text-sm text-alert">
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      )}
    </>
  );
}
