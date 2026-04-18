import { notFound } from "next/navigation";
import { getEntryByKindAndSlug } from "@/lib/data";
import { CanonicalEntryPage } from "@/components/canonical-entry-page";

export async function generateStaticParams() {
  return ["cours-danalyse", "stetigkeit-und-irrationale-zahlen"].map((slug) => ({
    slug
  }));
}

export default async function PublicationPage({ params }) {
  const { slug } = await params;
  const entry = getEntryByKindAndSlug("publication", slug);

  if (!entry) {
    notFound();
  }

  return <CanonicalEntryPage entry={entry} />;
}
