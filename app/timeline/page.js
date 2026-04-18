import { getTimelineItems, getFilterOptions } from "@/lib/data";
import { Card, EntityPill, SectionHeading } from "@/components/ui";
import { EntryLink } from "@/components/entry-link";

export const metadata = {
  title: "Timeline | Mathematics Atlas"
};

function matchesFilter(item, filters) {
  if (filters.field !== "all" && !item.fields.includes(filters.field)) return false;
  if (filters.region !== "all" && item.region !== filters.region) return false;
  if (filters.type !== "all" && item.kind !== filters.type) return false;
  if (filters.era !== "all" && item.era !== filters.era) return false;
  return true;
}

export default async function TimelinePage({ searchParams }) {
  const params = await searchParams;
  const filters = {
    field: params?.field || "all",
    region: params?.region || "all",
    type: params?.type || "all",
    era: params?.era || "all"
  };
  const options = getFilterOptions();
  const items = getTimelineItems().filter((item) => matchesFilter(item, filters));

  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="Historical view"
        title="Timeline of mathematical events, theorems, and publications"
        subtitle="Filter the chronology by field, region, era, or entity type. This view supports exact years, approximate periods, and ranges."
      />

      <form className="filter-bar">
        <select name="field" defaultValue={filters.field}>
          {options.fields.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select name="era" defaultValue={filters.era}>
          {options.eras.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select name="region" defaultValue={filters.region}>
          {options.regions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select name="type" defaultValue={filters.type}>
          {options.types.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <button className="button button-primary" type="submit">
          Apply Filters
        </button>
      </form>

      <div className="timeline-stack">
        {items.map((item) => (
          <div className="timeline-row" key={item.id}>
            <div className="timeline-rail">
              <span className="timeline-dot" />
            </div>
            <Card className="timeline-item-card">
              <div className="timeline-meta">
                <span className="timeline-date">{item.displayDate}</span>
                <EntityPill>{item.kindLabel}</EntityPill>
              </div>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              <div className="meta-grid">
                <span>Field: {item.fieldsLabel}</span>
                <span>Region: {item.regionLabel}</span>
                <span>Era: {item.eraLabel}</span>
              </div>
              {item.entry ? <EntryLink entry={item.entry}>Open canonical entry</EntryLink> : null}
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
