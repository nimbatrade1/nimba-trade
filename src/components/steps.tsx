export type Step = { title: string; body: string };

/** Ruled list. Numbers appear only where the items are a real sequence. */
export function Steps({ items, numbered = false }: { items: Step[]; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="border-b border-line">
      {items.map(({ title, body }, index) => (
        <li
          key={title}
          className={`reveal grid items-baseline gap-x-6 gap-y-2 border-t border-line py-6 lg:py-7 ${
            numbered
              ? "grid-cols-[2rem_1fr] md:grid-cols-[2rem_13rem_1fr] lg:gap-x-8"
              : "md:grid-cols-[14rem_1fr] lg:gap-x-8"
          }`}
        >
          {numbered && (
            <span className="font-display text-lg text-gold" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <h3 className="type-sub text-ink">{title}</h3>
          <p className={`type-body max-w-[34rem] text-muted ${numbered ? "max-md:col-start-2" : ""}`}>{body}</p>
        </li>
      ))}
    </List>
  );
}
