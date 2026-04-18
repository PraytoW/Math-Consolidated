import Link from "next/link";
import { getLogicalFields } from "@/lib/data";
import { Card, SectionHeading } from "@/components/ui";

export const metadata = {
  title: "Logical View | Mathematics Atlas"
};

export default function LogicalViewPage() {
  const fields = getLogicalFields();

  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="Logical view"
        title="Explore mathematics by dependence, not just by time"
        subtitle="Each field map is curated by hand so the graph stays intelligible and teaches structure rather than just displaying a tangle of links."
      />
      <div className="feature-grid field-grid">
        {fields.map((field) => (
          <Card key={field.slug} className="field-card">
            <h2>{field.name}</h2>
            <p>{field.description}</p>
            <div className="stat-row">
              <span>{field.nodes.length} nodes</span>
              <span>{field.edges.length} logical edges</span>
            </div>
            <Link href={`/logical-view/${field.slug}`} className="text-link">
              Open field map
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
