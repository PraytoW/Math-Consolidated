import Link from "next/link";
import {
  getFeaturedCollections,
  getFeaturedEntries,
  getFieldSummaries,
  getTimelineItems
} from "@/lib/data";
import { Card, EntityPill, SectionHeading } from "@/components/ui";
import { EntryLink } from "@/components/entry-link";

export default function HomePage() {
  const featuredEntries = getFeaturedEntries();
  const featuredCollections = getFeaturedCollections();
  const fieldSummaries = getFieldSummaries();
  const timelinePreview = getTimelineItems().slice(0, 4);

  return (
    <div>
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">A History of Mathematics</p>
            <h1>The Great Book of<br/><span className="shimmer" style={{color:"var(--gold-light)"}}>Mathematical Thought</span></h1>
            <p className="hero-copy">
              From Babylonian clay tablets to Gödel's incompleteness — five thousand years
              of humanity's encounter with the infinite, the rigorous, and the beautiful.
            </p>
            <div className="hero-actions">
              <Link href="/timeline" className="button button-primary">
                Explore Timeline
              </Link>
              <Link href="/logical-view" className="button button-secondary">
                Enter Logical View
              </Link>
            </div>
          </div>
          <Card className="hero-panel">
            <p className="eyebrow">Featured thread</p>
            <h2>The arithmetization of analysis</h2>
            <p>
              Start with the nineteenth-century push to make continuity, limits, and the real
              line fully precise, then branch outward into biography, publication history, and
              logical dependence.
            </p>
            <ul className="compact-list">
              <li>Weierstrass and epsilon-delta limits</li>
              <li>Dedekind cuts and the structure of the real line</li>
              <li>The Intermediate Value Theorem as a landmark result</li>
            </ul>
          </Card>
        </div>
        <div className="container hero-timeline-ribbon">
          {timelinePreview.map((item) => (
            <div key={item.id} className="hero-timeline-stop">
              <span>{item.displayDate}</span>
              <strong>{item.title}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="container section-space">
        <SectionHeading
          eyebrow="Two lenses"
          title="History and logic are equal partners here"
          subtitle="Use chronology to understand emergence and context, then switch to logical dependence to see how ideas support one another."
        />
        <div className="feature-grid">
          {featuredCollections.map((collection) => (
            <Card key={collection.href}>
              <EntityPill>{collection.label}</EntityPill>
              <h3>{collection.title}</h3>
              <p>{collection.description}</p>
              <Link href={collection.href} className="text-link">
                Open {collection.label.toLowerCase()}
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="container section-space">
        <SectionHeading
          eyebrow="Major fields"
          title="Curated logical maps by field"
          subtitle="Start from a branch of mathematics and trace which concepts, objects, and theorems depend on which others."
        />
        <div className="feature-grid field-grid">
          {fieldSummaries.map((field) => (
            <Card key={field.slug} className="field-card">
              <p className="field-title">{field.name}</p>
              <p>{field.description}</p>
              <div className="stat-row">
                <span>{field.nodeCount} graph nodes</span>
                <span>{field.featuredTags.join(" / ")}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="container section-space">
        <SectionHeading
          eyebrow="Featured entries"
          title="Begin with a connected miniature atlas"
          subtitle="Every entry is cross-linked so we can validate the long-term content architecture now, not later."
        />
        <div className="feature-grid">
          {featuredEntries.map((entry) => (
            <Card key={entry.id}>
              <EntityPill>{entry.kindLabel}</EntityPill>
              <h3>{entry.title}</h3>
              <p>{entry.summary}</p>
              <EntryLink entry={entry}>Open entry</EntryLink>
            </Card>
          ))}
        </div>
      </section>

      <section className="container section-space">
        <SectionHeading
          eyebrow="Timeline preview"
          title="Historical development at a glance"
          subtitle="The same entries used in canonical pages also drive the chronology layer."
        />
        <div className="timeline-preview">
          {timelinePreview.map((item) => (
            <Card key={item.id} className="timeline-card">
              <p className="timeline-date">{item.displayDate}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              {item.entry ? <EntryLink entry={item.entry}>Open related entry</EntryLink> : null}
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
