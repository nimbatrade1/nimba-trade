import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center border text-center text-base leading-snug font-medium transition-[color,background-color,border-color,box-shadow,scale] duration-300 ease-out active:scale-[0.97] active:duration-100";

const variants = {
  solid:
    "border-gold bg-gold text-on-gold hover:border-ink hover:bg-ink hover:text-paper hover:shadow-[0_10px_34px_-12px_rgb(184_149_82/0.55)]",
  outline:
    "border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper hover:shadow-[0_10px_34px_-14px_rgb(250_249_246/0.35)]",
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
