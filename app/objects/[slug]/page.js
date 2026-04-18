import { notFound } from "next/navigation";
import { getEntryByKindAndSlug } from "@/lib/data";
import { CanonicalEntryPage } from "@/components/canonical-entry-page";

export async function generateStaticParams() {
  return ["real-number-system", "epsilon-delta-definition", "dedekind-cut"].map((slug) => ({
    slug
  }));
}

export default async function ObjectPage({ params }) {
  const { slug } = await params;
  const entry = getEntryByKindAndSlug("object", slug);

  if (!entry) {
    notFound();
  }

  return <CanonicalEntryPage entry={entry} />;
}
