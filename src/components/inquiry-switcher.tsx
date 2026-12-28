"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useId, useState } from "react";
import { inquiryForms, inquiryFromUrl, type InquiryType, type RequestType } from "@/content/inquiries";
import { InquiryForm } from "./inquiry-form";
import { useLocale } from "./locale-provider";

type Props = { types: InquiryType[]; legend?: string; defaultProduct?: string };

/**
 * The inquiry form, with a choice of form when `types` has more than one. The
 * URL (?inquiry=...) holds the choice and the inquiry type, so buttons anywhere
 * on the site can open the right one.
 */
export function InquirySwitcher(props: Props) {
  return (
    <Suspense fallback={<Switcher {...props} selected={props.types[0]} />}>
      <SwitcherFromUrl {...props} />
    </Suspense>
  );
}

function SwitcherFromUrl(props: Props) {
  const { type, request } = inquiryFromUrl(useSearchParams().get("inquiry"));
  return <Switcher {...props} selected={props.types.includes(type) ? type : props.types[0]} request={request} />;
}

function Switcher({
  types,
  legend,
  defaultProduct,
  selected: fromUrl,
  request,
}: Props & { selected: InquiryType; request?: RequestType }) {
  const name = useId();
  const lang = useLocale();
  // The router applies URL changes a moment later, so respond to clicks from
  // local state and follow the URL only when it changes.
  const [selected, setSelected] = useState(fromUrl);
  const [lastFromUrl, setLastFromUrl] = useState(fromUrl);
  if (fromUrl !== lastFromUrl) {
    setLastFromUrl(fromUrl);
    setSelected(fromUrl);
  }

  function select(type: InquiryType) {
    setSelected(type);
    const url = new URL(window.location.href);
    url.searchParams.set("inquiry", type);
    window.history.replaceState(null, "", url);
  }

  const form = <InquiryForm type={selected} defaultProduct={defaultProduct} defaultRequest={request} />;
  if (types.length < 2) return form;

  return (
    <>
      <fieldset>
        <legend className="type-small text-ink">{legend}</legend>
        <div className="mt-3 flex border border-muted/80 bg-card">
          {types.map((type) => (
            <label
              key={type}
              className="flex min-h-13 flex-1 cursor-pointer items-center justify-center px-2 py-2 text-center text-base text-ink transition-colors not-first:border-l not-first:border-muted/80 hover:bg-surface has-checked:bg-gold has-checked:font-medium has-checked:text-on-gold has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-gold"
            >
              <input
                type="radio"
                name={name}
                value={type}
                checked={type === selected}
                onChange={() => select(type)}
                aria-describedby={`${name}-description`}
                className="sr-only"
              />
              {inquiryForms[type].label[lang]}
            </label>
          ))}
        </div>
      </fieldset>
      <p id={`${name}-description`} aria-live="polite" className="type-small mt-3 text-muted">
        {inquiryForms[selected].description[lang]}
      </p>
      <div className="mt-8">{form}</div>
    </>
  );
}
