import { notFound } from "next/navigation";

/** Any address with no page shows not-found.tsx in the page's language. */
export default function Missing() {
  notFound();
}
