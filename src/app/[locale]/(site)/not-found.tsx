import type { Metadata } from "next";
import { NotFoundView } from "@/components/pages/not-found";
import { getI18n } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.errors.notFoundTitle, robots: { index: false, follow: true } };
}

/** Rendered inside this tree's layout when a page here calls notFound(). */
export default function NotFound() {
  return <NotFoundView />;
}
