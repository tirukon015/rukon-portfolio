// Session route (see docs/ARCHITECTURE.md §3). This page shows the same
// content to everyone; it is mirrored here only so that a signed-in visitor
// keeps the session layout (status bar, no analytics) on every page.
export { default, generateMetadata } from "@/app/[locale]/(site)/blog/category/[slug]/page";
