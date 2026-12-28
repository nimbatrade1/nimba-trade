"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions";
import { site } from "@/config/site";
import { inquiryForms, type Field, type InquiryType } from "@/content/inquiries";
import { productOptions } from "@/content/products";
import { formatInquiry, validateInquiry, type InquiryErrors } from "@/lib/inquiry";
import { buttonClass } from "./button";

type Props = { type: InquiryType; defaultProduct?: string };

/** Remounts the form after a successful inquiry so that another can be sent. */
export function InquiryForm(props: Props) {
  const [round, setRound] = useState(0);
  return <Form key={round} {...props} onRestart={() => setRound(round + 1)} />;
}

function Form({ type, defaultProduct, onRestart }: Props & { onRestart: () => void }) {
  const [state, action, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<InquiryErrors | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const form = inquiryForms[type];
  const errors = clientErrors ?? state.errors ?? {};

  useEffect(() => {
    if (state.status === "success" || state.status === "undelivered") resultRef.current?.focus();
    if (state.status === "invalid") formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // Submitting by hand keeps what was typed: React resets a form after its action runs.
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const result = validateInquiry(type, data);
    setClientErrors(result.valid ? null : result.errors);
    if (result.valid) {
      startTransition(() => action(data));
    } else {
      const first = form.fields.find((field) => result.errors[field.name]);
      const control = first && event.currentTarget.elements.namedItem(first.name);
      if (control instanceof HTMLElement) control.focus();
    }
  }

  function clearError(name: string) {
    if (name in errors) setClientErrors({ ...errors, [name]: undefined });
  }

  if (state.status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="motion-safe:animate-[rise_450ms_ease-out] border border-gold p-6 sm:p-8 outline-none">
        <h3 className="type-sub text-ink">Your inquiry has been sent.</h3>
        <p className="mt-3 max-w-[34rem] type-body text-muted">
          Thank you. We will reply to the email address you gave us. If you need to add anything, write to{" "}
          <a href={`mailto:${site.email}`} className="text-ink underline decoration-gold underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <button type="button" onClick={onRestart} className={`${buttonClass({ variant: "outline" })} mt-7`}>
          Send Another Inquiry
        </button>
      </div>
    );
  }

  const draft = state.status === "undelivered" && state.values ? formatInquiry(type, state.values) : null;
  const mailto = draft
    ? `mailto:${site.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.text)}`
    : `mailto:${site.email}`;

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} noValidate aria-label={form.title}>
      <input type="hidden" name="inquiryType" value={type} />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
        {form.fields.map((field) => (
          <FormField
            key={field.name}
            field={field}
            error={errors[field.name]}
            defaultValue={state.values?.[field.name] ?? (field.kind === "product" ? defaultProduct : undefined)}
            onEdit={() => clearError(field.name)}
          />
        ))}
      </div>

      {state.status === "undelivered" && !pending && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="mt-8 border border-alert p-5 sm:p-6 outline-none">
          <h3 className="type-sub text-ink">Your inquiry was not sent.</h3>
          <p className="mt-2 max-w-[34rem] type-body text-muted">
            The form could not deliver your message. Everything you typed is still here. You can send the same
            details by email to {site.email} instead.
          </p>
          <a href={mailto} className={`${buttonClass({ variant: "outline" })} mt-5`}>
            Open in Email
          </a>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          aria-disabled={pending}
          className={`${buttonClass()} max-sm:w-full sm:min-w-56 aria-disabled:cursor-wait aria-disabled:opacity-70`}
        >
          {pending ? "Sending…" : form.submitLabel}
        </button>
        <p className="text-sm text-muted">
          We use these details to respond to your inquiry.{" "}
          <Link href="/privacy" className="text-ink underline decoration-gold underline-offset-4 hover:decoration-ink">
            Privacy Policy
          </Link>
        </p>
      </div>
    </form>
  );
}

const controlClass =
  "mt-2 block w-full border border-muted/80 bg-card min-h-13 px-4 py-3 text-base text-ink transition-colors hover:border-muted focus:border-gold focus:outline-1 focus:outline-offset-0 focus:outline-gold aria-invalid:border-alert";

function FormField({
  field,
  error,
  defaultValue,
  onEdit,
}: {
  field: Field;
  error?: string;
  defaultValue?: string;
  onEdit: () => void;
}) {
  const id = useId();
  const control = {
    id,
    name: field.name,
    defaultValue,
    required: field.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [field.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined,
    onChange: onEdit,
    className: controlClass,
  };

  return (
    <div className={field.kind === "textarea" ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="type-small text-ink">
        {field.label}
        {!field.required && <span className="text-muted"> (optional)</span>}
      </label>
      {field.kind === "textarea" ? (
        <textarea {...control} rows={6} maxLength={field.maxLength} />
      ) : field.kind === "product" ? (
        <select {...control} defaultValue={defaultValue ?? ""} className={`${controlClass} appearance-none bg-[url(/chevron.svg)] bg-[position:right_1rem_center] bg-no-repeat pr-11`}>
          <option value="" disabled>
            Select a product
          </option>
          {productOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input {...control} type={field.kind} autoComplete={field.autoComplete} maxLength={field.maxLength} />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-alert">
          {error}
        </p>
      )}
      {field.hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {field.hint}
        </p>
      )}
    </div>
  );
}
