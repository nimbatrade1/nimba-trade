/** A country's flag from public/flags (country-flag-icons, MIT). */
export function Flag({ code, eager = false }: { code: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVGs, already optimal
    <img
      src={`/flags/${code}.svg`}
      alt=""
      width={20}
      height={14}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-3.5 w-5 shrink-0 rounded-[2px] bg-line object-cover shadow-[0_0_0_1px_rgb(0_0_0/0.12)]"
    />
  );
}
