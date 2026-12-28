"use client";

import { useSyncExternalStore } from "react";
import { site, type Theme } from "@/config/site";
import { ui } from "@/i18n/ui";
import { themeColors, themeKey } from "@/lib/theme";
import { useLocale } from "./locale-provider";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const current = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "black");

function apply(theme: Theme) {
  const change = () => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
  };
  try {
    localStorage.setItem(themeKey, theme);
  } catch {}
  // Cross-fades where the browser supports it; globals.css drops the fade for reduced motion.
  if (document.startViewTransition) document.startViewTransition(change);
  else change();
}

const useTheme = () => useSyncExternalStore(subscribe, current, () => site.theme);

function Icon({ theme }: { theme: Theme }) {
  return theme === "light" ? (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
    </svg>
  );
}

/** Dark and light choice for the phone menu. */
export function ThemeChoice() {
  const t = ui[useLocale()];
  const theme = useTheme();
  const options: { value: Theme; label: string }[] = [
    { value: "black", label: t.dark },
    { value: "light", label: t.light },
  ];
  return (
    <div role="group" aria-labelledby="theme-choice-label">
      <p id="theme-choice-label" className="type-eyebrow">
        {t.appearance}
      </p>
      <div className="mt-3 grid grid-cols-2 border border-muted/80">
        {options.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={theme === value}
            onClick={() => apply(value)}
            className="flex min-h-12 items-center justify-center gap-2.5 text-base text-ink transition-colors not-first:border-l not-first:border-muted/80 aria-pressed:bg-gold aria-pressed:font-medium aria-pressed:text-on-gold"
          >
            <Icon theme={value} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** One button that switches to the other theme, for the desktop header. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const t = ui[useLocale()];
  const theme = useTheme();
  const next: Theme = theme === "light" ? "black" : "light";
  const label = next === "light" ? t.toLight : t.toDark;
  return (
    <button
      type="button"
      onClick={() => apply(next)}
      aria-label={label}
      title={label}
      className={`flex size-11 items-center justify-center text-ink transition-colors hover:text-gold-text ${className}`}
    >
      <Icon theme={next} />
    </button>
  );
}
