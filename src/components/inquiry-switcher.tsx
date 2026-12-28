"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useId, useState } from "react";
import { inquiryForms, type InquiryType } from "@/content/inquiries";
import { InquiryForm } from "./inquiry-form";

type Props = { types: InquiryType[]; legend: string; defaultProduct?: string };

/**
 * One form with a choice of inquiry type. The URL (?inquiry=...) holds the
 * choice, so buttons anywhere on the site can open the right one.
 */
export function InquirySwitcher(props: Props) {
  return (
    <Suspense fallback={<Switcher {...props} selected={props.types[0]} />}>
      <SwitcherFromUrl {...props} />
    </Suspense>
  );
}

function SwitcherFromUrl(props: Props) {
  const requested = useSearchParams().get("inquiry") as InquiryType;
  return <Switcher {...props} selected={props.types.includes(requested) ? requested : props.types[0]} />;
}

function Switcher({ types, legend, defaultProduct, selected: fromUrl }: Props & { selected: InquiryType }) {
  const name = useId();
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
              {inquiryForms[type].label}
            </label>
          ))}
        </div>
      </fieldset>
      <p id={`${name}-description`} aria-live="polite" className="type-small mt-3 text-muted">
        {inquiryForms[selected].description}
      </p>
      <div className="mt-8">
        <InquiryForm type={selected} defaultProduct={defaultProduct} />
      </div>
    </>
  );
}
