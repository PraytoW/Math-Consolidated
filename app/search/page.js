import { searchEntries } from "@/lib/data";
import { Card, EntityPill, SectionHeading } from "@/components/ui";
import { EntryLink } from "@/components/entry-link";

export const metadata = {
  title: "Search | Mathematics Atlas"
};

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = params?.q || "";
  const results = searchEntries(query);

  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="Global search"
        title="Search across people, ideas, theorems, publications, and philosophy"
        subtitle="The result cards keep entity types visible so mixed-domain searches stay easy to scan."
      />
      <form className="search-bar">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search for a theorem, mathematician, object, or concept"
        />
        <button className="button button-primary" type="submit">
          Search
        </button>
      </form>
      <p className="muted">
        {query ? `Showing ${results.length} result(s) for "${query}".` : "Showing all seed entries."}
      </p>
      <div className="feature-grid">
        {results.map((entry) => (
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
