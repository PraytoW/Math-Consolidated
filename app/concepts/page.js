import { getConcepts } from "@/lib/data";
import { SectionHeading } from "@/components/ui";
import ConceptsAccordion from "./concepts-accordion";

export const metadata = {
  title: "Concepts | Mathematics Atlas"
};

export default function ConceptsPage() {
  const concepts = getConcepts();
  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="Mathematical concepts"
        title="Core ideas across all branches"
        subtitle="Click a section to expand and browse the concepts within it."
      />
      <ConceptsAccordion concepts={concepts} />
    </div>
  );
}
