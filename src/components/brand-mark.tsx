import Image from "next/image";
import { site } from "@/config/site";

/** Official logo with the company name beside it. `large` is the footer size. */
export function BrandMark({ large = false }: { large?: boolean }) {
  const { header, width, height } = site.logo;
  return (
    <span className="flex items-center gap-3 lg:gap-4">
      <Image
        src={header}
        width={width}
        height={height}
        alt=""
        sizes="180px"
        loading={large ? "lazy" : "eager"}
        className={`w-auto shrink-0 ${large ? "h-12 lg:h-20" : "h-10 lg:h-14"}`}
      />
      <span
        className={`font-display leading-none tracking-[-0.01em] ${
          large ? "text-[1.1875rem] lg:text-[1.375rem]" : "text-[1.1875rem] whitespace-nowrap max-sm:leading-[1.05] sm:text-[1.25rem] lg:text-[1.375rem]"
        }`}
      >
        {/* On phones the name sits on two lines beside the logo, leaving room for the language and menu buttons. */}
        <span className={large ? "" : "max-sm:block"}>{site.wordmark.primary}</span>{" "}
        <span className={large ? "" : "max-sm:block"}>{site.wordmark.secondary}</span>
      </span>
    </span>
  );
}
