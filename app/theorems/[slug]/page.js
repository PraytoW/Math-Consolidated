import { notFound } from "next/navigation";
import { getEntryByKindAndSlug } from "@/lib/data";
import { CanonicalEntryPage } from "@/components/canonical-entry-page";

export async function generateStaticParams() {
  return ["intermediate-value-theorem"].map((slug) => ({ slug }));
}

export default async function TheoremPage({ params }) {
  const { slug } = await params;
  const entry = getEntryByKindAndSlug("theorem", slug);

  if (!entry) {
    notFound();
  }

  return <CanonicalEntryPage entry={entry} />;
}
