import { getEntriesByKind } from "@/lib/data";
import { Card, EntityPill, SectionHeading } from "@/components/ui";
import { EntryLink } from "@/components/entry-link";

export const metadata = {
  title: "Objects & Ideas | Mathematics Atlas"
};

export default function ObjectsPage() {
  const entries = getEntriesByKind("object");

  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="Objects and ideas"
        title="Definitions, intuition, examples, and logical role"
        subtitle="This route currently mixes mathematical objects and conceptual building blocks so the logical graph can speak in a richer vocabulary than theorems alone."
      />
      <div className="feature-grid">
        {entries.map((entry) => (
          <Card key={entry.id}>
            <EntityPill>{entry.kindLabel}</EntityPill>
            <h2>{entry.title}</h2>
            <p>{entry.summary}</p>
            <EntryLink entry={entry}>Open entry</EntryLink>
          </Card>
        ))}
      </div>
    </div>
  );
}
