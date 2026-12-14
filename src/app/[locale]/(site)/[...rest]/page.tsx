import { notFound } from "next/navigation";

/**
 * Any address inside a language that no page claims. Without this route the
 * global, English 404 would answer; with it, the language's own does.
 */
export default function UnknownPage(): never {
  notFound();
}
