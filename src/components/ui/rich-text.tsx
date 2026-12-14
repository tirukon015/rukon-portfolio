import { Fragment } from "react";

/** Interface text with `**bold**` and `{slot}` placeholders that are elements rather than words. */
export function RichText({ text, slots = {} }: { text: string; slots?: Record<string, React.ReactNode> }) {
  return text.split(/(\*\*[^*]+\*\*|\{\w+\})/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const slot = /^\{(\w+)\}$/.exec(part)?.[1];
    return <Fragment key={i}>{slot && slot in slots ? slots[slot] : part}</Fragment>;
  });
}
