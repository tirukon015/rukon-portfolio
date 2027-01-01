"use client";

import { useSyncExternalStore } from "react";
import { Ellipsis } from "lucide-react";

const never = () => () => {};

/** Opens the device's share sheet. Renders nothing where the browser has none. */
export function NativeShare({ url, label, className }: { url: string; label: string; className: string }) {
  const supported = useSyncExternalStore(never, () => typeof navigator.share === "function", () => false);
  if (!supported) return null;
  return (
    <li className="flex">
      <button
        type="button"
        lang="en"
        aria-label={label}
        className={className}
        // Closing the sheet rejects the promise; that is not an error.
        onClick={() => void navigator.share({ title: document.title, url }).catch(() => {})}
      >
        <Ellipsis size={16} aria-hidden="true" />
      </button>
    </li>
  );
}
