import { getEntriesByKind } from "@/lib/data";
import { Card, EntityPill, SectionHeading } from "@/components/ui";
import { EntryLink } from "@/components/entry-link";

export const metadata = {
  title: "Theorems | Mathematics Atlas"
};

export default function TheoremsPage() {
  const entries = getEntriesByKind("theorem");

  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="Theorems"
        title="Rigorous statements with intuitive and historical layers"
        subtitle="Each theorem page is meant to support both first contact and deeper study."
      />
      <div className="feature-grid">
        {entries.map((entry) => (
          <Card key={entry.id}>
            <EntityPill>{entry.kindLabel}</EntityPill>
            <h2>{entry.title}</h2>
            <p>{entry.summary}</p>
            <EntryLink entry={entry}>Open theorem</EntryLink>
          </Card>
        ))}
      </div>
    </div>
  );
}
