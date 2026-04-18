import { notFound } from "next/navigation";
import { getLogicalFieldBySlug } from "@/lib/data";
import { GraphView } from "@/components/graph-view";
import { Card, SectionHeading } from "@/components/ui";

export async function generateStaticParams() {
  return ["foundations", "algebra", "analysis"].map((slug) => ({ slug }));
}

export default async function LogicalFieldPage({ params }) {
  const { slug } = await params;
  const field = getLogicalFieldBySlug(slug);

  if (!field) {
    notFound();
  }

  return (
    <div className="container page-section">
      <SectionHeading eyebrow="Logical map" title={field.name} subtitle={field.description} />
      <GraphView field={field} />
      <div className="feature-grid">
        {field.nodes.map((node) => (
          <Card key={node.id}>
            <p className="field-title">{node.label}</p>
            <p>{node.summary}</p>
            <p className="muted">Role: {node.kindLabel}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
