import { notFound } from "next/navigation";
import { getEntryByKindAndSlug } from "@/lib/data";
import { CanonicalEntryPage } from "@/components/canonical-entry-page";

export async function generateStaticParams() {
  return ["formalism", "logicism"].map((slug) => ({ slug }));
}

export default async function PhilosophyTopicPage({ params }) {
  const { slug } = await params;
  const entry = getEntryByKindAndSlug("philosophy", slug);

  if (!entry) {
    notFound();
  }

  return <CanonicalEntryPage entry={entry} />;
}
