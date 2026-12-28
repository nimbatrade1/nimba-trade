import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center border text-center text-base leading-snug font-medium transition-colors duration-200";

const variants = {
  solid: "border-gold bg-gold text-on-gold hover:border-ink hover:bg-ink hover:text-paper",
  outline: "border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper",
};

const sizes = {
  regular: "min-h-13 px-7 py-3",
  compact: "min-h-11 px-5 py-2",
};

type Style = { variant?: keyof typeof variants; size?: keyof typeof sizes };

export const buttonClass = ({ variant = "solid", size = "regular" }: Style = {}) =>
  `${base} ${variants[variant]} ${sizes[size]}`;

export function ButtonLink({ variant, size, className = "", ...props }: ComponentProps<typeof Link> & Style) {
  return <Link {...props} className={`${buttonClass({ variant, size })} ${className}`} />;
}
