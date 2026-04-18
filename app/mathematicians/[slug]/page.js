import { notFound } from "next/navigation";
import { getEntryByKindAndSlug } from "@/lib/data";
import { CanonicalEntryPage } from "@/components/canonical-entry-page";

export async function generateStaticParams() {
  return ["augustin-louis-cauchy", "karl-weierstrass", "richard-dedekind"].map((slug) => ({
    slug
  }));
}

export default async function MathematicianPage({ params }) {
  const { slug } = await params;
  const entry = getEntryByKindAndSlug("mathematician", slug);

  if (!entry) {
    notFound();
  }

  return <CanonicalEntryPage entry={entry} />;
}
