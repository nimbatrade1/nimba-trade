"use client";

import type { ComponentProps } from "react";
import { ButtonLink } from "./button";

/**
 * Button to the inquiry form further down the same page. It scrolls there
 * smoothly, where a normal link would jump. The form reads the URL to select
 * the right inquiry type.
 */
export function InquiryLink({ href, ...props }: Omit<ComponentProps<typeof ButtonLink>, "href"> & { href: string }) {
  return (
    <ButtonLink
      {...props}
      href={href}
      onClick={(event) => {
        const form = document.getElementById("inquiry");
        if (!form || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        window.history.pushState(null, "", href);
        form.focus({ preventScroll: true });
        form.scrollIntoView(); // smooth unless the visitor prefers reduced motion; see globals.css
      }}
    />
  );
}
