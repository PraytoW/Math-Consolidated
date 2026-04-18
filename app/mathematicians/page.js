import Image from "next/image";
import fs from "node:fs/promises";
import path from "node:path";
import { getMathematicians } from "@/lib/data";
import { Card, EntityPill, SectionHeading } from "@/components/ui";

export const metadata = {
  title: "Mathematicians | Mathematics Atlas"
};

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

const ERA_ORDER = [
  { key: "ancient", label: "Ancient" },
  { key: "medieval", label: "Medieval" },
  { key: "early-modern", label: "Early Modern" },
  { key: "enlightenment", label: "Enlightenment" },
  { key: "nineteenth-century", label: "19th Century" },
  { key: "twentieth-century", label: "20th Century" }
];

export default async function MathematiciansPage() {
  const all = getMathematicians();
  const imageDir = path.join(process.cwd(), "public", "images", "mathematicians");
  const imageFiles = await fs.readdir(imageDir).catch(() => []);
  const availableImages = new Set(
    imageFiles
      .filter((file) => file.endsWith(".png"))
      .map((file) => file.replace(/\.png$/, ""))
  );

  return (
    <div className="container page-section">
      <SectionHeading
        eyebrow="People"
        title="Biographies, contributions, and mathematical lineages"
        subtitle="96 mathematicians grouped by era, from ancient Greece to the twentieth century."
      />
      {ERA_ORDER.map((era) => {
        const items = all.filter((m) => m.era === era.key);
        if (!items.length) return null;
        return (
          <div key={era.key} className="concept-section">
            <h2 className="concept-section-title">{era.label}</h2>
            <div className="mathematicians-grid">
              {items.map((m) => (
                <Card key={m.id} className="mathematician-card">
                  <div className="mathematician-card-image-wrap">
                    {availableImages.has(m.id) ? (
                      <Image
                        src={`/images/mathematicians/${m.id}.png`}
                        alt={m.title}
                        fill
                        className="mathematician-card-image"
                        sizes="(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 16vw"
                      />
                    ) : (
                      <div className="mathematician-card-fallback" aria-hidden="true">
                        {getInitials(m.title)}
                      </div>
                    )}
                  </div>
                  <EntityPill>{m.fieldsLabel}</EntityPill>
                  <h3>{m.title}</h3>
                  <p>{m.summary}</p>
                  <span className="timeline-date">{m.displayDate}</span>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
