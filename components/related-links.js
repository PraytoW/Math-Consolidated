import { getEntriesByIds } from "@/lib/data";
import { EntryLink } from "@/components/entry-link";

export function RelatedLinks({ ids = [] }) {
  const entries = getEntriesByIds(ids);

  if (!entries.length) {
    return <p className="muted">No related entries yet.</p>;
  }

  return (
    <div className="entry-body">
      {entries.map((entry) => (
        <div key={entry.id}>
          <p className="entry-link-row">
            <EntryLink entry={entry}>{entry.title}</EntryLink>
          </p>
          <p className="muted">{entry.kindLabel}</p>
        </div>
      ))}
    </div>
  );
}
