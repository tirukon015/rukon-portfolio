/**
 * The confidential terms no public file may contain, read from the registry
 * at run time, so no script holds a copy of a confidential name.
 */
import fs from "node:fs";
import path from "node:path";

export function confidentialTerms(root) {
  const src = fs.readFileSync(path.join(root, "src/lib/confidentiality/registry.ts"), "utf8");
  const terms = new Set();
  // Entities whose public form differs from the original, except hardware
  // models (deliberately allowed in the vendor-protocol article; see registry).
  const entity = /original:\s*"([^"]+)",\s*\n\s*publicAlternative:\s*"([^"]+)",\s*\n\s*classification:\s*"([^"]+)"/g;
  for (const m of src.matchAll(entity)) {
    if (m[1] !== m[2] && m[3] !== "hardware") terms.add(m[1]);
  }
  // Original slugs that differ from the public slug.
  for (const m of src.matchAll(/^\s+"?([a-z-]+)"?:\s*"([a-z-]+)",$/gm)) if (m[1] !== m[2]) terms.add(`/work/${m[1]}`);
  // Short forms: the registry's own match patterns for every non-hardware
  // entity whose public form differs. This file names no entity itself, so
  // the public repository gains no new copy of a confidential name.
  const regexes = [];
  const block = /original:\s*"([^"]+)",\s*\n\s*publicAlternative:\s*"([^"]+)",\s*\n\s*classification:\s*"([^"]+)"[\s\S]*?patterns:\s*\[([\s\S]*?)\]/g;
  for (const m of src.matchAll(block)) {
    if (m[1] === m[2] || m[3] === "hardware") continue;
    for (const p of m[4].matchAll(/\/((?:\\.|[^/\n])+)\/g/g)) regexes.push(new RegExp(p[1]));
  }
  return { literals: [...terms], regexes };
}

/**
 * Deliberate public exceptions, each an open owner decision rather than an
 * oversight (see the private re-audit report): the client homepage's own live
 * URL and its public repository, linked from the website case study.
 */
const ALLOWED_PUBLIC = [
  "https://erth-homepage.vercel.app",
  "github.com/tirukon015/erth-homepage",
  ...approvedNames(),
];

/** OWNER_APPROVED_PUBLIC_NAMES from the registry, read as text like the terms above. */
function approvedNames() {
  const src = fs.readFileSync(path.join(process.cwd(), "src/lib/confidentiality/registry.ts"), "utf8");
  const m = /OWNER_APPROVED_PUBLIC_NAMES\s*=\s*\[([^\]]*)\]/.exec(src);
  return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
}

/** The confidential terms found in `raw`, described. */
export function confidentialIn(raw, terms) {
  const found = [];
  let text = raw;
  for (const a of ALLOWED_PUBLIC) text = text.split(a).join("");
  for (const t of terms.literals) {
    const esc = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Paths end at a boundary (`/work/erth` is not `/work/erth-…`); names are
    // case-sensitive whole words (a short acronym must not match inside a word).
    const re = t.startsWith("/work/")
      ? new RegExp(esc + "(?=[\"'?#\\s<\\\\]|$)")
      : new RegExp("(?<![A-Za-z])" + esc + "(?![A-Za-z])");
    if (re.test(text)) found.push(`"${t}"`);
  }
  for (const re of terms.regexes) if (re.test(text)) found.push(String(re));
  return found;
}
