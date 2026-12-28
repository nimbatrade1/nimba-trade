"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { countriesIn, normalize, type Country } from "@/content/countries";
import type { Locale } from "@/i18n/config";
import { Flag } from "./flag";
import { useLocale } from "./locale-provider";

type Props = {
  id: string;
  name: string;
  value: string;
  onChange: (code: string) => void;
  /** "country" shows the name; "dial" shows only the flag and dialing code. */
  mode: "country" | "dial";
  invalid?: boolean;
  describedBy?: string;
  /** id of the visible label; the button is announced as label + chosen country. */
  labelledBy: string;
  /** Whether this is the control focused when the field has an error. */
  control?: boolean;
  className?: string;
};

const copy = {
  en: {
    selectCountry: "Select a country",
    code: "Code",
    searchCountries: "Search countries",
    searchCodes: "Search country codes",
    searchCodesPlaceholder: "Search country or code",
    countries: "Countries",
    noMatch: (query: string) => `No country matches “${query}”.`,
  },
  fr: {
    selectCountry: "Choisissez un pays",
    code: "Indicatif",
    searchCountries: "Rechercher un pays",
    searchCodes: "Rechercher un indicatif",
    searchCodesPlaceholder: "Pays ou indicatif",
    countries: "Pays",
    noMatch: (query: string) => `Aucun pays ne correspond à « ${query} ».`,
  },
} satisfies Record<Locale, unknown>;

/**
 * A button that opens a searchable list of every country. The chosen ISO code
 * is submitted in a hidden input under `name`.
 */
export function CountrySelect({ id, name, value, onChange, mode, invalid, describedBy, labelledBy, control = true, className = "" }: Props) {
  const listId = useId();
  const valueId = `${listId}-value`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const lang = useLocale();
  const t = copy[lang];
  const countries = countriesIn(lang);
  const selected = countries.find((country) => country.code === value);

  const results = useMemo(() => {
    const needle = normalize(query.trim()).replace(/^\+/, "");
    return needle ? countries.filter((country) => country.search.includes(needle)) : countries;
  }, [query, countries]);

  useEffect(() => {
    if (!open) return;
    search.current?.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function show() {
    setQuery("");
    setActive(Math.max(0, countries.findIndex((country) => country.code === value)));
    setOpen(true);
  }

  function choose(country: Country) {
    onChange(country.code);
    setOpen(false);
    button.current?.focus();
  }

  function onSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => Math.min(results.length - 1, Math.max(0, index + step)));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (results[active]) choose(results[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      button.current?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={root} className={`relative ${className}`}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={button}
        id={id}
        type="button"
        data-control={control || undefined}
        aria-labelledby={`${labelledBy} ${valueId}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        data-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            show();
          }
        }}
        className="flex min-h-13 w-full items-center gap-3 border border-muted/80 bg-card bg-[url(/chevron.svg)] bg-[position:right_1rem_center] bg-no-repeat py-3 pr-10 pl-4 text-left text-base text-ink transition-colors hover:border-muted focus:border-gold focus:outline-1 focus:outline-offset-0 focus:outline-gold data-invalid:border-alert"
      >
        {selected && <Flag code={selected.code} />}
        <span id={valueId} className={`truncate ${selected ? "" : "text-muted"}`}>
          {!selected ? (
            mode === "country" ? t.selectCountry : t.code
          ) : mode === "country" ? (
            selected.name
          ) : (
            <>
              +{selected.dial}
              <span className="sr-only"> {selected.name}</span>
            </>
          )}
        </span>
      </button>

      {open && (
        <div
          className={`absolute top-full left-0 z-30 mt-1 border border-muted/60 bg-card shadow-2xl shadow-black/50 ${
            mode === "dial" ? "w-[min(20rem,calc(100vw-2.75rem))]" : "w-full"
          }`}
        >
          <input
            ref={search}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? `${listId}-${results[active].code}` : undefined}
            aria-label={mode === "country" ? t.searchCountries : t.searchCodes}
            placeholder={mode === "country" ? t.searchCountries : t.searchCodesPlaceholder}
            autoComplete="off"
            enterKeyHint="done"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onSearchKey}
            className="block w-full border-b border-line bg-transparent px-4 py-3 text-base text-ink placeholder:text-muted focus:outline-none"
          />
          <ul ref={list} id={listId} role="listbox" aria-label={t.countries} className="max-h-72 overflow-y-auto overscroll-contain py-1">
            {results.map((country, index) => (
              <li
                key={country.code}
                id={`${listId}-${country.code}`}
                data-index={index}
                role="option"
                aria-selected={country.code === value}
                onPointerMove={() => setActive(index)}
                onClick={() => choose(country)}
                className={`flex min-h-11 cursor-pointer items-center gap-3 px-4 py-2 text-base text-ink ${
                  index === active ? "bg-surface" : ""
                } ${index === 0 && !query ? "border-b border-line" : ""}`}
              >
                <Flag code={country.code} />
                <span className="flex-1 truncate">{country.name}</span>
                <span className="text-sm text-muted tabular-nums">+{country.dial}</span>
                {country.code === value && (
                  <span className="text-gold" aria-hidden="true">
                    ✓
                  </span>
                )}
              </li>
            ))}
            {results.length === 0 && <li className="px-4 py-3 text-sm text-muted">{t.noMatch(query)}</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
