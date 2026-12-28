"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/config/site";
import { BrandMark } from "./brand-mark";
import { ButtonLink } from "./button";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);

    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const current = (href: string) =>
    pathname === href ? "page" : href !== "/" && pathname.startsWith(`${href}/`) ? "true" : undefined;
  const close = () => setOpen(false);
  const bar = "absolute left-0 h-px w-6 bg-current transition-transform duration-300";

  return (
    <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href="/" onClick={close} className="flex min-h-11 items-center">
          <BrandMark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              className="type-small border-b border-transparent py-2 text-ink transition-colors hover:border-ink/30 aria-[current]:border-gold"
            >
              {label}
            </Link>
          ))}
          <ButtonLink href="/contact" size="compact">
            Contact Us
          </ButtonLink>
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-2.5 flex size-11 items-center justify-center text-ink lg:hidden"
        >
          <span className="relative block h-2.5 w-6" aria-hidden="true">
            <span className={`${bar} top-0 ${open ? "translate-y-[4.5px] rotate-45" : ""}`} />
            <span className={`${bar} bottom-0 ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!open}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line bg-paper transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className={`wrap flex min-h-full flex-col pt-4 pb-10 ${open ? "menu-open" : ""}`}>
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={current(href)}
              className="block border-b border-line py-5 font-display text-[1.75rem] leading-tight font-light tracking-[-0.012em] text-ink aria-[current]:border-gold"
            >
              {label}
            </Link>
          ))}
          <div className="mt-auto pt-10">
            <ButtonLink href="/contact" onClick={close} className="w-full">
              Contact Us
            </ButtonLink>
            <a
              href={`mailto:${site.email}`}
              className="type-small mt-3 flex min-h-11 items-center justify-center text-muted"
            >
              {site.email}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
