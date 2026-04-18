import { getEntriesByKind } from "@/lib/data";
import { Card, EntityPill, SectionHeading } from "@/components/ui";
import { EntryLink } from "@/components/entry-link";

export const metadata = {
  title: "Philosophy | Mathematics Atlas"
};

export default function PhilosophyPage() {
  const entries = getEntriesByKind("philosophy");

  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="Philosophy of mathematics"
        title="Questions about proof, truth, objects, and mathematical existence"
        subtitle="The philosophy section is intentionally connected to the mathematical content rather than isolated from it."
      />
      <div className="feature-grid">
        {entries.map((entry) => (
          <Card key={entry.id}>
            <EntityPill>{entry.kindLabel}</EntityPill>
            <h2>{entry.title}</h2>
            <p>{entry.summary}</p>
            <EntryLink entry={entry}>Open topic</EntryLink>
          </Card>
        ))}
      </div>
    </div>
  );
}
