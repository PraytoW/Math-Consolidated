import { Card, EntityPill, SectionHeading } from "@/components/ui";
import { RelatedLinks } from "@/components/related-links";

function getNarrative(entry) {
  if (entry.kind !== "theorem") {
    return null;
  }

  const intuitive = entry.sections.find((section) => section.title === "Intuitive explanation");
  const rigorous = entry.sections.find((section) => section.title === "Rigorous statement");
  const significance = entry.sections.find((section) => section.title === "Why it matters");
  const proof = entry.sections.find((section) => section.title === "Proof idea overview");
  const history = entry.sections.find((section) => section.title === "Historical context");

  return {
    intuitive,
    rigorous,
    significance,
    proof,
    history
  };
}

export function CanonicalEntryPage({ entry }) {
  const narrative = getNarrative(entry);
  const remainingSections = narrative
    ? entry.sections.filter(
        (section) =>
          ![
            "Intuitive explanation",
            "Rigorous statement",
            "Why it matters",
            "Proof idea overview",
            "Historical context"
          ].includes(section.title)
      )
    : entry.sections;

  return (
    <div className="container page-section">
      <div className="entry-shell">
        <header className="entry-header entry-hero">
          <div className="entry-header-meta">
            <EntityPill>{entry.kindLabel}</EntityPill>
            {entry.fieldsLabel ? <span className="muted">{entry.fieldsLabel}</span> : null}
            {entry.dateLabel ? <span className="muted">{entry.dateLabel}</span> : null}
          </div>
          <h1>{entry.title}</h1>
          <p className="hero-copy">{entry.summary}</p>
        </header>

        <div className="entry-layout">
          <div className="entry-body">
            {narrative ? (
              <section className="entry-section entry-narrative">
                <p className="eyebrow">Integrated reading</p>
                <h2>How the idea works</h2>
                {narrative.intuitive?.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {narrative.rigorous?.paragraphs?.length ? (
                  <div className="statement-block">
                    <span className="statement-label">Formal statement</span>
                    {narrative.rigorous.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}

                {narrative.significance?.list?.length ? (
                  <div className="narrative-grid">
                    <div className="narrative-card">
                      <h3>Why it matters</h3>
                      <ul>
                        {narrative.significance.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    {narrative.proof?.paragraphs?.length ? (
                      <div className="narrative-card">
                        <h3>Proof idea</h3>
                        {narrative.proof.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {narrative.history?.paragraphs?.length ? (
                  <div className="history-strip">
                    <span className="statement-label">Historical thread</span>
                    {narrative.history.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}
              </section>
            ) : null}

            {remainingSections.map((section) => (
              <section key={section.title} className="entry-section">
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list?.length ? (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            {entry.references?.length ? (
              <section className="entry-section citation-list">
                <h2>References</h2>
                <ol>
                  {entry.references.map((reference) => (
                    <li key={reference.title}>
                      <div className="citation-row">
                        <strong>{reference.title}</strong>
                        <span className="muted">{reference.author}</span>
                      </div>
                      <p className="muted">
                        {reference.details}
                        {reference.link ? ` / ${reference.link}` : ""}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
          </div>

          <aside className="entry-side">
            <Card className="entry-aside-card">
              <SectionHeading
                eyebrow="Cross-links"
                title="Follow the thread"
                subtitle="Move from this page into the people, objects, publications, and ideas around it."
              />
              <RelatedLinks ids={entry.relatedIds} />
            </Card>

            {entry.geoContext ? (
              <Card className="entry-aside-card">
                <h2>Geographical and political context</h2>
                <p>{entry.geoContext}</p>
              </Card>
            ) : null}

            {entry.dialogueNote ? (
              <Card className="entry-aside-card">
                <h2>Guided dialogue candidate</h2>
                <p>{entry.dialogueNote}</p>
              </Card>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
