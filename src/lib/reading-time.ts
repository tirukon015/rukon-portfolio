import { sectionsText, type PostSection } from "@/content/posts";

/**
 * Estimated reading time in minutes, from the article's own words, so it is
 * never typed by hand and cannot drift from the text.
 */
export function readingMinutes(sections: PostSection[]): number {
  const words = sectionsText(sections).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
